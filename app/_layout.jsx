import { Slot, Stack } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { Colors as theme } from '../constants/Colors'
import React from 'react'


export default function RootLayout() {

  return (
    <>
      <StatusBar value="auto" />
      <Slot> {/* i have added this, becaus on my phone the index wasn't displayed, but the login page instead - right away after starting the app */}
      <Stack screenOptions={{
          headerStyle: { backgroundColor: theme.navBackground },
          headerTintColor: theme.title,
        }}>
        {/* Groups */}
        <Stack.Screen name="(dashboard)" options={{ headerShown: false }} />

        {/* Individual Screens */}
        <Stack.Screen name="index" options={{ title: "Home" }} />
      </Stack>
      </Slot> 
    </>
  )
}