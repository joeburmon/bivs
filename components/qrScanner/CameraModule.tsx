import { NewMDTheme } from '@/utils/theme'
import React, { useCallback, useState } from 'react'
import {
  StyleProp,
  StyleSheet,
  useWindowDimensions,
  View,
  ViewStyle,
} from 'react-native'
import { Text, useTheme } from 'react-native-paper'
import ButtonComponent from '../Button/ButtonComponent'
import ModalComponent from '../ModalComponent/ModalComponent'
import CameraModal from './CameraModal'

type TCamera = {
  title: string
  icon?: string | React.ReactNode
  isQr?: boolean
  afterScan?: (param: any) => void | undefined
  afterCapture?: (param: any) => void | undefined
  btnStyle?: StyleProp<ViewStyle>
  isCapture?: boolean
}

export default function CameraModule({
  title,
  icon,
  isQr,
  btnStyle,
  afterScan,
  afterCapture,
  isCapture,
}: TCamera) {
  const [openCamera, setOpenCamera] = useState(false)
  const { height } = useWindowDimensions()
  const theme = useTheme<NewMDTheme>()

  const handleClose = useCallback(() => {
    setOpenCamera(false)
  }, [])

  const handleOpen = useCallback(() => {
    setOpenCamera(true)
  }, [])

  return (
    <View style={[styles.container]}>
      <ModalComponent
        isOpen={openCamera}
        modalStyle={{ backgroundColor: theme.colors.darkText }}
        handleClose={handleClose}
      >
        <CameraModal
          qrScan={isQr}
          afterScan={afterScan}
          afterCapture={afterCapture}
          isCapture={isCapture}
          onClose={handleClose}
        />
      </ModalComponent>
      <ButtonComponent
        icon={icon}
        style={[styles.cameraBtn, btnStyle]}
        mode="contained"
        onPress={handleOpen}
      >
        <Text>{title}</Text>
      </ButtonComponent>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {},
  camera: {},
  cameraBtn: {
    width: 200,
  },
  button: {
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
})
