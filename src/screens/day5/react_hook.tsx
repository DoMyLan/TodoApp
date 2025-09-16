

import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator, Button } from "react-native";
import { useEffectNavigator } from '../../navigation/types';
import { StackNavigationProp } from "@react-navigation/stack";
import { useNavigation } from "@react-navigation/core";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

const FetchPost = () => {
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [postId, setPostId] = useState<number>(1);

// ==================
/* 
 1.   useEffect(() => { ... }, [])

👉 Chạy 1 lần duy nhất sau khi component mount (giống componentDidMount).

👉 Dùng khi:
   + Gọi API khi vào màn hình
   + Khởi tạo timer, animation
   + Đăng ký sự kiện
*/
// ==================
  useEffect(() => {
    console.log("Component mounted!");

    fetch("https://jsonplaceholder.typicode.com/posts/1")
      .then((res) => res.json())
      .then((data: Post) => {
        console.log("API data:", data);
        setPost(data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []); // [] = chỉ chạy 1 lần






  
  // ==================
  /* 
    2. useEffect(() => { ... }, [deps])

    👉 Chạy lại mỗi khi `deps` thay đổi.
    👉 Ở đây deps = [postId] → khi postId đổi, gọi lại API để fetch bài mới.
  */
  // ==================
  useEffect(() => {
    console.log("Fetching post:", postId);
    setLoading(true);

    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
      .then((res) => res.json())
      .then((data: Post) => {
        console.log("API data:", data);
        setPost(data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [postId]);




  

  // ==================
  /* 
    3. useEffect(() => { return () => {...} }, [])
    👉 Cleanup khi component unmount.
    👉 Ví dụ: clearInterval, remove listener.
  */
  // ==================

  useEffect(() => {
    const interval = setInterval(() => {
      console.log("⏱ Timer running...");
    }, 2000);

    // return cleanup function
    return () => {
      clearInterval(interval);
      console.log("🧹 Cleanup: timer cleared when component unmounted");
    };
  }, []);

  type HomeScreenNavigationProp = StackNavigationProp<
    useEffectNavigator,
    'Home'
  >;

  const navigation = useNavigation<HomeScreenNavigationProp>();

  const onPress = () => {
    navigation.navigate("Home"); // 👉 Navigate sang màn About
  };
  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color="blue" />
      ) : post ? (
        <View style={styles.card}>
          <Text style={styles.title}>{post.title}</Text>
          <Text>{post.body}</Text>
        </View>
      ) : (
        <Text>Không có dữ liệu</Text>
      )}

      {/* Nút đổi postId → trigger useEffect */}
      <Button title="Next Post" onPress={() => setPostId((prev) => prev + 1)} />


    <Button
        title="Open the door"
        onPress= {onPress}/>

    </View>
  );
};

export default FetchPost;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#F5F5F5",
  },
  card: {
    padding: 16,
    borderRadius: 8,
    backgroundColor: "white",
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
});





