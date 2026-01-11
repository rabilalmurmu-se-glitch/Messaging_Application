import { ThemedButton } from "@/components/themed-button";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";
import { signIn } from "@/services/auth.service";
import { saveToken, saveUserData } from "@/utils/auth-storage";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

const SignIn = () => {
  const router = useRouter();
  const inputBg = useThemeColor({}, "bg");
  const textColor = useThemeColor({}, "text");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    if (!email || !password) {
      Toast.show({
        type: "error",
        text1: "Missing information",
        text2: "Email and password are required",
      });
      return;
    }

    setLoading(true);

    // simulate API call
    const result = await signIn({ email, password });
    if (result.error) {
      setLoading(false);
      Toast.show({
        type: "error",
        text1: "Sign In failed",
        text2: result.message,
      });
      return;
    }
    setLoading(false);
    Toast.show({
      type: "success",
      text1: "Welcome back 👋",
    });

    console.log(result.data);
    const { token, user } = result.data;
    const userDataString = JSON.stringify(user);
    Promise.all([saveUserData(userDataString), saveToken(token)]).then(() => {
      router.replace("/(tabs)");
    });
  };

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <ThemedView style={styles.header}>
        <ThemedText type="title">Sign In</ThemedText>
        <ThemedText style={styles.subtitle}>
          Welcome back to ZohoChat
        </ThemedText>
      </ThemedView>
      <SafeAreaView>
        {/* Form */}
        <ThemedView style={styles.form}>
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

          <ThemedButton
            title="Sign In"
            loading={loading}
            onPress={handleSignIn}
            style={styles.button}
          />

          <ThemedText
            type="link"
            style={styles.forgot}
            onPress={() => router.replace("/auth/forgot-password")}
          >
            Forgot password?
          </ThemedText>
        </ThemedView>
      </SafeAreaView>

      {/* Footer */}
      <ThemedView style={styles.footer}>
        <ThemedText>Don’t have an account?</ThemedText>
        <ThemedText type="link" onPress={() => router.replace("/auth/sign-up")}>
          Create one
        </ThemedText>
      </ThemedView>
    </ThemedView>
  );
};

export default SignIn;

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

  forgot: {
    textAlign: "center",
    marginTop: 8,
  },

  footer: {
    alignItems: "center",
    gap: 6,
    marginBottom: 16,
  },
});
