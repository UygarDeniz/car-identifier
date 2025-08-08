import { useAuth } from "@/components/AuthContext";
import { Button } from "@/components/Button";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Colors } from "@/constants/Colors";
import React from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";

import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function Profile() {
  const { user, signOut } = useAuth();
  const theme = useColorScheme() ?? "light";

  const handleSignOut = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Sign Out",
        style: "destructive",
        onPress: async () => {
          try {
            await signOut();
          } catch {
            Alert.alert("Error", "Failed to sign out");
          }
        },
      },
    ]);
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View
            style={[
              styles.avatar,
              { backgroundColor: "#fff" },
            ]}
          >
            <MaterialCommunityIcons
              name="account"
              size={40}
              color={"#000"}
            />
          </View>
        </View>

        <View style={styles.section}>
          <ThemedText size="medium" weight="bold" style={styles.sectionTitle}>
            Account Information
          </ThemedText>

          <View
            style={[
              styles.infoCard,
              { backgroundColor: Colors[theme].surface },
            ]}
          >
            <View style={styles.infoRow}>
              <ThemedText size="small" color="muted">
                Email
              </ThemedText>
              <ThemedText size="small">{user?.email}</ThemedText>
            </View>
            <View style={styles.infoRow}>
              <ThemedText size="small" color="muted">
                Account Created
              </ThemedText>
              <ThemedText size="small">
                {user?.metadata.creationTime
                  ? new Date(user.metadata.creationTime).toLocaleDateString()
                  : "Unknown"}
              </ThemedText>
            </View>
            <View style={styles.infoRow}>
              <ThemedText size="small" color="muted">
                Last Sign In
              </ThemedText>
              <ThemedText size="small">
                {user?.metadata.lastSignInTime
                  ? new Date(user.metadata.lastSignInTime).toLocaleDateString()
                  : "Unknown"}
              </ThemedText>
            </View>
          </View>
        </View>

        <View style={styles.actions}>
          <Button
            variant="outline"
            size="lg"
            style={styles.signOutButton}
            onPress={handleSignOut}
          >
            Sign Out
          </Button>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 60,
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  name: {
    marginBottom: 4,
  },
  email: {
    textAlign: "center",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  infoCard: {
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  settingsCard: {
    borderRadius: 12,
    overflow: "hidden",
  },
  settingButton: {
    justifyContent: "flex-start",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.1)",
  },
  actions: {
    marginTop: 32,
  },
  signOutButton: {
    width: "100%",
  },
});
