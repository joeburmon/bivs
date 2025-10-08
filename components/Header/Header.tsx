import React from 'react'
import { StyleSheet, useWindowDimensions, View } from 'react-native'
import { useTheme } from 'react-native-paper'
import Avatar from './Avatar/Avatar'

export default function Header() {
  const { width } = useWindowDimensions()
  const theme = useTheme()
  return (
    <View
      style={[
        styles.container,
        { width: width, backgroundColor: theme.colors.darkText },
      ]}
    >
      <Avatar />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    height: 55,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: 10,
  },
})
