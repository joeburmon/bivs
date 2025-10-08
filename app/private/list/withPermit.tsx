import Container from '@/components/container'
import CameraModule from '@/components/qrScanner/CameraModule'
import Step from '@/components/stepper/Step'
import Steps from '@/components/stepper/Steps'
import React, { useCallback } from 'react'
import { Alert } from 'react-native'
import { Text, useTheme } from 'react-native-paper'

export default function WithPermit() {
  const handleAfterCapture = useCallback((param: any) => {
    console.log('after capture ', param)
  }, [])

  const handleAfterScan = useCallback((param: any) => {
    console.log('after scan ', param)
    Alert.alert(`${param}`)
  }, [])

  const theme = useTheme()

  return (
    <Container sx={{ padding: 0 }}>
      <Steps>
        <Step
          label="Interview"
          onNext={() => {}}
          onPrev={() => {}}
          onSubmit={() => {}}
        >
          <CameraModule
            title="Scan QR Code"
            icon="qrcode"
            isQr
            isCapture
            btnStyle={{ width: 180, backgroundColor: theme.colors.scannerBtn }}
            afterCapture={handleAfterCapture}
            afterScan={handleAfterScan}
          />
        </Step>
        <Step label="Details">
          <Text>Sample2</Text>
        </Step>
      </Steps>
    </Container>
  )
}
