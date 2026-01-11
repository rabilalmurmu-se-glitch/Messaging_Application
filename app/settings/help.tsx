import Entypo from "@expo/vector-icons/Entypo";
import React, { useState } from "react";
import {
    LayoutAnimation,
    Platform,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    UIManager,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

if (Platform.OS === "android") {
  UIManager.setLayoutAnimationEnabledExperimental?.(true);
}

const FAQS = [
  {
    id: "1",
    question: "How do I create a new account?",
    answer:
      "You can create a new account by registering with your email and password.",
  },
  {
    id: "2",
    question: "How do I reset my password?",
    answer:
      "Go to Settings → Account → Change Password and follow the instructions.",
  },
  {
    id: "3",
    question: "How do I block a user?",
    answer: "Open the user's profile and tap on the Block option.",
  },
  {
    id: "4",
    question: "Is my data secure?",
    answer:
      "Yes. We use industry-standard security practices to protect your data.",
  },
];

export default function HelpSupportScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* FAQ Section */}
        <ThemedText style={styles.sectionTitle}>
          Frequently Asked Questions
        </ThemedText>

        {FAQS.map((faq) => {
          const isOpen = openId === faq.id;

          return (
            <TouchableOpacity
              key={faq.id}
              activeOpacity={0.8}
              onPress={() => toggleFAQ(faq.id)}
              style={styles.faqItem}
            >
              <View style={styles.faqHeader}>
                <ThemedText type="defaultSemiBold" style={{ flex: 1 }}>
                  {faq.question}
                </ThemedText>
                <Entypo
                  name={isOpen ? "chevron-up" : "chevron-down"}
                  size={18}
                  color={theme.text}
                />
              </View>

              {isOpen && (
                <ThemedText style={styles.answer}>{faq.answer}</ThemedText>
              )}
            </TouchableOpacity>
          );
        })}

        {/* Support Section */}
        <ThemedText style={styles.sectionTitle}>Support</ThemedText>

        <TouchableOpacity style={styles.supportItem}>
          <Entypo name="mail" size={18} color={theme.accent} />
          <ThemedText>Contact Support</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.supportItem}>
          <Entypo name="warning" size={18} color={theme.accent} />
          <ThemedText>Report a Problem</ThemedText>
        </TouchableOpacity>
      </ScrollView>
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
  faqItem: {
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#00000020",
  },
  faqHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  answer: {
    marginTop: 8,
    opacity: 0.7,
    lineHeight: 20,
  },
  supportItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#00000020",
  },
});
