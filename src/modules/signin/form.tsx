import CustomButton from '@/components/button/button.component';
import CustomInputField from '@/components/customInputField/customInputField.component';
import { Feather } from "@expo/vector-icons";
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

const SignForm = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <View style={styles.container}>
            <CustomInputField placeholder="Email Address"
                icon="mail"
                value={email}
                onChangeText={setEmail} />

            <CustomInputField placeholder="Password"
                icon="lock"
                secure
                value={password}
                onChangeText={setPassword} />


            <CustomButton
                title="Sign In"
                icon={
                    <Feather
                        name="arrow-right"
                        size={18}
                        color="#ffffff"
                    />
                }
                iconPosition="right"
            />
        </View>
    )
}

export default SignForm

const styles = StyleSheet.create({
    container: {
        marginBlockStart: 30,
        // paddingHorizontal: 24,
    }
})