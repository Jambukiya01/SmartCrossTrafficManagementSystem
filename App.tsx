/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import TrafficScreen from './src/screens/TrafficScreen';

function App() {

  return (
    <SafeAreaProvider>
      <TrafficScreen />
    </SafeAreaProvider>
  );
}

export default App;
``