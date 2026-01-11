import Entypo from "@expo/vector-icons/Entypo";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import React from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

const callsData = [
  {
    id: "1",
    name: "John Doe",
    type: "incoming",
    missed: false,
    time: "Today, 10:24 AM",
    video: false,
  },
  {
    id: "2",
    name: "Emma Watson",
    type: "outgoing",
    missed: false,
    time: "Yesterday, 8:12 PM",
    video: true,
  },
  {
    id: "3",
    name: "Design Team",
    type: "incoming",
    missed: true,
    time: "Yesterday, 2:45 PM",
    video: false,
  },
  {
    id: "4",
    name: "Alex",
    type: "outgoing",
    missed: false,
    time: "Mon, 11:09 AM",
    video: true,
  },
];

export default function CallsScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  const renderItem = ({ item }: any) => {
    const arrowIcon = item.type === "incoming" ? "call-received" : "call-made";

    return (
      <TouchableOpacity activeOpacity={0.7}>
        <ThemedView style={styles.row}>
          {/* Avatar */}
          <View style={[styles.avatar, { backgroundColor: theme.accent }]}>
            <ThemedText style={styles.avatarText}>
              {item.name.charAt(0)}
            </ThemedText>
          </View>

          {/* Info */}
          <View style={styles.info}>
            <ThemedText
              type="defaultSemiBold"
              style={item.missed && { color: "red" }}
            >
              {item.name}
            </ThemedText>

            <View style={styles.metaRow}>
              <MaterialIcons
                name={arrowIcon}
                size={16}
                color={item.missed ? "red" : theme.icon}
              />
              <ThemedText style={styles.time}>{item.time}</ThemedText>
            </View>
          </View>

          {/* Call type */}
          <Entypo
            name={item.video ? "video-camera" : "phone"}
            size={20}
            color={theme.accent}
          />
        </ThemedView>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView
      edges={["top"]}
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      {/* Header */}
      <ThemedText type="title" style={styles.title}>
        Calls
      </ThemedText>

      {/* List */}
      <FlatList
        data={callsData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },

  title: {
    marginVertical: 12,
  },

  row: {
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

  info: {
    flex: 1,
  },

  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 4,
  },

  time: {
    fontSize: 12,
    opacity: 0.6,
  },
});
