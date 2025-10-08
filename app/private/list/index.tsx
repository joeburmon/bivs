import Container from '@/components/container'
import Feather from '@expo/vector-icons/Feather'
import React, { useCallback, useState } from 'react'
import { Pressable, StyleSheet, View } from 'react-native'
import Modal from 'react-native-modal'
import { useTheme } from 'react-native-paper'
import Type from './_components/Type'

export default function List() {
  const theme = useTheme()
  const [openNew, setOpenNew] = useState(false)
  const closeOpenNewModal = useCallback(() => {
    setOpenNew(false)
  }, [])
  const openNewModal = useCallback(() => {
    setOpenNew(true)
  }, [])
  return (
    <Container sx={{ padding: 0 }}>
      <View style={styles.listContainer}>{/* <Header /> */}</View>
      <View style={styles.newBtnContainer}>
        <Pressable
          android_ripple={{
            color: theme.colors.primary,
            borderless: true,
            foreground: true,
          }}
          style={({ pressed }) => [
            {
              backgroundColor: pressed
                ? 'rgb(210, 230, 255)'
                : theme.colors.primary,
            },
            styles.newBtn,
          ]}
          onPress={openNewModal}
        >
          <Feather name="plus" size={36} color="#ffffff" />
        </Pressable>
      </View>
      <Modal
        isVisible={openNew}
        onBackButtonPress={closeOpenNewModal}
        onBackdropPress={closeOpenNewModal}
        useNativeDriver
        useNativeDriverForBackdrop
      >
        <Type handleClose={closeOpenNewModal} />
      </Modal>
    </Container>
  )
}

const styles = StyleSheet.create({
  listContainer: {
    flex: 1,
    flexGrow: 1,
  },
  newBtnContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 10,
  },
  newBtn: {
    width: 50,
    height: 50,
    display: 'flex',
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
