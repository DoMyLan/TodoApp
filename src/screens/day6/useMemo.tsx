import React, { useState, useMemo } from "react";
import { StyleSheet , View, Text, Button, FlatList, ScrollView } from "react-native";


// ==================
/* useMemo

   const memoizedValue = useMemo(() => {
        ...
        return result;
    }, [dependency1, dependency2]);


👉 Tránh những tính toán phức tạp -> tối ưu hiệu suất
👉 useMemo ktra dependency -> có thay đổi thì ms tính toán lại
*/
// ==================

const MemoExample = () => {
  const [count, setCount] = useState(0);

  // numbers là 1 state
  // useState chỉ chạy 1 lần duy nhất khi component mount.
  // Sau đó, numbers giữ nguyên tham chiếu (reference) trong suốt vòng đời component (trừ khi gọi setNumbers).
  // 👉 mỗi lần setCount(count + 1), component re-render, nhưng giá trị của numbers vẫn y nguyên, không đổi.
  const [numbers] = useState(Array.from({ length: 10000 }, (_, i) => i));  

  // Tính toán danh sách số chẵn
  const evenNumbers = useMemo(() => {
    console.log("Tính toán lại danh sách số chẵn...");
    return numbers.filter((num) => num % 2 === 0);
  }, [numbers]);

  return (
  <View style={styles.container}>
    <Button color="red" title="Tăng count" onPress={() => setCount(count + 1)} />
    <Text style={styles.textStyle}>Count: {count}</Text>

    <FlatList
      style={{ marginTop: 20 }}
      data={evenNumbers.slice(0, 10)}
      keyExtractor={(item) => item.toString()}
      renderItem={({ item }) => <Text>{item}</Text>}
    />
  </View>
);

};

export default MemoExample;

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