import React from "react";
import { View} from "react-native";
import { StatusBar } from "expo-status-bar";
import styles from "./Style";
import { BatLogo } from "../../componentes/BatLogo/BatLogo";
import BatButton from "../../componentes/BatButton/BatButton";
export default function Home() {
    return (
        <View style={styles.container}>
            <View style={styles.logoContainer}>
                <BatLogo />
            </View>
            <View style={styles.inputContainer}>
 
                 <BatButton />
            </View>
            <StatusBar style="light" />
        </View> 
    );
}

