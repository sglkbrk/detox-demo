import React, { useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import ListScreen from '../screens/ListScreen';
import AddScreen from '../screens/AddScreen';

export type RootStackParamList = {
  Login: undefined;
  List: undefined;
  Add: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const [items, setItems] = useState<string[]>([]);

  return (
    <Stack.Navigator>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="List">
        {(props) => <ListScreen {...props} items={items as any} />}
      </Stack.Screen>
      <Stack.Screen name="Add">
        {(props) => <AddScreen {...props} setItems={setItems as any} />}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
