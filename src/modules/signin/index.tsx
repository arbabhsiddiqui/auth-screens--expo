
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SignForm from "./form";
import HeaderArea from "./headerArea";
import SocialArea from "./socialArea";


const SignInScreen = () => {



    return (
        <SafeAreaView style={styles.container} >

            <Image style={styles.img} source={require("@/assets/companyLogo.png")} />


            <HeaderArea />

            <SignForm />

            <SocialArea />


            <View style={styles.footer}>


                <Text style={styles.text}>
                    Don't  have an account? Sign up.
                </Text>

                <Text style={[styles.text, { marginTop: 10 }]}>

                    Forget your password ?
                </Text>

            </View>


        </SafeAreaView >
    );
}

export default SignInScreen;


const styles = StyleSheet.create({



    container: {
        width: "100%",
        backgroundColor: "#F6F6F6",
        flex: 1,
        paddingLeft: 30,
        paddingRight: 30,
        alignItems: "stretch",
        justifyContent: "flex-start",
    },

    img: {
        alignSelf: 'center',
        marginTop: 70
    }
    ,
    footer: {
        marginTop: 20,
        justifyContent: "center",
        alignItems: "center",

    },
    text: {
        color: "#393E3D"
    }
});
