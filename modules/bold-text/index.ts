import { requireOptionalNativeModule } from 'expo';

type Subscription = { remove(): void };

type BoldTextModule = {
  isEnabled(): boolean;
  addListener(event: 'onChange', listener: (event: { enabled: boolean }) => void): Subscription;
};

// Android only, and absent from Expo Go: callers fall back to "off" when this is null.
export default requireOptionalNativeModule<BoldTextModule>('BoldText');
