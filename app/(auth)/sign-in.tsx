import { View, Text, Pressable } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

const SignIn = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 20, marginBottom: 20 }}>
          Sign In
        </Text>

        <Link href="/(auth)/sign-up" asChild>
          <Pressable>
            <Text style={{ color: "blue", fontSize: 16 }}>
              Create Account
            </Text>
          </Pressable>
        </Link>

      </View>
    </SafeAreaView>
  )
}

export default SignIn