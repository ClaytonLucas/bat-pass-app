import { Text, View, Image } from 'react-native'
import React from 'react'
import styles from './BatLogoStyles'
import batLogo from '../../../assets/batman-icon-png.png'

export function BatLogo() {
  return (
    <>
      <Text style={styles.title}>
        Bat Pass Generator
      </Text>
      <Image source={batLogo} style={{
        resizeMode: 'contain',
        height: 180
      }} />
    </>
  )
}

