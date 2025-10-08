import Mapbox, {
  Callout,
  Camera,
  Images,
  PointAnnotation,
  ShapeSource,
  SymbolLayer,
} from '@rnmapbox/maps'
import { CameraRef } from '@rnmapbox/maps/lib/typescript/src/components/Camera'
import * as Location from 'expo-location'
import React, {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { Alert, Image, StyleSheet, View } from 'react-native'
import { Text } from 'react-native-paper'
import ButtonComponent from '../Button/ButtonComponent'

Mapbox.setAccessToken(
  'pk.eyJ1IjoiazRxY2MxYjYiLCJhIjoiY21nOTYybWM2MGV0MzJtcjBxZmlhb3RqcyJ9._9fp5Iy-tWEvdZYrc5Ijtg',
)

type TLoc = {
  lon: number
  lat: number
}

type TMap = {
  onHandleClickMapItem: (param: any) => void
  location?: {
    lat: number
    lon: number
  }
  setLocation: (param: TLoc) => void
  data?: {
    name: string
    id?: number
    coords: [number, number]
  }[]
  closeModal: () => void
}

const MapModal = ({
  onHandleClickMapItem,
  closeModal,
  location,
  setLocation,
  data,
}: TMap) => {
  const pointRef = useRef<PointAnnotation>(null)
  const camera = useRef<CameraRef>(null)
  const [locationSetter, setLocationSetter] =
    useState<Location.LocationObject | null>(null)
  const [btnLoader, setBtnLoader] = useState(false)
  const [currLocation, setCurrLocation] = useState<TLoc>({
    lon: location?.lon || 0,
    lat: location?.lat || 0,
  })
  const [locationLoader, setLocationLoader] = useState(true)

  const handleSet = () => {
    setLocation({
      lon: currLocation?.lon,
      lat: currLocation?.lat,
    })
    setBtnLoader(true)
    setTimeout(() => {
      closeModal()
    }, 1000)
  }
  const handleClose = useCallback(() => {
    closeModal()
  }, [])

  const convertToGeoJson = useMemo(() => {
    const geoJSON = {
      type: 'FeatureCollection',
      features:
        data?.length &&
        data?.map((p) => ({
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: p.coords,
          },
          properties: {
            id: p.id,
            name: p.name,
          },
        })),
    }
    return geoJSON
  }, [data])

  type MapboxDragEvent = {
    geometry: {
      coordinates: [number, number]
    }
  }

  const onDragEndFn = (feature: MapboxDragEvent) => {
    const coords = feature.geometry.coordinates as [number, number]
    // setCurrLocation({
    //   lon: feature.geometry.coordinates[0],
    //   lat: feature.geometry.coordinates[1],
    // })
    setCurrLocation({
      lon: coords[0],
      lat: coords[1],
    })
  }

  useEffect(() => {
    camera.current?.setCamera({
      centerCoordinate: [125.527725, 8.951549],
      zoomLevel: 12,
    })
  }, [])

  useEffect(() => {
    let isMounted = true

    async function getCurrentLocation() {
      // If the prop already has a valid coordinate, just use it
      if (location?.lat && location?.lat !== 0) {
        setCurrLocation({
          lon: Number(location.lon),
          lat: Number(location.lat),
        })
        setLocationLoader(false)
        return
      }

      // Request permission
      const { status } = await Location.requestForegroundPermissionsAsync()
      if (status !== 'granted') {
        Alert.alert('', 'Permission to access location was denied')
        return
      }

      // Fetch current location
      const current = await Location.getCurrentPositionAsync({})
      if (!isMounted) return
      setLocationLoader(false)
      const lat = current?.coords?.latitude
      const lon = current?.coords?.longitude

      if (lat && lon) {
        setLocationSetter(current)
        setCurrLocation({ lat, lon })
      }
    }

    getCurrentLocation()

    return () => {
      isMounted = false
    }
  }, [location])

  return (
    <View style={styles.page}>
      <View style={styles.container}>
        {locationLoader && (
          <Text style={styles.loader}>
            Please wait, we are loading your current location
          </Text>
        )}

        <Mapbox.MapView style={styles.map}>
          <Camera
            ref={camera}
            zoomLevel={12}
            centerCoordinate={[125.527725, 8.951549]}
          />
          <Images
            images={{
              customMarker: require('../../assets/images/mapIcon.png'),
            }}
          />
          <PointAnnotation
            id="draggable"
            ref={pointRef}
            coordinate={[Number(currLocation?.lon), Number(currLocation?.lat)]}
            draggable
            onDragEnd={onDragEndFn}
          >
            <Image
              source={require('../../assets/images/mapIcon2.png')}
              style={{
                zIndex: 15,
                width: 50,
                height: 50,
                resizeMode: 'contain',
              }}
              onLoad={() => pointRef.current?.refresh()}
              fadeDuration={0}
            />
            <Callout title="Drag me" />
          </PointAnnotation>
          <ShapeSource
            id="myPoints"
            shape={convertToGeoJson}
            onPress={async (e) => {
              const feature = e.features[0] // clicked marker
              if (!feature) return
              const { coordinates } = feature.geometry
              const { id, name } = feature.properties // back to your array data
              onHandleClickMapItem({ id, name, coordinates })
            }}
          >
            <SymbolLayer
              id="pointLayer"
              style={{
                iconImage: 'customMarker', // built-in Mapbox icon
                iconSize: 0.4,
                textField: ['get', 'name'], // show the name
                textOffset: [0, 1.5],
                textSize: 12,
                textAnchor: 'top',
              }}
            />
          </ShapeSource>
        </Mapbox.MapView>

        <View style={styles.controls}>
          <Text style={styles.textLatLon}>Latitude: {currLocation.lat}</Text>
          <Text style={styles.textLatLon}>Longitude: {currLocation.lon}</Text>
        </View>
        <View style={styles.btnContainer}>
          <ButtonComponent
            mode="contained"
            onPress={handleClose}
            style={{ backgroundColor: 'grey' }}
          >
            cancel
          </ButtonComponent>
          <ButtonComponent
            loading={btnLoader}
            disabled={btnLoader}
            mode="contained"
            onPress={handleSet}
          >
            select
          </ButtonComponent>
        </View>
      </View>
    </View>
  )
}

export default memo(MapModal)

const styles = StyleSheet.create({
  btnContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  loader: {
    padding: 5,
    position: 'absolute',
    zIndex: 500,
    top: '50%',
    width: '100%',
    backgroundColor: 'red',
    textAlign: 'center',
    color: '#ffffff',
  },
  featureCallout: {
    position: 'absolute',
    backgroundColor: 'white',
    padding: 6,
    zIndex: 100,
    borderRadius: 8,
    elevation: 4,
    width: 120,
  },
  featureTitle: {
    fontSize: 24,
  },

  textLatLon: {
    fontWeight: 'bold',
  },
  page: {
    flex: 1,
  },
  container: {
    height: '100%',
    width: '100%',
  },
  controls: {
    paddingTop: 10,
    height: 100,
  },
  map: {
    flex: 1,
  },
})
