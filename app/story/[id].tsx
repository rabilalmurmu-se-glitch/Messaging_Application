import AntDesign from "@expo/vector-icons/AntDesign";
import React from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/theme";
import { storyViewers } from "@/data/data";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function StoryViewersScreen() {
  const { id } = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];
  const router = useRouter();

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      {/* Header */}
      <ThemedView style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <AntDesign name="arrow-left" size={22} color={theme.text} />
        </TouchableOpacity>

        <ThemedText type="subtitle" style={styles.headerTitle}>
          Story ID:{id} Viewed by {storyViewers.length}
        </ThemedText>

        <View style={{ width: 22 }} />
      </ThemedView>

      {/* Viewers List */}
      <ThemedView style={styles.listContainer}>
        {storyViewers.map((viewer) => (
          <View key={viewer.id} style={styles.viewerItem}>
            <Image source={{ uri: viewer.image }} style={styles.avatar} />

            <View style={{ flex: 1 }}>
              <ThemedText style={styles.name}>{viewer.name}</ThemedText>
              <ThemedText style={styles.time}>{viewer.time}</ThemedText>
            </View>
          </View>
        ))}
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  headerTitle: {
    flex: 1,
    textAlign: "center",
  },

  listContainer: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },

  viewerItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },

  name: {
    fontSize: 15,
    fontWeight: "500",
  },

  time: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 2,
  },
});
