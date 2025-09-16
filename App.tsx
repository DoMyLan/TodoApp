// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';

// export default function App() {
//   return (
//     <View style={styles.container}>
//       <Text>Open up App.tsx to start working on your app!</Text>
//       <StatusBar style="auto" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });




import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList, useEffectNavigator } from './src/navigation/types';
import { HomeScreen } from './src/screens/day4/exer1/homeScreen';
import { CreatePostScreen } from './src/screens/day4/exer1/createPostScreen';
import Component from './src/screens/day5/component';
import FetchPost from './src/screens/day5/react_hook';
import MemoExample from './src/screens/day6/useMemo';
import UseCallbackExample from './src/screens/day6/useCallback';
import UseRefExample from './src/screens/day6/useRef';
import TodoApp from './src/screens/day6/todoApp';

const Stack = createStackNavigator<useEffectNavigator>();

export default function App() {
  return (
    <NavigationContainer>
      {/* <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="CreatePost" component={CreatePostScreen} />
      </Stack.Navigator> */}

      {/* <FetchPost></FetchPost> */}

      {/* <Stack.Navigator initialRouteName="FetchPost">
        <Stack.Screen name="FetchPost" component={FetchPost} />
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator> */}

      <TodoApp></TodoApp>

    </NavigationContainer>
  );
}

