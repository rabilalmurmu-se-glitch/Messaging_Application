import Entypo from "@expo/vector-icons/Entypo";
import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { clearAuth } from "@/utils/auth-storage";

export default function SettingsScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.background }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Section */}
        <TouchableOpacity
          style={styles.profileContainer}
          onPress={() => router.replace("/chat/profile")}
        >
          <View style={[styles.avatar, { backgroundColor: theme.accent }]}>
            <ThemedText style={styles.avatarText}>R</ThemedText>
          </View>

          <View style={{ flex: 1 }}>
            <ThemedText type="defaultSemiBold" style={{ fontSize: 16 }}>
              Rabilal Murmu
            </ThemedText>
            <ThemedText style={{ opacity: 0.6 }}>
              Hey there! I’m using ChatApp
            </ThemedText>
          </View>

          <Entypo name="chevron-right" size={18} color={theme.text} />
        </TouchableOpacity>

        {/* Settings Sections */}
        <ThemedView style={styles.section}>
          <SettingItem
            icon="lock"
            title="Privacy"
            subtitle="Blocked users, security"
            onPress={() => router.push("/settings/privacy")}
          />

          <SettingItem
            icon="chat"
            title="Chats"
            subtitle="Theme, wallpapers"
            onPress={() => router.push("/settings/wallpaper")}
          />

          <SettingItem
            icon="bell"
            title="Notifications"
            subtitle="Message alerts"
            onPress={() => router.push("/settings/notification")}
          />

          <SettingItem
            icon="moon"
            title="Appearance"
            subtitle="Light / Dark mode"
            onPress={() => router.push("/settings/appearance")}
          />
        </ThemedView>

        <ThemedView style={styles.section}>
          <SettingItem
            icon="database"
            title="Storage & Data"
            subtitle="Network usage"
            onPress={() => {}}
          />

          <SettingItem
            icon="help"
            title="Help"
            subtitle="FAQs & support"
            onPress={() => router.push("/settings/help")}
          />

          <SettingItem
            icon="info"
            title="About"
            subtitle="App info"
            onPress={() => router.push("/settings/about")}
          />
        </ThemedView>

        {/* Logout */}
        <TouchableOpacity
          onPress={() => {
            clearAuth().then(() => router.replace("/modal"));
          }}
          style={styles.logout}
        >
          <ThemedText style={{ color: "red", fontWeight: "600" }}>
            Logout
          </ThemedText>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

function SettingItem({
  icon,
  title,
  subtitle,
  onPress,
}: {
  icon: any;
  title: string;
  subtitle?: string;
  onPress: () => void;
}) {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  return (
    <TouchableOpacity activeOpacity={0.7} onPress={onPress} style={styles.item}>
      <View style={[styles.iconBox, { backgroundColor: theme.accent + "20" }]}>
        <Entypo name={icon} size={18} color={theme.accent} />
      </View>

      <View style={{ flex: 1 }}>
        <ThemedText type="defaultSemiBold">{title}</ThemedText>
        {subtitle && (
          <ThemedText style={styles.subtitle}>{subtitle}</ThemedText>
        )}
      </View>

      <Entypo name="chevron-right" size={16} color={theme.text} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },
  section: {
    marginTop: 8,
    paddingVertical: 4,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 14,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  subtitle: {
    fontSize: 12,
    opacity: 0.6,
  },
  logout: {
    alignItems: "center",
    paddingVertical: 20,
  },
});
