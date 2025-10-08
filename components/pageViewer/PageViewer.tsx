import React, { useCallback, useState } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import ButtonComponent from '../Button/ButtonComponent'
import ModalComponent from '../ModalComponent/ModalComponent'
import PageViewerModal from './PageViewerModal'
export type TImage = {
  id: number
  url: string
}
type TViewer = {
  buttonText: string
  style?: StyleProp<ViewStyle>
  images: TImage[]
  handleDelete?: (param: TImage) => void
  setImage: (param: TViewer['images']) => void
}

export default function PageViewer({
  buttonText,
  images,
  style,
  handleDelete,
  setImage,
}: TViewer) {
  const [openModal, setOpenModal] = useState(false)
  const handleOpen = useCallback(() => {
    setOpenModal(true)
  }, [])

  const handleClose = useCallback(() => {
    setOpenModal(false)
  }, [])
  return (
    <View>
      <ModalComponent handleClose={handleClose} isOpen={openModal}>
        <PageViewerModal
          handleDelete={handleDelete}
          setImage={setImage}
          images={images || []}
        />
      </ModalComponent>
      <ButtonComponent style={style} onPress={handleOpen} mode="contained">
        {buttonText}
      </ButtonComponent>
    </View>
  )
}
