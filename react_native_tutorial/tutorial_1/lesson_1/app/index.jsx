import { StyleSheet, Text, View } from 'react-native'
import { Link } from "expo-router"
import ThemedView from '../components/ThemedView'
import ThemedLogo from '../components/ThemedLogo'


export default function Home() {
  return (
    <ThemedView style={styles.container}>
      
      <ThemedLogo style={{
        width: 100,
        height: 100
      }} />

      <Text style={{color: "#f5f5f5ff"}}>Home</Text>

      <Link href="/about" style={{color: "#f5f5f5ff"}}>About</Link>
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flex: 1
  }
})