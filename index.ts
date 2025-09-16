import { registerRootComponent } from 'expo';

import App from './App';
import ScreenA from './src/screens/screen_a';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
