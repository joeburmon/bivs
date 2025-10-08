import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

function SafeAreaViewComponent({ children }: { children: React.ReactNode }) {
  return (
    <SafeAreaView
      mode="margin"
      style={{
        height: 1,
        display: 'flex',
        flex: 1,
        backgroundColor: 'transparent',
      }}
    >
      {children}
    </SafeAreaView>
  )
}

export default SafeAreaViewComponent
