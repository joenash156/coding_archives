import "@/global.css";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Tech Stacks",
          headerShown: true,
          headerTitleStyle: {
            fontSize: 28,
            fontWeight: "bold",
            color: "#ffffff",
          },
          headerTitleAlign: "center",
          headerStyle: {
            backgroundColor: "#0ea5e9"
          },
          headerShadowVisible: true,
        }}
      />
    </Stack>
  );
}
