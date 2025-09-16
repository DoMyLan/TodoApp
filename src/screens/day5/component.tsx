import React from "react";
import { Text, TouchableOpacity, View, Modal as RNModal, Button, Alert, StyleSheet } from "react-native";

// ==================
// 1. Button Component
// ==================
type ButtonProps = {
  title: string;
  onPress: () => void;
};

export const ButtonCustom: React.FC<ButtonProps> = ({ title, onPress }) => (
  <TouchableOpacity
    style={styles.buttonStyle}
    onPress={onPress}
  >
    <Text style={{ color: "#fff", fontSize: 16 }}>{title}</Text>
  </TouchableOpacity>
);

// ==================
// 2. Card Component
// Container hiển thị nội dung (thường có shadow, border radius).
// ==================
type CardProps = {
  children: React.ReactNode;
};

export const Card: React.FC<CardProps> = ({ children }) => (
  <View
    style={{
      backgroundColor: "#fff",
      padding: 15,
      borderRadius: 12,
      shadowColor: "#000",
      shadowOpacity: 0.1,
      shadowRadius: 6,
      marginVertical: 8,
    }}
  >
    {children}
  </View>
);



// ==================
// 3. Modal Component
/* 
   Nó hiển thị một layer đè lên UI hiện tại, thường dùng cho:
    + Form nhập dữ liệu nhỏ (popup)
    + Thông báo confirm (Yes/No)
    + Hiển thị ảnh/video chi tiết
    + Custom dialog
*/
// ==================
type ModalProps = {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export const Modal: React.FC<ModalProps> = ({ visible, onClose, children }) => (
  <RNModal visible={visible} transparent animationType="slide">
    <View
      style = {styles.modalLocation}>
      <View
        style={styles.modalStyle}>
        {children}
        <ButtonCustom title="Close" onPress={onClose} />
      </View>
    </View>
  </RNModal>
);

//Custom Text
type CustomTextProps = {
  children: string;
  color?: string;
  size?: number;
  bold?: boolean;
};

export const CustomText: React.FC<CustomTextProps> = ({children, color="black", size=16, bold=false}) => (
    <Text style= {styles.base}>
     {children}
    </Text>
);



// Truyền data từ component cha -> con
type UserCardProps = {
    name: string;
    age: number;
    isOnline: boolean;
    hobbies: string[];
    onPress: () => void;
}

const UserCard: React.FC<UserCardProps> = ({ name, age, isOnline, hobbies, onPress}) => (
    <View style={{ padding: 10, borderWidth: 1, margin: 5 }}>
      <Text>{name} ({age} tuổi)</Text>
      <Text>Trạng thái: {isOnline ? "Online" : "Offline"}</Text>
      <Text>Sở thích: {hobbies.join(", ")}</Text>
      <Text onPress={onPress} style={{ color: "blue" }}>Xem chi tiết</Text>
    </View>
);


export default function Component() {
  const [showModal, setShowModal] = React.useState(false);

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Card>
        <Text>Đây là nội dung trong Card</Text>
      </Card>

      <ButtonCustom title="Open Modal" onPress={() => setShowModal(true)} />

      <Button
        title="Click Me"
        onPress={() => Alert.alert("Hello", "You clicked the button!")}
        
        color="#841584" 
      />

      <Button
        title="Open the door"
        accessibilityLabel = "hello lan nè"
      />
      <CustomText size={20} color="red" bold>
        Lan nè 
      </CustomText>

      <UserCard
      name="Lan"
      age={24}
      isOnline={true}
      hobbies={["Coding", "Music"]}
      onPress={() => console.log("Xem")}/>

      <Modal visible={showModal} onClose={() => setShowModal(false)}>
        <Text>Xin chào, đây là modal!</Text>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
    modalLocation: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalStyle: {
        backgroundColor: "#fff",
        padding: 20,
        borderRadius: 12,
        width: "80%",
    },
    buttonStyle: {
        backgroundColor: "#007BFF",
        padding: 10,
        borderRadius: 8,
        alignItems: "center",
        marginVertical: 5,
    },
    base: {
        marginVertical: 4,
        justifyContent: "center",
        alignItems: "center",
    },
})

