import Avatar from '@/components/Header/Avatar/Avatar'
import { Stack } from 'expo-router'
import React from 'react'

export default function layout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'List',
          headerShown: true,
          headerBackVisible: false,
          contentStyle: { backgroundColor: '#000' },
          headerRight: () => <Avatar />,
        }}
      />
      <Stack.Screen name="withPermit" options={{ title: 'With Permit' }} />
      <Stack.Screen
        name="withoutPermit"
        options={{ title: 'Without Permit' }}
      />
      <Stack.Screen name="business" options={{ title: 'Without Permit' }} />
    </Stack>
  )
}
