import ButtonComponent from '@/components/Button/ButtonComponent'
import Container from '@/components/container'
import InputForm from '@/components/forms/InputForm'
import Map from '@/components/Map/Map'
import PageViewer from '@/components/pageViewer/PageViewer'
import useMapBoundStore from '@/store/mapStore/mapStore'
import type { NewMDTheme } from '@/utils/theme'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'expo-router'
import React, { useCallback, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native'
import { TouchableRipple, useTheme } from 'react-native-paper'
import * as z from 'zod'

const points = [
  { id: '1', name: 'Point A', coords: [125.527725, 8.982549] },
  { id: '2', name: 'Point B', coords: [125.527725, 8.973549] },
  { id: '3', name: 'Point C', coords: [125.527725, 8.956548] },
]

export default function Profile() {
  const currLocation = useMapBoundStore((state) => state.currLocation)
  const handleClickItem = useCallback((param: any) => {
    Alert.alert('sample', JSON.stringify(param))
  }, [])
  const [location, setLocation] = useState({
    lat: 0,
    lon: 0,
  })

  const theme = useTheme<NewMDTheme>()
  const router = useRouter()
  const [imagesArr, setImagesArr] = useState([
    {
      id: 1,
      url: 'https://tse3.mm.bing.net/th/id/OIP.o2fBH1bSq3CV4Vhq_FubpwHaEJ?pid=Api&P=0&h=180',
    },
    {
      id: 2,
      url: 'https://cdna.artstation.com/p/assets/images/images/023/576/078/large/ying-chen-me-optimize.jpg?1579652163',
    },
    {
      id: 3,
      url: 'https://cdna.artstation.com/p/assets/images/images/053/054/138/large/avetetsuya-studios-alien.jpg?1661309922',
    },
    {
      id: 4,
      url: 'https://cdna.artstation.com/p/assets/images/images/053/054/138/large/avetetsuya-studios-alien.jpg?1661309922',
    },
    {
      id: 5,
      url: 'https://cdna.artstation.com/p/assets/images/images/053/054/138/large/avetetsuya-studios-alien.jpg?1661309922',
    },
    {
      id: 6,
      url: 'https://cdna.artstation.com/p/assets/images/images/053/054/138/large/avetetsuya-studios-alien.jpg?1661309922',
    },
    {
      id: 7,
      url: 'https://tse3.mm.bing.net/th/id/OIP.o2fBH1bSq3CV4Vhq_FubpwHaEJ?pid=Api&P=0&h=180',
    },
    {
      id: 8,
      url: 'https://tse3.mm.bing.net/th/id/OIP.o2fBH1bSq3CV4Vhq_FubpwHaEJ?pid=Api&P=0&h=180',
    },
    {
      id: 9,
      url: 'https://tse3.mm.bing.net/th/id/OIP.o2fBH1bSq3CV4Vhq_FubpwHaEJ?pid=Api&P=0&h=180',
    },
  ])

  const handleDeleteImage = async (param: any) => {
    console.log('delete', param)
  }

  return (
    <Container>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.logoutContainer}>
          <TouchableRipple
            onPress={() => router.replace('/')}
            style={styles.logoutBtn}
          >
            <Text style={styles.logouttext}>Log-out</Text>
          </TouchableRipple>
        </View>
        <PageViewer
          style={{ width: 150 }}
          handleDelete={handleDeleteImage}
          images={imagesArr}
          setImage={setImagesArr}
          buttonText="View Image"
        />
        <Map
          style={{ width: 150 }}
          data={points}
          location={location}
          setLocation={setLocation}
          loc={currLocation}
          onHandleClickMapItem={handleClickItem}
        />
        <View style={styles.imgContainer}>
          <Image
            style={styles.img}
            source={require('../../assets/images/profile.jpg')}
          />
          <Text style={[styles.name, { color: theme.colors.darkText }]}>
            Joe montoya
          </Text>
        </View>
        <ProfileForm />
      </ScrollView>
    </Container>
  )
}

const styles = StyleSheet.create({
  logoutContainer: {
    display: 'flex',
    alignItems: 'flex-end',
  },
  logoutBtn: {
    padding: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  logouttext: {
    fontWeight: 700,
    fontSize: 18,
  },
  imgContainer: {
    alignItems: 'center',
  },
  col: {
    display: 'flex',
    gap: 10,
    backgroundColor: '#ffffff',
    padding: 30,
    borderRadius: 10,
  },
  headerText: {
    fontWeight: '400',
  },
  name: {
    fontWeight: 'bold',
    fontSize: 24,
  },
  img: {
    height: 100,
    width: 100,
    resizeMode: 'cover',
    borderRadius: 150,
  },
  form: {
    display: 'flex',
    gap: 20,
    flex: 1,
  },
})

const schema = z.object({
  name: z.string(),
  username: z.string(),
  email: z.string(),
  birthDate: z.string(),
})

type TProfile = z.infer<typeof schema>

const ProfileForm = () => {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<TProfile>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: 'Joe montoya',
      username: 'joeburmon',
    },
  })
  const theme = useTheme<NewMDTheme>()
  return (
    <View
      style={{
        display: 'flex',
        flex: 1,
        paddingHorizontal: 100,
        paddingBottom: 10,
        gap: 20,
      }}
    >
      <View style={styles.form}>
        <Text style={[styles.headerText, { color: theme.colors.darkText }]}>
          basic information
        </Text>
        <Col>
          <InputForm
            name="name"
            placeholder="Name"
            control={control}
            mode="outlined"
          />
          <InputForm
            name="username"
            placeholder="Username"
            control={control}
            mode="outlined"
          />
        </Col>
        <Text style={[styles.headerText, { color: theme.colors.darkText }]}>
          other information
        </Text>
        <Col>
          <InputForm
            name="email"
            placeholder="Email"
            control={control}
            mode="outlined"
          />
          <InputForm
            name="birthDate"
            placeholder="Birth Date"
            control={control}
            mode="outlined"
          />
        </Col>
        <Text style={[styles.headerText, { color: theme.colors.darkText }]}>
          other information
        </Text>
        <Col>
          <InputForm
            name="email"
            placeholder="Eamil"
            control={control}
            mode="outlined"
          />
          <InputForm
            name="birthDate"
            placeholder="Birth Date"
            control={control}
            mode="outlined"
          />
        </Col>
        <Text style={[styles.headerText, { color: theme.colors.darkText }]}>
          other information
        </Text>
        <Col>
          <InputForm
            name="email"
            placeholder="Eamil"
            control={control}
            mode="outlined"
          />
          <InputForm
            name="birthDate"
            placeholder="Birth Date"
            control={control}
            mode="outlined"
          />
        </Col>
      </View>
      <ButtonComponent
        mode="contained"
        icon="account-edit-outline"
        style={{ backgroundColor: theme.colors.darkText }}
      >
        Update
      </ButtonComponent>
    </View>
  )
}

const Col = ({ children }: { children: React.ReactNode }) => {
  return <View style={styles.col}>{children}</View>
}
