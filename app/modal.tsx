import { ThemedView } from "@/components/themed-view";
import { getToken } from "@/utils/auth-storage";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { StyleSheet } from "react-native";
import { Fold } from "react-native-animated-spinkit";

export default function ModalScreen() {
  const router = useRouter();
  useEffect(() => {
    const initializeApp = async () => {
      const token = await getToken();
      setTimeout(() => {
        if (token) {
          router.replace("/(tabs)");
        } else {
          router.replace("/welcome");
        }
      }, 1000);
    };
    initializeApp();
  }, []);
  return (
    <ThemedView style={styles.container}>
      <Fold size={30} color="#df3f00ff" />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
