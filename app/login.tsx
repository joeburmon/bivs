import ButtonComponent from '@/components/Button/ButtonComponent'
import Container from '@/components/container'
import InputForm from '@/components/forms/InputForm'
import SafeAreaViewComponent from '@/components/layout.tsx'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Image, StyleSheet, useWindowDimensions, View } from 'react-native'
import { Checkbox, Text, useTheme } from 'react-native-paper'
import z from 'zod'
import useUser from './hooks/query/useUser'

const schema = z.object({
  username: z.string().nonempty(),
  password: z.string().nonempty(),
})

type TLogin = z.infer<typeof schema>
function Login() {
  const theme = useTheme()
  const router = useRouter()
  const { width, height } = useWindowDimensions()
  const { data: users, isPending, isError } = useUser()
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<TLogin>({
    resolver: zodResolver(schema),
  })

  const submit = (data: TLogin) => {
    console.log(data)
    router.push('/private/list')
  }

  const [check, setCheck] = useState(false)
  return (
    <SafeAreaViewComponent>
      <Container sx={{ padding: 0, backgroundColor: '#D5DAF9' }}>
        <View style={styles.loginContainerTop}>
          <View style={styles.logoImageContainer}>
            <Image
              style={styles.logoImage}
              source={require('../assets/images/icon.png')}
            />
          </View>
          <Text
            variant="headlineSmall"
            style={[styles.title, { color: theme.colors.primary }]}
          >
            Business Inspection and Verification System
          </Text>
        </View>
        <View
          style={[
            [styles.loginContainer],
            {
              width: width,
              padding: 20,
              paddingHorizontal: width > 420 ? 200 : 30,
            },
          ]}
        >
          <Text style={[styles.textWelcome, { color: theme.colors.primary }]}>
            Welcome!
          </Text>
          <Text style={styles.signInText}>Sign-in to continue</Text>
          <View style={styles.loginFormContainer}>
            <InputForm
              placeholder="Username"
              name="username"
              control={control}
              mode="outlined"
            />
            <InputForm
              placeholder="Password"
              name="password"
              control={control}
              mode="outlined"
              secureTextEntry={true}
            />
            <View
              style={[
                styles.rememberMe,
                { width: width > 420 ? '45%' : '50%' },
              ]}
            >
              <Checkbox.Item
                status={check ? 'checked' : 'unchecked'}
                onPress={() => setCheck((prev) => !prev)}
                label="remember me"
              />
            </View>
            <ButtonComponent
              mode="contained"
              style={styles.buttonContainer}
              onPress={handleSubmit(submit)}
            >
              LOGIN
            </ButtonComponent>
            <View style={styles.signupTextContainer}>
              <Text>Do you have an account?</Text>
              <Text style={{ color: theme.colors.primary }}>Signup now</Text>
            </View>
          </View>
        </View>
        <View style={styles.footerContainer}>
          <Text style={styles.poweredByText}>
            ©️ Powered by City Information and Communications Technology Office.
            All Rights Reserved.
          </Text>
        </View>
      </Container>
    </SafeAreaViewComponent>
  )
}

const styles = StyleSheet.create({
  bgSvg: {},
  cardContainer: {
    borderRadius: 25,

    // backgroundColor: '#FFF',
  },
  logoImageContainer: {
    borderRadius: '50%',
    height: 120,
    width: 120,
    overflow: 'hidden',
  },
  logoImage: {
    height: '100%',
    width: '100%',
    resizeMode: 'cover',
  },
  signupTextContainer: {
    display: 'flex',
    flexDirection: 'row',
    gap: 2,
  },
  title: {
    textAlign: 'center',
    fontWeight: 'bold',
  },
  rememberMe: {},
  poweredByText: {
    fontSize: 12,
    marginRight: 50,
    marginLeft: 50,
    paddingBottom: 10,
    textAlign: 'center',
  },
  textWelcome: {
    fontSize: 25,
  },
  signInText: {
    fontSize: 18,
  },
  footerContainer: {
    backgroundColor: '#ffffff',
    flex: 0.1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginContainerTop: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    padding: 20,
    gap: 20,
  },
  buttonContainer: {
    // borderRadius: 0,
  },
  loginContainer: {
    flex: 2,
    borderTopStartRadius: 25,
    borderTopEndRadius: 25,
    backgroundColor: '#ffffff',
    display: 'flex',
    gap: 20,
  },
  loginFormContainer: {
    display: 'flex',
    gap: 20,
  },
  surfaceContainer: {
    position: 'absolute',
    borderRadius: 25,
    padding: 2,
  },
  cardContent: {
    padding: 10,
    paddingHorizontal: 50,
    paddingBottom: 20,
    display: 'flex',
    gap: 20,
  },
  forgotP: {
    display: 'flex',
    width: '100%',
    justifyContent: 'flex-end',
  },
  forgotPText: {
    textAlign: 'right',
    textDecorationLine: 'underline',
    color: 'red',
  },
})

export default Login
