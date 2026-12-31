package expo.modules.boldtext

import android.content.ComponentCallbacks
import android.content.res.Configuration
import android.os.Build
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

private const val CHANGE_EVENT = "onChange"

// Android 12+ stores the system "Bold text" setting as a positive font weight adjustment.
// React Native 0.79 does not expose it, so this module reads it for the JS text styles.
class BoldTextModule : Module() {
  private var lastValue: Boolean? = null
  private var observing = false
  private var callbacks: ComponentCallbacks? = null

  private fun read(configuration: Configuration?): Boolean {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S || configuration == null) return false
    return configuration.fontWeightAdjustment > 0
  }

  private fun current(): Boolean = read(appContext.reactContext?.resources?.configuration)

  private fun emitIfChanged(value: Boolean) {
    if (!observing || value == lastValue) return
    lastValue = value
    sendEvent(CHANGE_EVENT, mapOf("enabled" to value))
  }

  private fun stopObserving() {
    observing = false
    val context = appContext.reactContext?.applicationContext ?: return
    callbacks?.let { context.unregisterComponentCallbacks(it) }
    callbacks = null
  }

  override fun definition() = ModuleDefinition {
    Name("BoldText")

    Events(CHANGE_EVENT)

    Function("isEnabled") {
      current().also { lastValue = it }
    }

    OnStartObserving(CHANGE_EVENT) {
      observing = true
      val listener = object : ComponentCallbacks {
        override fun onConfigurationChanged(newConfig: Configuration) = emitIfChanged(read(newConfig))

        @Deprecated("Required by ComponentCallbacks")
        override fun onLowMemory() = Unit
      }
      callbacks = listener
      appContext.reactContext?.applicationContext?.registerComponentCallbacks(listener)
    }

    OnStopObserving(CHANGE_EVENT) {
      stopObserving()
    }

    // A change made while the app was in the background arrives here.
    OnActivityEntersForeground {
      emitIfChanged(current())
    }

    OnDestroy {
      stopObserving()
    }
  }
}
