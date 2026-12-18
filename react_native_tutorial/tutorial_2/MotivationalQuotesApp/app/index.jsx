import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  TouchableOpacity,
} from "react-native";
import { useState } from "react";

export default function App() {
  const quotes = [
    "Believe you can and you're halfway there.",
    "Dream big and dare to fail.",
    "Success is not final; failure is not fatal.",
    "Push yourself, because no one else is going to do it for you.",
    "The harder you work for something, the greater you’ll feel when you achieve it.",
  ];

  const [currentQuote, setCurrentQuote] = useState(
    quotes[Math.floor(Math.random() * quotes.length)]
  );

  function generateNewQuote() {
    const newQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setCurrentQuote(newQuote);
  }

  return (
    <View style={styles.content}>
      <StatusBar barStyle="light-content" />
      <View>
        <Text style={styles.quote}>"{currentQuote}!"</Text>
      </View>
      <View style={styles.btnContainer}>
        <TouchableOpacity onPress={generateNewQuote} style={styles.newQuoteBtn}>
          <Text style={styles.btnText}>New Quote</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f8f8ff",
  },
  quote: {
    fontSize: 20,
    fontStyle: "italic",
    textAlign: "center",
    marginHorizontal: 20,
    color: "#29bc4bff",
    fontWeight: "700",
  },
  btnContainer: {
    marginTop: 30,
  },
  newQuoteBtn: {
    backgroundColor: "#007BFF",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 30,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
  },
  btnText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});
