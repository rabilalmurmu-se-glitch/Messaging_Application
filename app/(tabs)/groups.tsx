import { useRouter } from "expo-router";
import React from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { SafeAreaView } from "react-native-safe-area-context";

const chats = [
  {
    id: "1",
    name: "John Doe",
    lastMessage: "Hey, are you coming today?",
    time: "10:24 AM",
    unread: 2,
  },
  {
    id: "2",
    name: "Design Team",
    lastMessage: "New UI mockups shared",
    time: "Yesterday",
    unread: 0,
  },
  {
    id: "3",
    name: "Mom ❤️",
    lastMessage: "Call me when free",
    time: "Mon",
    unread: 1,
  },
];

export default function ChatsScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() =>
        router.push({
          pathname: "/chat/[id]",
          params: { id: item.id },
        })
      }
    >
      <View style={styles.chatRow}>
        {/* Avatar */}
        <View style={[styles.avatar, { backgroundColor: theme.accent }]}>
          <ThemedText style={styles.avatarText}>
            {item.name.charAt(0)}
          </ThemedText>
        </View>

        {/* Chat Content */}
        <View style={styles.chatContent}>
          <View style={styles.chatHeader}>
            <ThemedText type="defaultSemiBold">{item.name}</ThemedText>
            <ThemedText style={styles.time}>{item.time}</ThemedText>
          </View>

          <View style={styles.chatFooter}>
            <ThemedText numberOfLines={1} style={styles.lastMessage}>
              {item.lastMessage}
            </ThemedText>

            {item.unread > 0 && (
              <View
                style={[styles.unreadBadge, { backgroundColor: theme.accent }]}
              >
                <ThemedText style={styles.unreadText}>{item.unread}</ThemedText>
              </View>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <ThemedView>
        <FlatList
          data={chats}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 120 }}
        />
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  header: {
    marginBottom: 12,
  },
  chatRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  avatarText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  chatContent: {
    flex: 1,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#00000020",
    paddingBottom: 14,
  },
  chatHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  time: {
    fontSize: 12,
    opacity: 0.6,
  },
  chatFooter: {
    flexDirection: "row",
    alignItems: "center",
  },
  lastMessage: {
    flex: 1,
    opacity: 0.7,
  },
  unreadBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
    marginLeft: 8,
  },
  unreadText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
});
