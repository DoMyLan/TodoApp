import React from 'react';
import { View, Text, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../../navigation/types';

// Lấy type cho navigation prop
type HomeScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  'Home'
>;

export const HomeScreen: React.FC = () => {

  /* 
    GENERIC COMPONENT & PROPER TYPE
  */

  // Chỉ cho phép type có Id: numer
  type WithId = { id: number };


  // Generic component nhận list data và render cách hiển thị
  type ListProps<T extends WithId> = {
    items: T[];
    renderItem: (item: T) => React.ReactNode;
  };

  // <T> là generic type
  function List<T extends WithId>({ items, renderItem }: ListProps<T>) {
    return (
      <View>
        {items.map((item, index) => (
          <View key={index}>{renderItem(item)}</View>
        ))}
      </View>
    );
  }

  // Với T: String
  // ❌ Sai: string không có id
  /*
  function StringListExample() {
    return (
      <List
        items={['Apple', 'Banana', 'Cherry']}
        renderItem={(fruit) => <Text>{fruit}</Text>}
      />
    );
  }
  */

  // Với T: Object
  type User = { id: number; name: string };
  function UserListExample() {
    return (
      <List
        items={[
          { id: 1, name: 'Lan' },
          { id: 2, name: 'Do' },
        ]}
        renderItem={(user) => <Text>{user.name}</Text>}
      />
    );
  }
  // END




  
  const navigation = useNavigation<HomeScreenNavigationProp>();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Home Screen</Text>
      <Button
        title="Go to CreatePost"
        onPress={() =>
          navigation.navigate('CreatePost', {
            postId: 1,
            content: 'Hello from Home!',
          })
        }
      />
    </View>
  );
};
