import type { NewMDTheme } from '@/utils/theme'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import React, { useRef, useState } from 'react'
import {
  Alert,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native'
import PagerView, {
  PagerViewOnPageSelectedEvent,
} from 'react-native-pager-view'
import { useTheme } from 'react-native-paper'
import type { TImage } from './PageViewer'
type TViewerModal = {
  images: TImage[]
  setImage: (param: TImage[]) => void
  handleDelete?: (param: TImage) => void
}

export default function PageViewerModal({
  images,
  handleDelete,
  setImage,
}: TViewerModal) {
  const pageViewerRef = useRef<PagerView | null>(null)
  const [currPos, setCurrPos] = useState(0)
  const theme = useTheme<NewMDTheme>()

  const gotoPage = (index: number) => {
    pageViewerRef.current?.setPage(index)
    setCurrPos(index)
  }
  const renderImage = (item: TImage, index: number) => {
    return (
      <Pressable
        style={{ borderWidth: currPos === index ? 2 : 0, borderRadius: 5 }}
        onPress={() => gotoPage(index)}
      >
        <Image style={styles.imageTumbnail} source={{ uri: item?.url }} />
      </Pressable>
    )
  }
  const currentData = images[currPos]

  const deleteImage = () => {
    Alert.alert('Remove Image', '', [
      {
        style: 'cancel',
        text: 'cancel',
      },
      {
        style: 'default',
        text: 'Continue',
        onPress: async () => {
          await handleDelete?.(currentData && currentData)
          const filteredImages = images?.filter((a) => a.id !== currentData?.id)
          setImage(filteredImages)
        },
      },
    ])
  }

  const onPageSelected = (e: PagerViewOnPageSelectedEvent) => {
    const page = e.nativeEvent.position
    setCurrPos(page)
  }

  return (
    <View style={styles.container}>
      <PagerView
        onPageSelected={onPageSelected}
        ref={pageViewerRef}
        style={styles.container}
        initialPage={0}
      >
        {images?.map((img, index) => (
          <View style={styles.page} key={index}>
            <Image source={{ uri: img.url }} style={styles.currentImage} />
          </View>
        ))}
      </PagerView>
      <View style={styles.imageTumbnailContainer}>
        <FlatList
          showsHorizontalScrollIndicator={false}
          horizontal
          data={images}
          renderItem={({ item, index }) => renderImage(item, index)}
        />
      </View>
      <View style={styles.deleteBtnContainer}>
        <TouchableOpacity style={styles.btnDelete} onPress={deleteImage}>
          <MaterialIcons
            name="delete"
            size={40}
            color={theme.colors.darkText}
          />
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 2,
    display: 'flex',
    gap: 2,
  },
  currentImage: {
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
  },
  page: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  deleteBtnContainer: {
    height: 50,
    display: 'flex',
    paddingHorizontal: 10,
    paddingBottom: 10,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  btnDelete: {
    overflow: 'hidden',
    backgroundColor: 'lightgrey',
    padding: 2,
    height: 60,
    width: 60,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 100,
  },
  imageTumbnailContainer: {},
  imageTumbnail: {
    height: 50,
    width: 50,
    resizeMode: 'cover',
    borderRadius: 10,
    margin: 10,
  },
})
