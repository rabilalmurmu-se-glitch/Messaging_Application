import { ThemedText } from "@/components/themed-text";
import { useThemeColor } from "@/hooks/use-theme-color";
import React from "react";
import { StyleSheet, View } from "react-native";

export const toastConfig = {
  success: (props: any) => {
    const bg = useThemeColor({}, "tint");
    const text = useThemeColor({}, "background");

    return (
      <View style={[styles.container, { backgroundColor: bg }]}>
        <ThemedText type="defaultSemiBold" style={{ color: text }}>
          {props.text1}
        </ThemedText>
        {props.text2 && (
          <ThemedText style={[styles.subText, { color: text }]}>
            {props.text2}
          </ThemedText>
        )}
      </View>
    );
  },

  error: (props: any) => {
    return (
      <View style={[styles.container, styles.error]}>
        <ThemedText type="defaultSemiBold" style={{ color: "#fff" }}>
          {props.text1}
        </ThemedText>
        {props.text2 && (
          <ThemedText style={styles.subText}>
            {props.text2}
          </ThemedText>
        )}
      </View>
    );
  },

  info: (props: any) => {
    return (
      <View style={[styles.container, styles.info]}>
        <ThemedText type="defaultSemiBold">
          {props.text1}
        </ThemedText>
      </View>
    );
  },
};

const styles = StyleSheet.create({
  container: {
    width: "90%",
    padding: 14,
    borderRadius: 14,
    marginTop: 12,
    alignSelf: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
  },
  subText: {
    marginTop: 4,
    opacity: 0.85,
  },
  error: {
    backgroundColor: "#EF4444",
  },
  info: {
    backgroundColor: "#64748B",
  },
});
