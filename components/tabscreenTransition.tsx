import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useFocusEffect } from "expo-router";
import { useRef } from "react";
import { Animated } from "react-native";

export function TabScreenTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const translateX = useRef(new Animated.Value(20)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? "light"];

  useFocusEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(translateX, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();

    return () => {
      opacity.setValue(0);
      translateX.setValue(20);
    };
  });

  return (
    <Animated.View
      style={{
        flex: 1,
        opacity,
        transform: [{ translateX }],
        backgroundColor:theme.background
      }}
    >
      {children}
    </Animated.View>
  );
}
