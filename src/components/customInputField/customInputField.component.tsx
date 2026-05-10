import React from "react";
import {
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { Feather, Ionicons } from "@expo/vector-icons";

type Props = {
    placeholder: string;
    icon: keyof typeof Feather.glyphMap;
    secure?: boolean;
    value?: string;
    onChangeText?: (text: string) => void;
};

const CustomInputField = ({
    placeholder,
    icon,
    secure,
    value,
    onChangeText,
}: Props) => {
    const [showPassword, setShowPassword] = React.useState(false);

    return (
        <View style={styles.container}>
            <Feather name={icon} size={20} color="#9CA3AF" />

            <TextInput
                style={styles.input}
                placeholder={placeholder}
                placeholderTextColor="#393E3D"
                secureTextEntry={secure && !showPassword}
                value={value}
                onChangeText={onChangeText}
            />

            {secure && (
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                    <Ionicons
                        name={showPassword ? "eye-outline" : "eye-off-outline"}
                        size={22}
                        color="#9CA3AF"
                    />
                </TouchableOpacity>
            )}
        </View>
    );
}

export default CustomInputField

const styles = StyleSheet.create({
    container: {
        height: 55,
        backgroundColor: "#FDFFFF",
        borderRadius: 26,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 18,
        marginBottom: 18,
        borderWidth: 1,
        borderColor: "#2A2F3A",
    },

    input: {
        flex: 1,
        color: "#171717",
        marginLeft: 12,
        fontSize: 15,
        fontFamily: "Poppins_400Regular",
    },
});