package expo.modules.boldtext

import android.content.ComponentCallbacks
import android.content.Context
import android.content.res.Configuration
import android.os.Build
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

private const val CHANGE_EVENT = "onChange"

// Android 12+ stores the system "Bold text" setting as a positive font weight adjustment.
// React Native 0.79 does not expose it, so this module reads it for the JS text styles.
class BoldTextModule : Module() {
  // Read on the JS thread and on the main thread (configuration callbacks, foreground).
  @Volatile private var lastValue: Boolean? = null
  @Volatile private var observing = false
  // The context used to register, kept so unregistering never depends on a live React context.
  private var registeredContext: Context? = null
  private var callbacks: ComponentCallbacks? = null

  private fun read(configuration: Configuration?): Boolean {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S || configuration == null) return false
    return configuration.fontWeightAdjustment > 0
  }

  private fun current(): Boolean = read(appContext.reactContext?.resources?.configuration)

  @Synchronized
  private fun emitIfChanged(value: Boolean) {
    if (!observing || value == lastValue) return
    lastValue = value
    sendEvent(CHANGE_EVENT, mapOf("enabled" to value))
  }

  @Synchronized
  private fun startObserving() {
    stopObserving()
    val context = appContext.reactContext?.applicationContext ?: return
    val listener = object : ComponentCallbacks {
      override fun onConfigurationChanged(newConfig: Configuration) = emitIfChanged(read(newConfig))

      @Deprecated("Required by ComponentCallbacks")
      override fun onLowMemory() = Unit
    }
    context.registerComponentCallbacks(listener)
    registeredContext = context
    callbacks = listener
    observing = true
    // A change between the first isEnabled() and this subscription would otherwise be lost.
    emitIfChanged(current())
  }

  @Synchronized
  private fun stopObserving() {
    observing = false
    callbacks?.let { registeredContext?.unregisterComponentCallbacks(it) }
    callbacks = null
    registeredContext = null
  }

  override fun definition() = ModuleDefinition {
    Name("BoldText")

    Events(CHANGE_EVENT)

    Function("isEnabled") {
      current().also { lastValue = it }
    }

    OnStartObserving(CHANGE_EVENT) {
      startObserving()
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
