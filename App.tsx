import { StatusBar, Text, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme();
  console.log('==>>>>' + isDarkMode);
  console.log('==>>>>' + isDarkMode);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <Text
        style={{
          fontSize: 30,
          color: isDarkMode == 'dark' ? 'white' : 'black',
          marginTop: 50,
        }}
      >
        hcdisl
      </Text>
    </SafeAreaProvider>
  );
}

export default App;
