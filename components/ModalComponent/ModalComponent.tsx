import AntDesign from '@expo/vector-icons/AntDesign'
import React from 'react'
import { Pressable, StyleProp, StyleSheet, View, ViewStyle } from 'react-native'
import ReactNativeModal from 'react-native-modal'

type TModal = {
  children: React.ReactNode
  isOpen: boolean
  handleClose?: () => void
  modalStyle?: StyleProp<ViewStyle>
  containerStyle?: StyleProp<ViewStyle>
}

export default function ModalComponent({
  children,
  containerStyle,
  modalStyle,
  isOpen,
  handleClose,
}: TModal) {
  return (
    <ReactNativeModal
      isVisible={isOpen}
      useNativeDriver
      useNativeDriverForBackdrop
      onBackButtonPress={handleClose}
      onBackdropPress={handleClose}
      style={[styles.modal, modalStyle]}
    >
      <View style={[styles.contentStyle, containerStyle]}>
        <View style={styles.closeBtn}>
          <Pressable onPress={handleClose}>
            <AntDesign name="close" size={24} color="black" />
          </Pressable>
        </View>
        {children}
      </View>
    </ReactNativeModal>
  )
}

const styles = StyleSheet.create({
  closeBtn: {
    display: 'flex',
    alignItems: 'flex-end',
    paddingBottom: 10,
  },
  modal: {
    height: '100%',
    margin: 10,
    backgroundColor: '#ffffff',
    padding: 10,
    borderRadius: 25,
  },
  contentStyle: {
    height: '100%',
  },
})
