import { StyleSheet, Text, useColorScheme, View } from "react-native";
import { Link } from "expo-router";
import { Colors } from "../constants/Colors";

export default function about() {

  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme] ?? Colors.light;

  return (
    <View style={{backgroundColor: theme.background}}>
      <Text>About Page</Text>

      <Link href="/profile">Profile</Link>
    </View>
  );
}

const styles = StyleSheet.create({});
