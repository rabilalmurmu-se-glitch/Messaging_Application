import { Tabs } from "expo-router";
import React from "react";
import { Dimensions, Platform } from "react-native";

import { HapticTab } from "@/components/haptic-tab";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];
  const SCREEN_WIDTH = Dimensions.get("window").width;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarActiveTintColor: theme.accent,
        tabBarInactiveTintColor: theme.text + "80",

        // 🔥 Floating tab bar styling
        tabBarStyle: {
          position: "absolute",
          bottom: 10,
          width: "70%",
          height: 64,
          borderRadius: 20,
          backgroundColor: colorScheme === "dark" ? "#343434ff" : "#F3F3F3",
          borderTopWidth: 0,
          alignItems: "center",

          // Shadow (iOS)
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.15,
          shadowRadius: 20,

          // Elevation (Android)
          elevation: 10,
          transform: [
            { translateX: SCREEN_WIDTH * 0.15 }, // (100% - 70%) / 2
          ],
        },

        tabBarItemStyle: {
          flex: 1,
          justifyContent: "center",
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
          marginBottom: Platform.OS === "ios" ? 0 : 6,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Chats",
          tabBarIcon: ({ color }) => (
            <Entypo name="message" size={26} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="groups"
        options={{
          title: "Groups",
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons
              name="account-group"
              size={26}
              color={color}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarIcon: ({ color }) => (
            <FontAwesome name="send" size={26} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="stories"
        options={{
          title: "Stories",
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons
              name="progress-clock"
              size={26}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
