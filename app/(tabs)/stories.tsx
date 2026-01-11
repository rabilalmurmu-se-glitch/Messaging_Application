import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/theme";
import { myStories, storiesData } from "@/data/data";
import { useColorScheme } from "@/hooks/use-color-scheme";
import AntDesign from "@expo/vector-icons/AntDesign";
import Entypo from "@expo/vector-icons/Entypo";
import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function StoriesScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];
  const router = useRouter();

  const renderStory = ({ item }: any) => {
    if (item.isOwn) {
      return (
        <TouchableOpacity style={styles.storyItem}>
          <View
            style={[
              styles.avatar,
              styles.ownAvatar,
              { borderColor: theme.accent },
            ]}
          >
            <AntDesign name="plus" size={26} color={theme.accent} />
          </View>
          <ThemedText style={styles.name}>Your Story</ThemedText>
        </TouchableOpacity>
      );
    }

    return (
      <TouchableOpacity style={styles.storyItem}>
        <View
          style={[
            styles.avatar,
            { borderColor: item.viewed ? theme.icon : theme.accent },
          ]}
        >
          <Image source={{ uri: item.image }} style={styles.image} />
        </View>
        <ThemedText numberOfLines={1} style={styles.name}>
          {item.name}
        </ThemedText>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <ThemedText type="title" style={styles.title}>
          Stories
        </ThemedText>

        {/* Stories Row */}
        <FlatList
          data={storiesData}
          keyExtractor={(item) => item.id}
          renderItem={renderStory}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.storyList}
        />

        {/* My Stories */}
        <ThemedView style={styles.myStorySection}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            My Stories
          </ThemedText>

          {myStories.map((story) => (
            <TouchableOpacity
              key={story.id}
              onPress={() =>
                router.push({
                  pathname: "/story/[id]",
                  params: { id: story.id },
                })
              }
              style={styles.myStoryItem}
            >
              <Image
                source={{ uri: story.image }}
                style={styles.myStoryImage}
              />

              <View style={styles.myStoryInfo}>
                <ThemedText style={styles.myStoryTime}>{story.time}</ThemedText>

                <View style={styles.viewRow}>
                  <Entypo name="eye" size={14} color={theme.icon} />
                  <ThemedText style={styles.viewText}>{story.views}</ThemedText>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ThemedView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  title: {
    marginHorizontal: 16,
    marginTop: 8,
  },

  storyList: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  storyItem: {
    alignItems: "center",
    marginRight: 16,
  },

  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 3,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  ownAvatar: {
    backgroundColor: "rgba(0,0,0,0.05)",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  name: {
    marginTop: 6,
    fontSize: 12,
    maxWidth: 72,
    textAlign: "center",
  },

  myStorySection: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },

  sectionTitle: {
    marginBottom: 12,
  },

  myStoryItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },

  myStoryImage: {
    width: 56,
    height: 56,
    borderRadius: 12,
    marginRight: 12,
  },

  myStoryInfo: {
    flex: 1,
  },

  myStoryTime: {
    fontSize: 14,
    fontWeight: "500",
  },

  viewRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },

  viewText: {
    marginLeft: 6,
    fontSize: 12,
  },
});
