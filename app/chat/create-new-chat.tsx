import Entypo from "@expo/vector-icons/Entypo";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme.web";
import { createNewChat } from "@/services/chat.service";
import { Partisipant } from "@/services/types/common";
import { getPartisipantsByEmail } from "@/services/user.service";
import { showToast } from "@/utils/ToastUtils";

export default function CreateChatScreen() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState<Partisipant[]>([]);
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  const handleSearch = async () => {
    try {
      const { error, message, data } = await getPartisipantsByEmail(search);
      if (error) {
        showToast.error("Failed to search users.", message);
        return;
      }
      console.log(data);
      setSearchResults(data?.data || []);
    } catch (error) {
      console.log("ERROR: ", JSON.stringify(error));
      showToast.error("Failed to search users.", "Something went wrong!");
    }
  };

  const createChat = async (id: string) => {
    try {
      const { error, message, data } = await createNewChat(id);
      if (error) {
        showToast.error("Failed to create chat.", message);
        return;
      }
      console.log(data);
      showToast.success("Chat created successfully!");
      // router.push({
      //   pathname: "/chat/[id]",
      //   //@ts-ignore
      //   params: { id },
      // });
    } catch (error) {
      console.log("ERROR: ", JSON.stringify(error));
      showToast.error("Failed to create chat.", "Something went wrong!");
    }
  };

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Entypo name="chevron-left" size={26} color={theme.text} />
        </TouchableOpacity>

        <ThemedText type="title">New Chat</ThemedText>
        <View style={{ width: 26 }} />
      </View>

      {/* Search */}
      <View style={[styles.searchBox, { backgroundColor: theme.bg }]}>
        <Entypo
          onPress={handleSearch}
          name="magnifying-glass"
          size={18}
          color={theme.text + "80"}
        />
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search users"
          placeholderTextColor={theme.text + "60"}
          onKeyPress={(e) => {
            console.log(e.nativeEvent.key);
          }}
          style={[styles.input, { color: theme.text }]}
        />
      </View>

      {/* Users List */}
      <FlatList
        data={searchResults}
        keyExtractor={(item) =>
          item._id || item.email || Math.random().toString()
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.userItem, { borderColor: theme.tint }]}
            onPress={() => createChat(item._id!)}
          >
            <View style={[styles.avatar, { backgroundColor: theme.accent }]}>
              <ThemedText style={styles.avatarText}>
                {item.username?.charAt(0)}
              </ThemedText>
            </View>

            <View style={styles.userInfo}>
              <ThemedText style={styles.name}>{item.username}</ThemedText>
              {/* <ThemedText
                style={[styles.lastSeen, { color: theme.text + "70" }]}
              >
                {item.lastSeen}
              </ThemedText> */}
            </View>
          </TouchableOpacity>
        )}
      />
    </ThemedView>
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
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  input: {
    flex: 1,
    height: 44,
    marginLeft: 8,
  },
  userItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  userInfo: {
    marginLeft: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: "500",
  },
  lastSeen: {
    fontSize: 12,
    marginTop: 2,
  },
});
