import React, { useState } from "react";
import {
    StyleSheet,
    Switch,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function NotificationSettingsScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  const [settings, setSettings] = useState({
    notifications: true,
    sound: true,
    vibration: true,
    inApp: true,
    preview: true,
  });

  const toggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      {/* General */}
      <ThemedText style={styles.sectionTitle}>
        General
      </ThemedText>

      <SettingToggle
        title="Notifications"
        value={settings.notifications}
        onChange={() => toggle("notifications")}
      />

      {/* Messages */}
      <ThemedText style={styles.sectionTitle}>
        Messages
      </ThemedText>

      <SettingToggle
        title="Message sound"
        value={settings.sound}
        onChange={() => toggle("sound")}
      />

      <SettingToggle
        title="Vibration"
        value={settings.vibration}
        onChange={() => toggle("vibration")}
      />

      <SettingToggle
        title="In-app notifications"
        value={settings.inApp}
        onChange={() => toggle("inApp")}
      />

      <SettingToggle
        title="Show message preview"
        value={settings.preview}
        onChange={() => toggle("preview")}
      />
    </SafeAreaView>
  );
}

function SettingToggle({
  title,
  value,
  onChange,
}: {
  title: string;
  value: boolean;
  onChange: () => void;
}) {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  return (
    <View style={styles.row}>
      <ThemedText style={{ flex: 1 }}>{title}</ThemedText>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{
          false: "#ccc",
          true: theme.accent,
        }}
        thumbColor="#fff"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    marginTop: 20,
    marginBottom: 10,
    fontSize: 14,
    opacity: 0.6,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#00000020",
  },
});
