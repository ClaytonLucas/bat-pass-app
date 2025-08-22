import {  Text, Pressable } from 'react-native'
import React, { useState } from 'react'
import styles from './BatButtonStyles'
import BatTextInput from '../BatTextInput/BatTextInput'
import generatePass from '../../services/passwordService';
import * as clipboard from 'expo-clipboard';
export default function BatButton() {
    const [pass, setpass] = useState('');

    function handleGenerateButton(){
        let generateToken = generatePass()
        setpass(generateToken)
    }

    function handleCopyButton(){
        clipboard.setStringAsync(pass);
    }
  return (
    <>
        <BatTextInput pass={pass}/>
        <Pressable onPress={() => {handleGenerateButton()}}
            style={styles.button}>
            <Text style={styles.text}>Generate</Text>
        </Pressable>
        <Pressable
            onPress={() => {handleCopyButton()}}
            style={styles.button}>
            <Text style={styles.text}>Copy</Text>
        </Pressable>
    </>
  )
}

