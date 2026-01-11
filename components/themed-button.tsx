import React from "react";
import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    TextStyle,
    ViewStyle,
} from "react-native";

import { useThemeColor } from "@/hooks/use-theme-color";
import { ThemedText } from "./themed-text";

export type ThemedButtonProps = {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: "primary" | "outline" | "ghost" | "danger";
  lightColor?: string;
  darkColor?: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
};

export function ThemedButton({
  title,
  onPress,
  disabled = false,
  loading = false,
  variant = "primary",
  lightColor,
  darkColor,
  style,
  textStyle,
}: ThemedButtonProps) {
  const backgroundColor = useThemeColor(
    { light: lightColor, dark: darkColor },
    "tint"
  );

  const textColor = useThemeColor({}, "background");

  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        variant === "primary" && {
          backgroundColor,
          opacity: pressed ? 0.85 : 1,
        },
        variant === "outline" && {
          borderWidth: 1,
          borderColor: backgroundColor,
          backgroundColor: "transparent",
        },
        variant === "ghost" && {
          backgroundColor: "transparent",
        },
        variant === "danger" && {
          backgroundColor: "#EF4444",
        },
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === "primary" ? textColor : backgroundColor}
        />
      ) : (
        <ThemedText
          type="defaultSemiBold"
          style={[
            variant === "primary" && { color: textColor },
            variant === "outline" && { color: backgroundColor },
            variant === "ghost" && { color: backgroundColor },
            variant === "danger" && { color: "#FFFFFF" },
            textStyle,
          ]}
        >
          {title}
        </ThemedText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 48,
    borderRadius: 12,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  disabled: {
    opacity: 0.5,
  },
});
