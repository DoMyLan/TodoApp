import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";

type Todo = {
  id: number;
  text: string;
};

// Custom Hook: quản lý todo
const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodo = useCallback((text: string) => {
    setTodos((prev) => [...prev, { id: Date.now(), text }]);
  }, []);

  const removeTodo = useCallback((id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, []);

  return { todos, addTodo, removeTodo };
};

const TodoApp: React.FC = () => {
  const { todos, addTodo, removeTodo } = useTodos();
  const [input, setInput] = useState<string>("");

  const inputRef = useRef<TextInput | null>(null);

  // useEffect
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // useMemo
  const totalChars = useMemo(() => {
    console.log("Recalculating total characters...");
    return todos.reduce((sum, t) => sum + t.text.length, 0);
  }, [todos]);

  const handleAdd = () => {
    if (input.trim() === "") return;
    addTodo(input);
    setInput("");
    inputRef.current?.focus(); // focus lại input sau khi thêm
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo App</Text>

      <TextInput
        ref={inputRef}
        style={styles.input}
        placeholder="Nhập công việc..."
        value={input}
        onChangeText={setInput}
      />

      <Button title="Thêm" onPress={handleAdd} />

      <FlatList
        style={styles.list}
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.todoItem}>
            <Text>{item.text}</Text>
            <Button title="Xóa" onPress={() => removeTodo(item.id)} />
          </View>
        )}
      />

      <Text style={styles.footer}>Tổng ký tự: {totalChars}</Text>
    </View>
  );
};

export default TodoApp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 100,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    padding: 10,
    marginBottom: 10,
  },
  list: {
    marginVertical: 10,
  },
  todoItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
    padding: 10,
    backgroundColor: "#f5f5f5",
  },
  footer: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: "500",
  },
});
