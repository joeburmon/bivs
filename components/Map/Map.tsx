import React, { memo, useCallback, useState } from 'react'
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native'
import ButtonComponent from '../Button/ButtonComponent'
import ModalComponent from '../ModalComponent/ModalComponent'
import MapModal from './MapModal'

// use itemMap  = useMapBoundStore(state => state.itemMap) when clicking an item marker
// use initalLocation  = useMapBoundStore(state => state.initalLocation) when clicking an item marker

type TMap = {
  onHandleClickMapItem: (param: any) => void
  location: {
    lon: number
    lat: number
  }
  setLocation: (param: TMap['location']) => void
  data: {
    name: string
    id?: number
    coords: [number, number]
  }[]
  style: StyleProp<ViewStyle>
  handleClickItem: () => void
}

const Map = ({
  onHandleClickMapItem,
  data,
  style,
  location,
  setLocation,
}: TMap) => {
  const [openModal, setOpenModal] = useState(false)
  const openMap = useCallback(() => {
    setOpenModal(true)
  }, [])

  const closeModal = useCallback(() => {
    setOpenModal(false)
  }, [])
  return (
    <View style={styles.btnContainer}>
      <ModalComponent
        isOpen={openModal}
        containerStyle={{ padding: 10 }}
        handleClose={closeModal}
      >
        <MapModal
          closeModal={closeModal}
          location={location}
          setLocation={setLocation}
          onHandleClickMapItem={onHandleClickMapItem}
          data={data || []}
        />
      </ModalComponent>
      <ButtonComponent style={style} mode="contained" onPress={openMap}>
        Open Map
      </ButtonComponent>
    </View>
  )
}

export default memo(Map)

const styles = StyleSheet.create({
  btnContainer: {},
})
