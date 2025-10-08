import useBoundStore from '@/store/store'
import ReactQueryProvider from '@/utils/ReactQueryProvider'
import { useFonts } from 'expo-font'
import { Redirect, Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { PaperProvider } from 'react-native-paper'
import 'react-native-reanimated'

export default function RootLayout() {
  const theme = useBoundStore((state) => state.theme)
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  })

  if (!loaded) {
    // Async font loading only occurs in development.
    return null
  }

  return (
    <ReactQueryProvider>
      <PaperProvider theme={theme}>
        <Stack
          screenOptions={{
            contentStyle: { backgroundColor: '#000' },
            headerBackVisible: false,
          }}
        >
          <Stack.Screen name="login" options={{ headerShown: false }} />
          <Stack.Screen name="private" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" />
          <Redirect href="/login" />
        </Stack>
        <StatusBar style="auto" />
      </PaperProvider>
    </ReactQueryProvider>
  )
}
