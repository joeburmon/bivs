import React from 'react'
import { StyleProp, StyleSheet, ViewStyle } from 'react-native'
import { Button } from 'react-native-paper'

type Btype = {
  style?: StyleProp<ViewStyle>
  children: React.ReactNode
  disabled?: boolean
  icon?: React.ReactNode
  onPress?: () => void
  mode?: 'text' | 'outlined' | 'contained' | 'elevated'
  loading?: boolean
}

export default function ButtonComponent({
  style,
  mode,
  loading,
  disabled,
  onPress,
  icon,
  children,
  ...props
}: Btype) {
  return (
    <Button
      icon={typeof icon === 'string' ? icon : () => icon}
      onPress={onPress}
      disabled={disabled}
      loading={loading}
      style={[styles.btnStyle, style]}
      mode={mode}
      {...props}
    >
      {children}
    </Button>
  )
}

const styles = StyleSheet.create({
  btnStyle: { borderRadius: 0 },
})
