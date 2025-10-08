import React from 'react'
import { Controller } from 'react-hook-form'
import { StyleProp, StyleSheet, TextStyle, View } from 'react-native'
import { Text, TextInput } from 'react-native-paper'

function InputForm({
  control,
  placeholder,
  name,
  mode,
  sx,
  secureTextEntry,
  ...props
}: {
  control: any
  placeholder: string
  name: string
  secureTextEntry?: boolean
  mode?: 'flat' | 'outlined' | undefined
  sx?: StyleProp<TextStyle>
}) {
  return (
    <View>
      <Text style={styles.text}>{placeholder}</Text>
      <Controller
        control={control}
        rules={{
          required: true,
        }}
        render={({
          field: { onChange, onBlur, value },
          fieldState: { error },
        }) => (
          <>
            <TextInput
              {...props}
              style={[styles.input, sx]}
              outlineStyle={styles.input}
              placeholder={placeholder}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              mode={mode}
            />
            {error?.message && <Text>{error?.message}</Text>}
          </>
        )}
        name={name}
      />
    </View>
  )
}

export default InputForm

const styles = StyleSheet.create({
  text: {
    paddingBottom: 5,
  },
  input: {},
})
