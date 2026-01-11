import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function FriendProfileScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  /**
   * Temporary static data
   * (later replace with API call using id)
   */
  const friend = {
    id,
    name: "John Doe",
    username: "@john",
    about: "Living life one message at a time",
    avatar: "https://i.pravatar.cc/300?img=12",
    email: "john@email.com",
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <ThemedView>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <ThemedText style={styles.backText}>Back</ThemedText>
          </TouchableOpacity>
          <ThemedText type="defaultSemiBold">Contact info</ThemedText>
          <View style={{ width: 40 }} />
        </View>

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <Image source={{ uri: friend.avatar }} style={styles.avatar} />
          <ThemedText style={styles.name}>{friend.name}</ThemedText>
          <ThemedText style={styles.username}>{friend.username}</ThemedText>
        </View>

        {/* Info Sections */}
        <View style={styles.section}>
          <ThemedText style={styles.label}>About</ThemedText>
          <ThemedText style={styles.value}>{friend.about}</ThemedText>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.label}>Email</ThemedText>
          <ThemedText style={styles.value}>{friend.email}</ThemedText>
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: theme.accent }]}
          >
            <ThemedText style={[styles.actionText]}>Message</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: styles.danger.color }]}
          >
            <ThemedText style={[styles.actionText]}>Block</ThemedText>
          </TouchableOpacity>
        </View>
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
  },
  backText: {
    fontSize: 14,
    opacity: 0.7,
  },
  avatarSection: {
    alignItems: "center",
    marginVertical: 24,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  name: {
    marginTop: 12,
    fontSize: 18,
  },
  username: {
    fontSize: 14,
    opacity: 0.6,
    marginTop: 2,
  },
  section: {
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#00000020",
  },
  label: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    opacity: 0.85,
  },
  actions: {
    marginTop: 32,
  },
  actionBtn: {
    marginTop: 32,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  actionText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  danger: {
    color: "#e53935",
  },
});
