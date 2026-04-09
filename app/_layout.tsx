import { Stack } from "expo-router";
import { GestureHandlerRootView } from 'react-native-gesture-handler';


export default function Layout() {
  
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
  <Stack initialRouteName="foryou" screenOptions={{ headerShown: false }}>
  <Stack.Screen name="homescreen" />  {/* 👈 THÊM DÒNG NÀY */}
  <Stack.Screen name="following" />
  
</Stack>
</GestureHandlerRootView>
  );
}
