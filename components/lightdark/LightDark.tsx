import useBoundStore from '@/store/store'
import { lightTheme } from '@/utils/theme'
import Entypo from '@expo/vector-icons/Entypo'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import React from 'react'
import { Pressable, StyleSheet } from 'react-native'

export default function LightDark() {
  const isDark = useBoundStore((state) => state.isDark)
  const toggleTheme = useBoundStore((state) => state.toggleTheme)
  return (
    <Pressable
      style={[
        styles.fab,
        {
          backgroundColor: isDark ? '#000' : lightTheme.colors.sun,
        },
      ]}
      onPress={toggleTheme}
    >
      {isDark ? (
        <MaterialIcons
          name="dark-mode"
          size={24}
          color={isDark ? '#FFF' : '#FFF'}
        />
      ) : (
        <Entypo name="light-up" size={24} color={isDark ? '#FFF' : '#FFF'} />
      )}
    </Pressable>
  )
}
const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    width: 36,
    height: 36,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 100,
    padding: 5,
  },
})
