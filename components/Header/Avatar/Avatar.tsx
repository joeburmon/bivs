import AntDesign from '@expo/vector-icons/AntDesign'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons'
import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native'
import ReactNativeModal from 'react-native-modal'
import { Button, useTheme } from 'react-native-paper'

export default function Avatar() {
  const theme = useTheme()
  const route = useRouter()
  const [openSettings, setOpenSettings] = useState(false)
  const { width } = useWindowDimensions()
  const handleNavigateProfile = () => {
    route.navigate('/private/profile')
  }
  return (
    <View style={styles.container}>
      <ReactNativeModal
        style={{ margin: 0 }}
        isVisible={openSettings}
        useNativeDriver
        useNativeDriverForBackdrop
      >
        <View style={[styles.content, { width: width }]}>
          <View style={{ justifyContent: 'flex-end', alignItems: 'flex-end' }}>
            <Pressable onPress={handleNavigateProfile}>
              <AntDesign name="close" size={24} color="black" />
            </Pressable>
          </View>
          <Settings />
        </View>
      </ReactNativeModal>
      <TouchableOpacity
        onPress={handleNavigateProfile}
        style={[
          styles.avatarPressable,
          { backgroundColor: theme.colors.darkText },
        ]}
      >
        <Text style={styles.avatarText}>J</Text>
      </TouchableOpacity>
    </View>
  )
}

const Settings = () => {
  const theme = useTheme()
  return (
    <View style={styles.settings}>
      <View style={styles.profileContainer}>
        <Text style={[styles.profileText, { color: theme.colors.darkText }]}>
          @JOE MONTOYA
        </Text>
        <View
          style={[styles.divider, { backgroundColor: theme.colors.darkText }]}
        ></View>
        <Button
          icon={() => (
            <MaterialCommunityIcons
              name="face-man-profile"
              size={24}
              color="#ffffff"
            />
          )}
          mode="contained"
          style={{ width: 200, backgroundColor: theme.colors.sun }}
        >
          UPDATE PROFILE
        </Button>
      </View>

      <Button
        mode="contained"
        style={{ width: 200, backgroundColor: theme.colors.darkText }}
      >
        LOG-OUT
      </Button>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {},
  divider: { height: 2, width: '100%', borderRadius: 100 },
  settings: {
    flex: 1,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 10,
  },
  profileContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  profileText: {
    fontWeight: 'bold',
    textAlign: 'center',
  },
  avatarPressable: {
    height: 35,
    width: 35,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 100,
    marginRight: 10,
  },
  avatarText: {
    fontWeight: 'bold',
    color: '#ffffff',
  },
  content: {
    height: '30%',
    backgroundColor: '#fff',
    position: 'absolute',
    bottom: 0,
    margin: 0,
    paddingTop: 10,
    borderTopEndRadius: 25,
    borderTopStartRadius: 25,
    paddingHorizontal: 20,
  },
})
