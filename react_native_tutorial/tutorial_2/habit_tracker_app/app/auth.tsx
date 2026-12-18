import { View, Text, KeyboardAvoidingView, Platform, TextInput, Pressable } from 'react-native'
import React from 'react'

const AuthScreen = () => {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "android" ? "padding" : "height"}
      className="flex h-screen justify-center items-center"
      >
        <View>
          <Text>Create Account</Text>

          <TextInput 
            autoCapitalize="none"
            keyboardType="email-address"
            placeholder="example@gmail.com"
          />
          <TextInput 
            placeholder="password"
          />

          <Pressable>
            <Text>Register</Text>
          </Pressable>
        </View>
    </KeyboardAvoidingView>
  )
}

export default AuthScreen