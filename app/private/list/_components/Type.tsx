import AntDesign from '@expo/vector-icons/AntDesign'
import { useRouter } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useTheme } from 'react-native-paper'

type TPermit = {
  name: string
  route: string
}

const arrayPermits: TPermit[] = [
  { name: 'with permit', route: '/private/list/withPermit' },
  { name: 'without permit', route: '' },
  { name: 'non-business related', route: '' },
]

export default function Type({ handleClose }: { handleClose: () => void }) {
  const theme = useTheme()
  const router = useRouter()
  const handleNavigate = (item: TPermit) => {
    handleClose()
    router.push(item?.route)
  }
  return (
    <View style={styles.container}>
      {arrayPermits?.map((item) => (
        <TouchableOpacity
          key={item.name}
          style={[styles.btn, { backgroundColor: theme.colors.primary }]}
          onPress={() => handleNavigate(item)}
        >
          <Text style={styles.btnText}>{item.name?.toUpperCase()}</Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity
        onPress={handleClose}
        style={[styles.closeBtn, { backgroundColor: theme.colors?.closeBtn }]}
      >
        <AntDesign name="close" size={24} color="#ffffff" />
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  btn: {
    width: 300,
    padding: 20,
  },
  btnText: {
    textAlign: 'center',
    color: '#ffffff',
    fontWeight: 'bold',
  },
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  closeBtn: {
    height: 40,
    width: 40,
    marginTop: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 100,
  },
})
