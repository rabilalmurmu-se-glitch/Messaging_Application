import Entypo from "@expo/vector-icons/Entypo";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function AboutScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      {/* App Info */}
      <View style={styles.header}>
        <View style={[styles.logo, { backgroundColor: theme.accent }]}>
          <ThemedText style={styles.logoText}>C</ThemedText>
        </View>

        <ThemedText type="defaultSemiBold" style={styles.appName}>
          ChatApp
        </ThemedText>

        <ThemedText style={styles.version}>Version 1.0.0</ThemedText>
      </View>

      {/* Description */}
      <ThemedText style={styles.description}>
        ChatApp is a fast, secure, and simple messaging application that helps
        you stay connected with friends and family.
      </ThemedText>

      {/* Links */}
      <View style={styles.section}>
        <LinkItem icon="lock" title="Privacy Policy" />
        <LinkItem icon="text-document" title="Terms of Service" />
        <LinkItem icon="star" title="Rate App" />
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <ThemedText style={styles.footerText}>
          Developed with ❤️ by Rabilal
        </ThemedText>
      </View>
    </SafeAreaView>
  );
}
function LinkItem({ icon, title }: { icon: any; title: string }) {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];

  return (
    <TouchableOpacity style={styles.linkRow}>
      <Entypo name={icon} size={18} color={theme.accent} />
      <ThemedText style={{ flex: 1 }}>{title}</ThemedText>
      <Entypo name="chevron-right" size={16} color={theme.text} />
    </TouchableOpacity>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 24,
  },
  logo: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  logoText: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "700",
  },
  appName: {
    fontSize: 20,
  },
  version: {
    opacity: 0.6,
    marginTop: 4,
  },
  description: {
    textAlign: "center",
    opacity: 0.7,
    lineHeight: 22,
    marginBottom: 24,
  },
  section: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: "#00000020",
  },
  linkRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    gap: 14,
  },
  footer: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 20,
  },
  footerText: {
    opacity: 0.5,
    fontSize: 12,
  },
});
