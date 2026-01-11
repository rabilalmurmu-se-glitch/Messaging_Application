import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, TextInput } from "react-native";

import { ThemedButton } from "@/components/themed-button";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

const ForgotPassword = () => {
  const router = useRouter();
  const inputBg = useThemeColor({}, "bg");
  const textColor = useThemeColor({}, "text");

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async () => {
    if (!email) {
      Toast.show({
        type: "error",
        text1: "Email required",
        text2: "Please enter your email address",
      });
      return;
    }

    setLoading(true);

    // simulate API call
    setTimeout(() => {
      setLoading(false);

      Toast.show({
        type: "success",
        text1: "Reset link sent 📩",
        text2: "Check your email to reset your password",
      });

      router.replace("/auth/sign-in");
    }, 1500);
  };

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <ThemedView style={styles.header}>
        <ThemedText type="title">Forgot Password</ThemedText>
        <ThemedText style={styles.subtitle}>
          Enter your email to receive a reset link
        </ThemedText>
      </ThemedView>
      <SafeAreaView>
        {/* Form */}
        <ThemedView style={styles.form}>
          <TextInput
            placeholder="Email address"
            placeholderTextColor="#94A3B8"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            style={[
              styles.input,
              { backgroundColor: inputBg, color: textColor },
            ]}
          />

          <ThemedButton
            title="Send Reset Link"
            loading={loading}
            onPress={handleReset}
            style={styles.button}
          />

          <ThemedText
            type="link"
            style={styles.back}
            onPress={() => router.replace("/auth/sign-in")}
          >
            Back to Sign In
          </ThemedText>
        </ThemedView>
      </SafeAreaView>
    </ThemedView>
  );
};

export default ForgotPassword;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "space-between",
  },

  header: {
    marginTop: 80,
  },

  subtitle: {
    marginTop: 8,
    opacity: 0.7,
  },

  form: {
    gap: 14,
  },

  input: {
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
  },

  button: {
    marginTop: 10,
  },

  back: {
    textAlign: "center",
    marginTop: 12,
  },
});
