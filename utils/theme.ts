import {
  MD3DarkTheme as DefaultDarkTheme,
  MD3LightTheme as DefaultLightTheme,
  MD3Theme,
} from 'react-native-paper'

type TNewProps = {
  sun: string
  card: string
  text: string
  border: string
  notification: string
  closeBtn: string
  scannerBtn: string
  submit: string
  blueBtn: string
  darkText: string
}

export type NewMDTheme = MD3Theme & { colors: MD3Theme['colors'] & TNewProps }
export const lightTheme: NewMDTheme = {
  ...DefaultLightTheme,
  colors: {
    ...DefaultLightTheme.colors,
    primary: '#556FE7',
    background: '#FFFFFF',
    card: '#F9FAFB',
    text: '#111827',
    border: '#E5E7EB',
    notification: '#EF4444',
    sun: '#ffc107',
    closeBtn: 'rgba(85,111,231,.50)',
    scannerBtn: '#35C28F',
    submit: '#4caf50',
    blueBtn: '#556FE7',
    darkText: '#343A40',
  },
}

export const darkTheme: NewMDTheme = {
  ...DefaultDarkTheme,
  colors: {
    closeBtn: 'rgba(85,111,231,50)',
    ...DefaultDarkTheme.colors,
    primary: '#556FE7',
    background: '#111827',
    card: '#1F2937',
    text: '#F9FAFB',
    border: '#374151',
    notification: '#F87171',
    sun: '#ffc107',
    scannerBtn: '#35C28F',
    submit: '#6fbf73',
    blueBtn: '#556FE7',
    darkText: '#343A40',
  },
}
