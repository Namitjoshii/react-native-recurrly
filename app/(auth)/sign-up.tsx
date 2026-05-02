import { View, Text, Pressable } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context';
const SignUp = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 20, marginBottom: 20 }}>
          Sign Up
        </Text>
        <Link href="/(auth)/sign-in" asChild>
          <Pressable>
            <Text style={{ color: "blue", fontSize: 16 }}>
              Already have an account? Sign In
            </Text>
          </Pressable>
        </Link>
      </View>
    </SafeAreaView>
  )
}

export default SignUp