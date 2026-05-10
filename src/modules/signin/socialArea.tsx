import { AntDesign, Feather } from "@expo/vector-icons";
import React from 'react';
import { StyleSheet, View } from 'react-native';
const SocialArea = () => {
    return (
        <View style={styles.container}>
            <View style={styles.icon}>
                <Feather name="facebook"
                    size={30}
                    color="#ffffff"
                />
            </View>
            <View style={styles.icon}>
                <AntDesign
                    name="google"
                    size={30}
                    color="#fff"
                />
            </View>
            <View style={styles.icon}>
                <Feather name="instagram"
                    size={30}
                    color="#ffffff"
                />
            </View>
        </View>
    )
}

export default SocialArea

const styles = StyleSheet.create({
    container: {
        marginBlockStart: 30,
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
        gap: 10,
    },
    icon: {
        borderRadius: 18,
        borderWidth: 1,
        borderColor: "#fff",
        padding: 10
    }
})