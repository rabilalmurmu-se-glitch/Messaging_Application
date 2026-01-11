import Entypo from "@expo/vector-icons/Entypo";
import React, { useState } from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

const MOCK_BLOCKED_USERS = [
  { id: "1", name: "John Doe" },
  { id: "2", name: "Spam Account" },
];

export default function BlockedUsersScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];
  const [blockedUsers, setBlockedUsers] = useState(MOCK_BLOCKED_USERS);

  const unblockUser = (id: string) => {
    setBlockedUsers((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      {blockedUsers.length === 0 ? (
        <View style={styles.emptyState}>
          <Entypo name="lock-open" size={48} color={theme.text + "60"} />
          <ThemedText style={styles.emptyText}>No blocked users</ThemedText>
        </View>
      ) : (
        <FlatList
          data={blockedUsers}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.row}>
              {/* Avatar */}
              <View style={[styles.avatar, { backgroundColor: theme.accent }]}>
                <ThemedText style={styles.avatarText}>
                  {item.name.charAt(0)}
                </ThemedText>
              </View>

              {/* Name */}
              <ThemedText style={{ flex: 1 }}>{item.name}</ThemedText>

              {/* Unblock */}
              <TouchableOpacity onPress={() => unblockUser(item.id)}>
                <ThemedText style={styles.unblock}>Unblock</ThemedText>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#00000020",
    gap: 12,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  unblock: {
    color: "#0a84ff",
    fontWeight: "600",
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  emptyText: {
    opacity: 0.6,
  },
});
