import { Button } from "@/components/Button";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Image } from "expo-image";
import { router } from "expo-router";
import { StyleSheet } from "react-native";

export default function Index() {
  return (
    <ThemedView style={styles.container} safe>
      <ThemedView style={styles.content}>
        <Image
          source={require("@/assets/images/car2.png")}
          style={styles.image}
          contentFit="contain"
        />
        <ThemedText size="2xl" weight="bold" style={styles.title}>
          Identifying cars is now easier than ever
        </ThemedText>
        <Button
          size="xl"
          variant="primary"
          onPress={() => router.push("/onboarding/instructions")}
          style={[styles.getStartedButton]}
        >
          Get Started
        </Button>

        <Button
          variant="ghost"
          onPress={() => router.push("/auth/login")}
          asChild
        >
          <ThemedView style={styles.loginButton}>
            <ThemedText>You already have an account?</ThemedText>
            <ThemedText style={styles.loginText}>Login</ThemedText>
          </ThemedView>
        </Button>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  image: {
    width: "80%",
    height: "50%",
    marginBottom: 20,
  },
  title: {
    marginBottom: 40,
    textAlign: "center",
    width: "80%",
  },
  getStartedButton: {
    marginTop: 20,
    width: "100%",
    borderRadius: 100,
  },
  loginButton: {
    alignContent: "center",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
  },
  loginText: {
    fontWeight: "bold",
  },
});
