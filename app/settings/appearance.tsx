import Entypo from "@expo/vector-icons/Entypo";
import React, { useState } from "react";
import { StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

const THEMES = [
  { id: "system", label: "System default" },
  { id: "light", label: "Light" },
  { id: "dark", label: "Dark" },
];

export default function AppearanceScreen() {
  const systemScheme = useColorScheme();
  const theme = Colors[systemScheme ?? "light"];
  const [selectedTheme, setSelectedTheme] = useState("system");

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <ThemedText style={styles.sectionTitle}>Theme</ThemedText>

      {THEMES.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={styles.row}
          onPress={() => setSelectedTheme(item.id)}
        >
          <ThemedText style={{ flex: 1 }}>{item.label}</ThemedText>

          {selectedTheme === item.id && (
            <Entypo name="check" size={18} color={theme.accent} />
          )}
        </TouchableOpacity>
      ))}
    </SafeAreaView>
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
