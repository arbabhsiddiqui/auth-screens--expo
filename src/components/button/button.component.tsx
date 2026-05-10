import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from "react-native";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "small" | "medium" | "large";

type Props = {
  title: string;
  onPress?: () => void;

  variant?: Variant;
  size?: Size;

  fullWidth?: boolean;
  loading?: boolean;
  disabled?: boolean;

  icon?: React.ReactNode;
  iconPosition?: "left" | "right";

  style?: ViewStyle;
  textStyle?: TextStyle;
};

const CustomButton = ({
  title,
  onPress,

  variant = "primary",
  size = "medium",

  fullWidth = true,
  loading = false,
  disabled = false,

  icon,
  iconPosition = "left",

  style,
  textStyle,
}: Props) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={disabled || loading}
      onPress={onPress}
      style={[
        styles.base,

        variants[variant],
        sizes[size],

        fullWidth && styles.fullWidth,

        disabled && styles.disabled,

        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={loaderColors[variant]} />
      ) : (
        <>
          {icon && iconPosition === "left" && icon}

          {!!title && (
            <Text
              style={[
                styles.baseText,
                textVariants[variant],
                textSizes[size],
                textStyle,
              ]}
            >
              {title}
            </Text>
          )}

          {icon && iconPosition === "right" && icon}
        </>
      )}
    </TouchableOpacity>
  );
};

export default CustomButton;

const styles = StyleSheet.create({
  base: {
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
  },

  fullWidth: {
    width: "100%",
  },

  disabled: {
    opacity: 0.5,
  },

  baseText: {
    fontFamily: "Poppins_600SemiBold",
  },
});

const variants = StyleSheet.create({
  primary: {
    backgroundColor: "#87CB13",
  },

  secondary: {
    backgroundColor: "#1F2937",
  },

  outline: {
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: "#84CC16",
  },

  ghost: {
    backgroundColor: "transparent",
  },
});

const textVariants = StyleSheet.create({
  primary: {
    color: "#ffffff",
  },

  secondary: {
    color: "#fff",
  },

  outline: {
    color: "#84CC16",
  },

  ghost: {
    color: "#84CC16",
  },
});

const sizes = StyleSheet.create({
  small: {
    height: 42,
    paddingHorizontal: 18,
  },

  medium: {
    height: 58,
    paddingHorizontal: 24,
  },

  large: {
    height: 68,
    paddingHorizontal: 28,
  },
});

const textSizes = StyleSheet.create({
  small: {
    fontSize: 13,
  },

  medium: {
    fontSize: 16,
  },

  large: {
    fontSize: 18,
  },
});

const loaderColors = {
  primary: "#000",
  secondary: "#fff",
  outline: "#84CC16",
  ghost: "#84CC16",
};