import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, TextInput } from "react-native";

import { ThemedButton } from "@/components/themed-button";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";
import { signUp } from "@/services/auth.service";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

const SignUp = () => {
  const router = useRouter();
  const inputBg = useThemeColor({}, "bg");
  const textColor = useThemeColor({}, "text");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setConfirmPassword("");
    setEmail("");
    setName("");
    setPassword("");
  };
  const handleSignUp = async () => {
    if (!name || !email || !password || !confirmPassword) {
      Toast.show({
        type: "error",
        text1: "Missing information",
        text2: "All fields are required",
      });
      return;
    }

    if (password !== confirmPassword) {
      Toast.show({
        type: "error",
        text1: "Passwords do not match",
      });
      return;
    }

    if (password.length < 6) {
      Toast.show({
        type: "error",
        text1: "Weak password",
        text2: "Password must be at least 6 characters",
      });
      return;
    }

    setLoading(true);
    const result = await signUp({ name, email, password });
    if (result.error) {
      console.log("error",result)
      setLoading(false);
      Toast.show({
        type: "error",
        text1: "Sign Up failed",
        text2: result.message,
      });
      return;
    }
    // simulate API call
    setLoading(false);
    Toast.show({
      type: "success",
      text1: "Account created 🎉",
      text2: "You can now sign in",
    });
    resetForm();
    console.log(result.data);
    router.replace("/auth/sign-in");
  };

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <ThemedView style={styles.header}>
        <ThemedText type="title">Create Account</ThemedText>
        <ThemedText style={styles.subtitle}>Join ZohoChat today</ThemedText>
      </ThemedView>
      <SafeAreaView>
        {/* Form */}
        <ThemedView style={styles.form}>
          <TextInput
            placeholder="Full Name"
            placeholderTextColor="#94A3B8"
            value={name}
            onChangeText={setName}
            style={[
              styles.input,
              { backgroundColor: inputBg, color: textColor },
            ]}
          />

          <TextInput
            placeholder="Email"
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

          <TextInput
            placeholder="Password"
            placeholderTextColor="#94A3B8"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={[
              styles.input,
              { backgroundColor: inputBg, color: textColor },
            ]}
          />

          <TextInput
            placeholder="Confirm Password"
            placeholderTextColor="#94A3B8"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            style={[
              styles.input,
              { backgroundColor: inputBg, color: textColor },
            ]}
          />

          <ThemedButton
            title="Create Account"
            loading={loading}
            onPress={handleSignUp}
            style={styles.button}
          />
        </ThemedView>
      </SafeAreaView>

      {/* Footer */}
      <ThemedView style={styles.footer}>
        <ThemedText>Already have an account?</ThemedText>
        <ThemedText type="link" onPress={() => router.replace("/auth/sign-in")}>
          Sign In
        </ThemedText>
      </ThemedView>
    </ThemedView>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "space-between",
  },

  header: {
    marginTop: 60,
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

  footer: {
    alignItems: "center",
    gap: 6,
    marginBottom: 16,
  },
});
