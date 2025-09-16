import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from "react";

export default function ScreenA() {


  const handlePress = () => {
    console.log("Button Pressed!");
  };




  //Typing state với "useState"
  const Counter = () => {
    // state kiểu number
    const [count, setCount] = useState<number>(0);

    // state kiểu string hoặc null (union type)
    const [message, setMessage] = useState<string | null>(null);

    return (
        <View>
            <Text>Count: {count}</Text>
            <Button title="Increase" onPress={() => setCount(count + 1)} />
            <Button title="Set Message" onPress={() => setMessage("Hello")} />
            {message && <Text>{message}</Text>}
        </View>
    );
  };

  


  return (
    <View style={styles.container}>
      <Text>ScreenA!</Text>
      <Button title="Press Me" onPress={handlePress} />
      <StatusBar style="auto" />

      <Counter/>
    </View>
  );
}






//Dùng type
type ButtonPropsType = {
    title: string;
    onPress: () => void;
    disabled?: boolean;
}

//Dùng function components
const Button: React.FC<ButtonPropsType> =({ title, onPress, disabled}) => {
    return (
        <TouchableOpacity onPress={onPress} disabled={disabled} style={styles.button}>
            <Text>{title}</Text>
        </TouchableOpacity>
    );
}


//Dùng Interface
interface ButtonPropsInterface {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}

// function Button({ title, onPress, disabled }: ButtonPropsInterface) {
//   return (
//     <TouchableOpacity onPress={onPress} disabled={disabled} style={styles.button}>
//       <Text style={styles.buttonText}>{title}</Text>
//     </TouchableOpacity>
//   );
// }

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#007BFF',
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});