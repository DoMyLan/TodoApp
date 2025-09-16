
import React, { useState, useCallback } from "react";
import { StyleSheet, View, Button, Text } from "react-native";

// // ==================
// /* useCallback
// // - React memo()

// const memoizedCallback = useCallback(
//     () => { ... },
//     [dependency1, dependency2],
// );

// 👉 Nếu [dependencies] không đổi → React sẽ không tạo lại hàm mới.
// 👉 Nếu có dependency đổi → React sẽ tạo ra hàm mới.
// */
// // ==================

// Giải thichs VD:
// count thay đổi ở Component Cha (UseCallbackExample) -> re-render lại
// Sử dụng useCallback: Khi cha re-render (dependency ko đổi []) -> handlePress giữ nguyên tham chiếu 
// Props onPress của Child không đổi → Child không re-render (nhờ React.memo).

type ChildProps = {
  onPress: () => void;
};

// Component con
const Child: React.FC<ChildProps> = React.memo(({ onPress }) => {
  console.log("Child re-render");
  return <Button title="Click me" onPress={onPress} />;
});


// Component cha

const UseCallbackExample: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  // Hàm này chỉ được tạo 1 lần (do deps = [])
  const handlePress = useCallback(() => {
    console.log("Button pressed");
  }, []);

// const handlePress = () => {
//         console.log("Button pressed");
//     };

  return (
    <View style = {styles.container}>
      <Text>Count: {count}</Text>
      <Button title="Increase" onPress={() => setCount(count + 1)} />
      <Child onPress={handlePress} />
    </View>
  );
};

export default UseCallbackExample;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 50,
    backgroundColor: "#F5F5F5",
  },
  textStyle: {
    color: "red"
  }
  
});


