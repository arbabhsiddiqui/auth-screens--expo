import { StyleSheet, Text, View } from 'react-native';



const HeaderArea = () => {

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Sign In</Text>
            <Text style={styles.subTitle}>Let's experience the joy of telecare Al.</Text>
        </View>
    )
}

export default HeaderArea

const styles = StyleSheet.create({
    container: {
        marginBlockStart: 14,
        alignItems: "center",
        justifyContent: "flex-start",
    },
    title: {
        color: "#393E3D",
        fontSize: 34,
        textAlign: "center",
        fontFamily: "Poppins_700Bold",
    },
    subTitle: {
        fontSize: 14,
        fontFamily: "Poppins_400Regular",
        color: "#848383",
    }
})