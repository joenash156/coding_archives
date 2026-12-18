import { Tabs } from "expo-router";
import "@/global.css";
import { FontAwesome5 } from "@expo/vector-icons";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "orange"
      }}
    >
      <Tabs.Screen 
        name="index"
        options={{
          headerShown: true,
          title: "Home",
          tabBarIcon: ({ color }) => (<FontAwesome5 name="home" size={24} color={color} />)
        }} 
      />

      <Tabs.Screen 
        name="about"
        options={{
          headerShown: true,
          title: "About"
      }} />
    </Tabs>
  );
}
