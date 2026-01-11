import React, { useState } from "react";
import { FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

const WALLPAPERS = [
  { id: "1", color: "#ECE5DD" },
  { id: "2", color: "#0B141A" },
  { id: "3", color: "#D1F4CC" },
  { id: "4", color: "#FCEEDC" },
  { id: "5", color: "#E7F0FF" },
  { id: "6", color: "#F5F5F5" },
];

export default function WallpaperScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];
  const [selected, setSelected] = useState("1");

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <ThemedText style={styles.sectionTitle}>Chat Wallpaper</ThemedText>

      <FlatList
        data={WALLPAPERS}
        numColumns={3}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ gap: 12 }}
        renderItem={({ item }) => {
          const isActive = selected === item.id;

          return (
            <TouchableOpacity
              onPress={() => setSelected(item.id)}
              style={[
                styles.wallpaper,
                { backgroundColor: item.color },
                isActive && styles.active,
              ]}
            />
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    marginTop: 20,
    marginBottom: 10,
    fontSize: 14,
    opacity: 0.6,
  },
  wallpaper: {
    flex: 1,
    aspectRatio: 0.7,
    borderRadius: 12,
  },
  active: {
    borderWidth: 3,
    borderColor: "#25D366",
  },
});
