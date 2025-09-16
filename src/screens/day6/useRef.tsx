import React, { useState, useRef } from "react";
import { View, Button, Text, StyleSheet } from "react-native";


// ==================
/* useRef

   const myRef = useRef<GiáTrịType>(giáTrịKhởiTạo);
   
   Example:
        const countRef = useRef<number>(0);

👉 useRef là 1 Hook -> chỉ dùng trong Function Component
👉 useRef trả về 1 Object: {current: GiáTrịType}
*/
// ==================



const UseRefExample: React.FC = () => {
  const [time, setTime] = useState<number>(10); // thời gian đếm ngược
  const intervalRef = useRef<NodeJS.Timeout | null>(null); // lưu interval id

  const startCountdown = () => {
    // Nếu đang chạy thì không start lại
    if (intervalRef.current !== null) return;

    intervalRef.current = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current!);
          intervalRef.current = null;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopCountdown = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.timer}>{time}</Text>
      <View style={styles.buttonRow}>
        <Button title="Start" onPress={startCountdown} />
        <Button title="Stop" onPress={stopCountdown} />
      </View>
    </View>
  );
};

export default UseRefExample;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
  },
  timer: {
    fontSize: 48,
    fontWeight: "bold",
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
  },
});
