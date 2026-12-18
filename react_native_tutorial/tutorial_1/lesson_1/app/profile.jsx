import { StyleSheet, Text, View } from 'react-native'
import { Link } from "expo-router"

export default function Profile() {
  return (
    <View>
      <Text>Profile</Text>

      <Link href="/">Home</Link>
    </View>
  )
}

const styles = StyleSheet.create({})