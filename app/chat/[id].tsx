import Entypo from "@expo/vector-icons/Entypo";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Image } from "react-native";

const initialMessages = [
  {
    id: "1",
    text: "Hey! How are you?",
    sender: "other",
  },
  {
    id: "2",
    text: "I’m good! Working on the app 😄",
    sender: "me",
  },
  {
    id: "3",
    text: "Nice! Looks clean already.",
    sender: "other",
  },
];

export default function ChatScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(initialMessages);

  const sendMessage = () => {
    if (!message.trim()) return;

    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), text: message, sender: "me" },
    ]);
    setMessage("");
  };

  const renderItem = ({ item }: any) => {
    const isMe = item.sender === "me";

    return (
      <View
        style={[
          styles.messageBubble,
          isMe
            ? { alignSelf: "flex-end", backgroundColor: theme.accent }
            : {
                alignSelf: "flex-start",
                backgroundColor: colorScheme === "dark" ? "#2A2A2A" : "#F1F1F1",
              },
        ]}
      >
        <ThemedText style={[styles.messageText, isMe && { color: "#fff" }]}>
          {item.text}
        </ThemedText>
      </View>
    );
  };

  return (
    <SafeAreaView
      edges={["top", "bottom"]}
      style={{ flex: 1, backgroundColor: theme.background }}
    >
      {/* Header */}
      <View style={styles.header}>
        {/* Left */}
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()}>
            <Entypo name="chevron-left" size={28} color={theme.text} />
          </TouchableOpacity>

          <Image
            source={{ uri: "https://i.pravatar.cc/150?img=12" }}
            style={styles.avatar}
          />

          <View>
            <ThemedText type="defaultSemiBold" style={styles.headerTitle}>
              John Doe
            </ThemedText>
            <ThemedText style={styles.status}>online</ThemedText>
          </View>
        </View>

        {/* Right */}
        <TouchableOpacity onPress={() => setIsMenuOpen((prev) => !prev)}>
          <Entypo name="dots-three-vertical" size={20} color={theme.text} />
        </TouchableOpacity>
        <ThemedView
          style={[
            styles.menuContainer,
            {
              backgroundColor: colorScheme === "dark" ? "#343434ff" : "#F3F3F3",
              opacity: isMenuOpen ? 1 : 0,
            },
          ]}
        >
          <TouchableOpacity
            onPress={() => {
              setIsMenuOpen(false)
              router.push({
                pathname: "/friend/[id]",
                params: { id: id as string },
              });
            }}
            style={styles.menuItems}
          >
            <ThemedText style={{ color: theme.text }}>Profile</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItems}>
            <ThemedText style={{ color: theme.text }}>Clear chats</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItems}>
            <ThemedText style={{ color: theme.text }}>Change Background</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItems}>
            <ThemedText style={{ color: theme.text }}>Report</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItems}>
            <ThemedText style={{ color: theme.text }}>Block</ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </View>

      {/* Messages */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={80}
      >
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.messagesContainer}
          showsVerticalScrollIndicator={false}
        />

        {/* Message Input */}
        <View
          style={[
            styles.inputContainer,
            {
              backgroundColor: theme.background,
            },
          ]}
        >
          {/* Text input wrapper */}
          <View
            style={[
              styles.textInputWrapper,
              {
                backgroundColor: colorScheme === "dark" ? "#1F2C34" : "#F0F0F0",
              },
            ]}
          >
            <TextInput
              value={message}
              onChangeText={setMessage}
              placeholder="Type a message"
              placeholderTextColor={theme.text + "60"}
              multiline
              style={[
                styles.input,
                {
                  color: theme.text,
                },
              ]}
            />
          </View>

          {/* Send button */}
          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.sendButton, { backgroundColor: theme.accent }]}
            onPress={sendMessage}
          >
            <Entypo name="paper-plane" size={18} color="#fff" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
  },

  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginLeft: 4,
  },

  headerTitle: {
    fontSize: 16,
  },

  status: {
    fontSize: 12,
    opacity: 0.6,
  },
  messagesContainer: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  messageBubble: {
    maxWidth: "75%",
    padding: 12,
    borderRadius: 16,
    marginBottom: 8,
  },
  messageText: {
    fontSize: 15,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 10,
    paddingVertical: 6,
  },

  textInputWrapper: {
    flex: 1,
    borderRadius: 24,
    paddingHorizontal: 14,
    paddingVertical: 6,
    maxHeight: 120,
  },

  input: {
    fontSize: 16,
    margin: 0,
    lineHeight: 22,
  },

  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },

  menuContainer: {
    width: 200,
    position: "absolute",
    right: 0,
    top: 45,
    minHeight: 200,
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
});
