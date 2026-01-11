import { ThemedButton } from "@/components/themed-button";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet } from "react-native";

const Welcome = () => {
  const router = useRouter();
  return (
    <ThemedView style={styles.container}>
      {/* Branding */}
      <ThemedView style={styles.header}>
        <ThemedText type="title">ZohoChat</ThemedText>
        <ThemedText style={styles.subtitle}>
          Simple. Secure. Fast messaging.
        </ThemedText>
      </ThemedView>

      {/* Actions */}
      <ThemedView style={styles.actions}>
        <ThemedButton
          onPress={() => router.replace("/auth/sign-in")}
          title="Sign In"
          style={styles.primaryButton}
        />

        <ThemedButton
          title="Create Account"
          variant="outline"
          style={styles.secondaryButton}
          onPress={() => router.replace("/auth/sign-up")}
        />
      </ThemedView>

      {/* Footer */}
      <ThemedText type="link" style={styles.footerText}>
        Terms · Privacy Policy
      </ThemedText>
    </ThemedView>
  );
};

export default Welcome;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "space-between",
  },

  header: {
    marginTop: 120,
    alignItems: "center",
  },

  subtitle: {
    marginTop: 12,
    fontSize: 15,
    opacity: 0.7,
    textAlign: "center",
  },

  actions: {
    width: "100%",
    gap: 14,
  },

  primaryButton: {
    width: "100%",
  },

  secondaryButton: {
    width: "100%",
  },

  footerText: {
    textAlign: "center",
    marginBottom: 16,
    opacity: 0.6,
  },
});
