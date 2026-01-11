import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import {
  getUserProfile,
  ProfilPayload,
  updateProfile,
} from "@/services/user.service";
import { clearAuth } from "@/utils/auth-storage";
import { formatDate } from "@/utils/formatDate";
import { showToast } from "@/utils/ToastUtils";
import DateTimePicker from "@react-native-community/datetimepicker";

import { FontAwesome } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Linking,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const initialState = {
  name: "",
  about: "",
  username: "",
  dob: "",
  instagram: "",
  twitter: "",
  linkedin: "",
  facebook: "",
};

export default function ProfileScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];
  const [isModalVisible, setModalVisible] = useState(false);
  const [profileImage, setProfileImage] = useState("https://i.pravatar.cc/300");
  const [user, setUser] = useState<any>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [profile, setProfile] = useState<any>();
  const [isLoading, setIsLoading] = useState(false);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("Permission required to access gallery");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      console.log(result.assets[0]);
      setProfileImage(result.assets[0].uri);
      setProfile({
        uri: result.assets[0].uri,
        name: result.assets[0].fileName,
        type: result.assets[0].mimeType,
        fileSize: result.assets[0].fileSize,
      });
    }
  };

  // Prefilled values
  const [form, setForm] = useState(initialState);
  const loadUserProfile = async () => {
    try {
      setIsLoading(true);
      const result = await getUserProfile();
      if (!result?.data?.data) return;
      setForm({
        name: result.data.data.user.username,
        about: result.data.data.bio,
        username: result.data.data.user.email,
        dob: result?.data?.data.dob,
        instagram: result?.data?.data?.socialLinks?.instagram,
        twitter: result?.data?.data?.socialLinks?.twitter,
        linkedin: result?.data?.data?.socialLinks?.linkedin,
        facebook: result?.data?.data?.socialLinks?.facebook,
      });
      setUser(result?.data?.data || null);
      setProfileImage(
        result?.data?.data?.avatarUrl || "https://i.pravatar.cc/300"
      );
    } catch (error) {
      console.log("ERROR: Something went wrong while fetching your profile");
      showToast.error("Failed to load profile", "Please try again later");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadUserProfile();
  }, []);

  const handleLogOut = () => {
    clearAuth().then(() => router.replace("/auth/sign-in"));
  };
  const maxDate = new Date();
  maxDate.setFullYear(maxDate.getFullYear() - 13);

  const handleSave = async () => {
    try {
      const { username, ...rest } = form;
      const payload: ProfilPayload = {
        ...rest,
        dob: new Date(rest.dob),
        bio: rest.about,
      };
      const result = await updateProfile(payload, profile);
      setModalVisible(false);
      if (result.error) {
        showToast.error("Update failed", result.message);
        return;
      }
      showToast.success(
        "Profile updated",
        "Your profile has been successfully updated."
      );
      loadUserProfile();
    } catch (error) {
      console.log("ERROR: something went wrong while updating your profile");
      showToast.error(
        "Update failed",
        "Something went wrong. Please try again"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const socialIcons = [
    {
      key: "facebook",
      url: user?.socialLinks?.facebook,
      name: "facebook",
    },
    {
      key: "instagram",
      url: user?.socialLinks?.instagram,
      name: "instagram",
    },
    {
      key: "twitter",
      url: user?.socialLinks?.twitter,
      name: "twitter",
    },
    {
      key: "linkedin",
      url: user?.socialLinks?.linkedin,
      name: "linkedin",
    },
  ].filter((item) => item.url);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <ThemedView>
        {/* Header */}
        <View style={styles.header}>
          <ThemedText type="defaultSemiBold" style={styles.headerText}>
            Profile
          </ThemedText>
        </View>

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={pickImage}
            style={[styles.avatarWrapper, { borderColor: theme.accent }]}
          >
            <Image source={{ uri: profileImage }} style={styles.avatar} />

            {/* Camera badge */}
            <View
              style={[styles.cameraBadge, { backgroundColor: theme.accent }]}
            >
              <ThemedText style={styles.cameraText}>📷</ThemedText>
            </View>
          </TouchableOpacity>

          <ThemedText style={styles.name}>{form.name}</ThemedText>
        </View>

        {/* Info Sections */}
        <View style={styles.section}>
          <ThemedText style={styles.label}>About</ThemedText>
          <TouchableOpacity activeOpacity={0.6} style={styles.row}>
            <ThemedText style={styles.value}>
              {user?.bio ? user.bio : " Hey there! I’m using ChatApp"}
            </ThemedText>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.label}>Email</ThemedText>
          <View style={styles.row}>
            <ThemedText style={styles.value}>{user?.user?.email}</ThemedText>
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.label}>Username</ThemedText>
          <View style={styles.row}>
            <ThemedText
              style={styles.value}
            >{`@${user?.user?.username}`}</ThemedText>
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.label}>Date of Birth</ThemedText>
          <View style={styles.row}>
            <ThemedText style={styles.value}>
              {formatDate(user?.dob || `${new Date()}`) || "Not added"}
            </ThemedText>
          </View>
        </View>

        {socialIcons.length > 0 && (
          <View style={styles.socialIconsRow}>
            {socialIcons.map((item) => (
              <TouchableOpacity
                key={item.key}
                activeOpacity={0.7}
                onPress={() => Linking.openURL(item.url)}
                style={styles.socialIconBtn}
              >
                {/*@ts-ignore*/}
                <FontAwesome name={item.name} size={22} color={theme.accent} />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Actions */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setModalVisible(true)}
          style={[styles.actionBtn, { backgroundColor: theme.accent }]}
        >
          <ThemedText style={styles.actionText}>Edit Profile</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleLogOut}
          activeOpacity={0.7}
          style={[styles.actionBtn, { backgroundColor: "#ce0000ff" }]}
        >
          <ThemedText style={styles.actionText}>Logout</ThemedText>
        </TouchableOpacity>
        <Modal
          visible={isModalVisible}
          animationType="slide"
          transparent
          onRequestClose={() => setModalVisible(false)}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <View style={styles.modalOverlay}>
              <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
              >
                <View
                  style={[
                    styles.modalContent,
                    { backgroundColor: theme.background },
                  ]}
                >
                  <ScrollView
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                  >
                    {/* 🔽 ALL YOUR MODAL CONTENT GOES HERE 🔽 */}

                    {/* Modal Header */}
                    <View style={styles.modalHeader}>
                      <TouchableOpacity onPress={() => setModalVisible(false)}>
                        <ThemedText style={styles.cancelText}>
                          Cancel
                        </ThemedText>
                      </TouchableOpacity>

                      <ThemedText type="defaultSemiBold">
                        Edit Profile
                      </ThemedText>

                      <TouchableOpacity onPress={handleSave}>
                        <ThemedText
                          style={[styles.saveText, { color: theme.accent }]}
                        >
                          Save
                        </ThemedText>
                      </TouchableOpacity>
                    </View>

                    <View style={styles.modalAvatarSection}>
                      <TouchableOpacity activeOpacity={0.8} onPress={pickImage}>
                        <Image
                          source={{ uri: profileImage }}
                          style={styles.modalAvatar}
                        />
                      </TouchableOpacity>

                      <ThemedText style={styles.changePhotoText}>
                        Change profile photo
                      </ThemedText>
                    </View>

                    {/* Form */}
                    <View style={styles.formGroup}>
                      <ThemedText style={styles.label}>Name</ThemedText>
                      <TextInput
                        value={form.name}
                        placeholderTextColor={theme.bg}
                        onChangeText={(text) =>
                          setForm({ ...form, name: text })
                        }
                        style={[
                          styles.input,
                          { borderColor: theme.accent, color: theme.text },
                        ]}
                      />
                    </View>

                    <View style={styles.formGroup}>
                      <ThemedText style={styles.label}>About</ThemedText>
                      <TextInput
                        value={form.about}
                        placeholderTextColor={theme.bg}
                        onChangeText={(text) =>
                          setForm({ ...form, about: text })
                        }
                        style={[
                          styles.input,
                          {
                            borderColor: theme.accent,
                            color: theme.text,
                          },
                        ]}
                      />
                    </View>

                    <View style={styles.formGroup}>
                      <ThemedText style={styles.label}>Username</ThemedText>
                      <TextInput
                        value={form.username}
                        placeholderTextColor={theme.bg}
                        editable={false}
                        style={[
                          styles.input,
                          styles.disabledInput,
                          { color: theme.text },
                        ]}
                      />
                    </View>

                    <View style={styles.formGroup}>
                      <ThemedText style={styles.label}>
                        Date of Birth
                      </ThemedText>

                      <TouchableOpacity
                        onPress={() => setShowDatePicker(true)}
                        activeOpacity={0.7}
                      >
                        <View
                          style={[
                            styles.input,
                            {
                              borderColor: theme.accent,
                              justifyContent: "center",
                            },
                          ]}
                        >
                          <ThemedText style={{ fontSize: 16 }}>
                            {formatDate(form?.dob || `${new Date()}`) ||
                              "Select date of birth"}
                          </ThemedText>
                        </View>
                      </TouchableOpacity>
                    </View>

                    <View style={styles.formGroup}>
                      <ThemedText style={styles.label}>Facebook</ThemedText>
                      <TextInput
                        placeholder="https://facebook.com/username"
                        value={form.facebook}
                        placeholderTextColor={theme.bg}
                        onChangeText={(text) =>
                          setForm({ ...form, facebook: text })
                        }
                        style={[
                          styles.input,
                          { borderColor: theme.accent, color: theme.text },
                        ]}
                      />
                    </View>

                    <View style={styles.formGroup}>
                      <ThemedText style={styles.label}>Instagram</ThemedText>
                      <TextInput
                        placeholder="https://instagram.com/username"
                        value={form.instagram}
                        placeholderTextColor={theme.bg}
                        onChangeText={(text) =>
                          setForm({ ...form, instagram: text })
                        }
                        style={[
                          styles.input,
                          { borderColor: theme.accent, color: theme.text },
                        ]}
                      />
                    </View>

                    <View style={styles.formGroup}>
                      <ThemedText style={styles.label}>Twitter</ThemedText>
                      <TextInput
                        placeholder="https://twitter.com/username"
                        value={form.twitter}
                        placeholderTextColor={theme.bg}
                        onChangeText={(text) =>
                          setForm({ ...form, twitter: text })
                        }
                        style={[
                          styles.input,
                          { borderColor: theme.accent, color: theme.text },
                        ]}
                      />
                    </View>

                    <View style={styles.formGroup}>
                      <ThemedText style={styles.label}>LinkedIn</ThemedText>
                      <TextInput
                        placeholder="https://linkedin.com/in/username"
                        value={form.linkedin}
                        placeholderTextColor={theme.bg}
                        onChangeText={(text) =>
                          setForm({ ...form, linkedin: text })
                        }
                        style={[
                          styles.input,
                          { borderColor: theme.accent, color: theme.text },
                        ]}
                      />
                    </View>
                    {showDatePicker && (
                      <DateTimePicker
                        value={
                          form.dob ? new Date(form.dob) : new Date(2000, 0, 1)
                        }
                        mode="date"
                        display={Platform.OS === "ios" ? "spinner" : "default"}
                        maximumDate={maxDate}
                        onChange={(event, selectedDate) => {
                          setShowDatePicker(false);

                          if (selectedDate) {
                            const formatted = selectedDate
                              .toISOString()
                              .split("T")[0];
                            setForm({ ...form, dob: formatted });
                          }
                        }}
                      />
                    )}
                  </ScrollView>
                </View>
              </KeyboardAvoidingView>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    paddingVertical: 12,
    alignItems: "center",
  },
  headerText: {
    fontSize: 18,
  },
  avatarSection: {
    alignItems: "center",
    marginVertical: 24,
  },
  avatarWrapper: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },
  name: {
    marginTop: 12,
    fontSize: 18,
    opacity: 0.9,
  },
  section: {
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#00000020",
  },
  label: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 4,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  value: {
    fontSize: 16,
    opacity: 0.85,
  },
  actionBtn: {
    marginTop: 32,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  actionText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "#00000070",
    justifyContent: "flex-end",
  },
  modalContent: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
  },
  cancelText: {
    fontSize: 16,
    opacity: 0.7,
  },
  saveText: {
    fontSize: 16,
    fontWeight: "600",
  },
  formGroup: {
    marginTop: 16,
  },
  input: {
    marginTop: 6,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  disabledInput: {
    opacity: 0.6,
  },
  cameraBadge: {
    position: "absolute",
    bottom: 4,
    right: 4,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  cameraText: {
    color: "#fff",
    fontSize: 14,
  },

  modalAvatarSection: {
    alignItems: "center",
    marginTop: 16,
  },
  modalAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  changePhotoText: {
    marginTop: 8,
    fontSize: 13,
    opacity: 0.6,
  },
  socialRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
    gap: 10,
  },
  socialText: {
    fontSize: 15,
    opacity: 0.85,
  },
  socialIconsRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
    marginTop: 12,
  },

  socialIconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },

  socialIcon: {
    fontSize: 22,
  },
});
