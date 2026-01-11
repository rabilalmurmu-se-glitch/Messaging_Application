import Entypo from "@expo/vector-icons/Entypo";
import Feather from "@expo/vector-icons/Feather";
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
import FloatingButton from "@/components/ui/floating-button";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { getChats } from "@/services/chat.service";
import { getUserData } from "@/utils/auth-storage";
import { showToast } from "@/utils/ToastUtils";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ChatsScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [chats, setChats] = useState<any[]>([]);

  const [currentUserId, setCurrentUserId] = React.useState<string>("");

  const fetchCurrentUser = async () => {
    const userDataString = await getUserData();
    if (userDataString) {
      const userData = JSON.parse(userDataString);
      setCurrentUserId(userData.id);
    }
  };

  const getChatNme = (participants: any[]) => {
    const otherParticipant = participants.filter(
      (p) => p._id !== currentUserId
    )[0];
    return otherParticipant ? otherParticipant.username : "Unknown";
  };
  const filteredChats = chats.filter((chat) => {
    const chatName = chat.isGroupChat
      ? chat.chatName.toLowerCase()
      : getChatNme(chat.participants).toLowerCase();
    return chatName.includes(searchQuery.toLowerCase());
  });

  const loadAllChats = async () => {
    try {
      const { error, message, data } = await getChats();
      if (error) {
        showToast.error("Failed to load chats.", message);
        return;
      }
      if (error) {
        showToast.error("Failed to load chats.", message);
        return;
      }
      setChats(data?.data || []);
    } catch (error) {
      console.log("ERROR: ", JSON.stringify(error));
      showToast.error("Failed to load chats.", "Something went wrong!");
    }
  };

  React.useEffect(() => {
    fetchCurrentUser().then(() => {
      loadAllChats();
    });
  }, []);

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() =>
        router.push({
          pathname: "/chat/[id]",
          params: { id: item._id },
        })
      }
    >
      <View style={styles.chatRow}>
        {/* Avatar */}
        <View style={[styles.avatar, { backgroundColor: theme.accent }]}>
          <ThemedText style={styles.avatarText}>
            {!item.isGroupChat && getChatNme(item.participants).charAt(0)}
            {item.isGroupChat && item.chatName.charAt(0)}
          </ThemedText>
        </View>

        {/* Chat Content */}
        <View style={styles.chatContent}>
          <View style={styles.chatHeader}>
            <ThemedText type="defaultSemiBold">
              {" "}
              {!item.isGroupChat && getChatNme(item.participants)}
              {item.isGroupChat && item.chatName}
            </ThemedText>
            <ThemedText style={styles.time}>{"item.time"}</ThemedText>
          </View>

          <View style={styles.chatFooter}>
            <ThemedText numberOfLines={1} style={styles.lastMessage}>
              {item?.lastMessage?.content || "No messages yet."}
            </ThemedText>

            {item?.unread > 0 && (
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
      {/* Header */}
      <ThemedView style={styles.header}>
        {!isSearching ? (
          <>
            <ThemedText type="title">Chats</ThemedText>

            <View style={{ flexDirection: "row", gap: 16 }}>
              <TouchableOpacity onPress={() => setIsSearching(true)}>
                <Feather name="search" size={20} color={theme.text} />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setIsMenuOpen((prev) => !prev)}
                hitSlop={10}
              >
                <Entypo
                  name="dots-three-vertical"
                  size={20}
                  color={theme.text}
                />
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <View style={[styles.searchContainer, { backgroundColor: theme.bg }]}>
            <Feather name="search" size={18} color={theme.text} />

            <TextInput
              autoFocus
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search chats"
              placeholderTextColor={theme.text + "60"}
              style={[styles.searchInput, { color: theme.text }]}
            />

            <TouchableOpacity
              onPress={() => {
                setIsSearching(false);
                setSearchQuery("");
              }}
            >
              <Feather name="x" size={18} color={theme.text} />
            </TouchableOpacity>
          </View>
        )}
        {/* Menu */}
        {isMenuOpen && (
          <ThemedView
            style={[
              styles.menuContainer,
              {
                backgroundColor:
                  colorScheme === "dark" ? "#343434ff" : "#F3F3F3",
              },
            ]}
          >
            <TouchableOpacity
              onPress={() => {
                setIsMenuOpen(false);
                router.push("/chat/profile");
              }}
              style={styles.menuItems}
            >
              <ThemedText style={{ color: theme.text }}>Profile</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setIsMenuOpen(false);
                router.push("/settings/settings");
              }}
              style={styles.menuItems}
            >
              <ThemedText style={{ color: theme.text }}>Settings</ThemedText>
            </TouchableOpacity>
          </ThemedView>
        )}
      </ThemedView>

      {/* Chats List */}
      <FlatList
        data={filteredChats}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      />
      <FloatingButton />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    position: "relative",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    position: "relative",
    paddingVertical: 12,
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
  menuContainer: {
    width: 200,
    position: "absolute",
    right: 0,
    top: 45,
    minHeight: 100,
    zIndex: 9999,
    padding: 10,
    borderRadius: 15,
  },
  menuItems: {
    width: "100%",
    padding: 10,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    height: 40,
    borderRadius: 20,
    flex: 1,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
  },
});
