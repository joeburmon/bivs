import React from 'react'
import { StyleProp, StyleSheet, ViewStyle } from 'react-native'
import { Surface } from 'react-native-paper'

type TStyle = {
  children: React.ReactNode
  sx?: StyleProp<ViewStyle>
}

function Container({ children, sx }: TStyle) {
  return <Surface style={[styles.container, sx]}>{children}</Surface>
}

export default Container

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flex: 1,
    padding: 10,
  },
})
