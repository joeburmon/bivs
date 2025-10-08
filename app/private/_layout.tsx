import { Stack } from 'expo-router'
import React from 'react'

type IsTab = 'tab' | 'drawer' | 'stack'
const isTab: IsTab = 'stack'

export default function TabLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="list"
        options={{
          headerShown: false,
          headerBackVisible: true,
          contentStyle: { backgroundColor: '#000' },
        }}
      />
      <Stack.Screen
        name="profile"
        options={{
          title: 'Profile',
          headerShown: true,
          // animation: 'slide_from_right',
        }}
      />
    </Stack>
  )
}
