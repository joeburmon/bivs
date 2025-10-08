import { NewMDTheme } from '@/utils/theme'
import Feather from '@expo/vector-icons/Feather'
import { CameraType, CameraView, useCameraPermissions } from 'expo-camera'
import React, { useRef, useState } from 'react'
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native'
import { useTheme } from 'react-native-paper'
import ButtonComponent from '../Button/ButtonComponent'

type TCamera = {
  qrScan?: boolean
  afterCapture?: (param: any) => void | undefined
  afterScan?: (param: any) => void | undefined
  isCapture?: boolean
  onClose: (param: any) => void
}

export default function CameraModal({
  qrScan = false,
  afterCapture,
  afterScan,
  isCapture,
  onClose,
}: TCamera) {
  const theme = useTheme<NewMDTheme>()
  const [permission, requestPermission] = useCameraPermissions()
  const [facing, setFacing] = useState<CameraType>('back')
  const [scanned, setScanned] = useState(false)
  const cameraRef = useRef<CameraView | null>(null)
  const [photoUri, setPhotoUri] = useState<string | null>(null)
  const { height } = useWindowDimensions()
  if (!permission) {
    // Camera permissions are still loading.
    return <View>Camera permissions are still loading. </View>
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          We need your permission to show the camera
        </Text>
        <ButtonComponent mode="contained" onPress={requestPermission}>
          Request Permission
        </ButtonComponent>
      </View>
    )
  }

  function toggleCameraFacing({ handleClose }: { handleClose: () => void }) {
    setFacing((current) => (current === 'back' ? 'front' : 'back'))
  }

  async function takePicture() {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync()
      setPhotoUri(photo.uri)
      afterCapture(photo.uri)
      onClose(true)
    }
  }

  function handleBarcodeScanned({
    type,
    data,
  }: {
    type: string
    data: string
  }) {
    if (scanned || !qrScan) return // prevent multiple triggers
    setScanned(true)
    afterScan(data)
    onClose(true)
  }

  return (
    <View style={[styles.container, { height: height }]}>
      <View style={styles.cameraContainer}>
        <CameraView
          style={[styles.camera, { height: height }]}
          facing={facing}
          ref={cameraRef}
          onBarcodeScanned={
            qrScan && scanned ? undefined : handleBarcodeScanned
          }
          barcodeScannerSettings={{
            barcodeTypes: ['qr'],
          }}
        />
        {isCapture && (
          <View style={[styles.buttonContainer]}>
            <View style={[styles.buttonContainer2, { flex: 1 }]}>
              <TouchableOpacity
                style={[styles.button]}
                onPress={toggleCameraFacing}
              >
                <Feather name="refresh-ccw" size={35} color="black" />
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button]} onPress={takePicture}>
                <View
                  style={[
                    styles.innerBtn,
                    { backgroundColor: theme.colors.darkText },
                  ]}
                />
              </TouchableOpacity>
            </View>
            <View style={{ flex: 1, width: 500 }} />
          </View>
        )}
      </View>
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  cameraContainer: {
    height: '90%',
  },
  buttonContainer: {
    display: 'flex',
    position: 'absolute',
    bottom: 20,
    width: '100%',
    paddingLeft: 20,
  },
  buttonContainer2: {
    width: '50%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    backgroundColor: '#fff',
    alignItems: 'center',
    width: 50,
    height: 50,
    borderRadius: 100,
    justifyContent: 'center',
  },
  innerBtn: {
    width: 30,
    height: 30,
    borderRadius: 100,

    //

    resizeMode: 'contain',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
})
