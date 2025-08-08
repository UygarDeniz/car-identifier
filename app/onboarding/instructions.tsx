import { Button } from "@/components/Button";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { router } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function Instructions() {
  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText size="2xl" weight="bold" style={styles.title}>
          How It Works
        </ThemedText>
        <ThemedText size="large" style={styles.subtitle}>
          Identify any car in just a few simple steps
        </ThemedText>
      </View>

      <View style={styles.stepsContainer}>
        <View style={styles.step}>
          <ThemedView variant="card" style={styles.stepIcon}>
            <ThemedText weight="bold" color="primary">
              1
            </ThemedText>
          </ThemedView>
          <View style={styles.stepContent}>
            <ThemedText weight="bold" style={styles.stepTitle}>
              Take a Photo
            </ThemedText>
            <ThemedText size="small" style={styles.stepDescription}>
              Point your camera at any car and snap a clear photo
            </ThemedText>
          </View>
        </View>

        <View style={styles.stepDivider} />

        <View style={styles.step}>
          <ThemedView variant="card" style={styles.stepIcon}>
            <ThemedText weight="bold" color="primary">
              2
            </ThemedText>
          </ThemedView>
          <View style={styles.stepContent}>
            <ThemedText weight="bold" style={styles.stepTitle}>
              AI Analysis
            </ThemedText>
            <ThemedText size="small" style={styles.stepDescription}>
              AI analyzes the image to identify the car
            </ThemedText>
          </View>
        </View>

        <View style={styles.stepDivider} />

        <View style={styles.step}>
          <ThemedView variant="card" style={styles.stepIcon}>
            <ThemedText weight="bold" color="primary" size="xl">
              3
            </ThemedText>
          </ThemedView>

          <View style={styles.stepContent}>
            <ThemedText weight="bold" style={styles.stepTitle}>
              Get Details
            </ThemedText>
            <ThemedText size="small" style={styles.stepDescription}>
              Receive information about the car
            </ThemedText>
          </View>
        </View>

        <View style={styles.stepDivider} />
      </View>

      <ThemedView variant="card" style={styles.tipsContainer}>
        <ThemedText weight="bold" style={styles.tipsTitle}>
          💡 Tips
        </ThemedText>
        <ThemedText style={styles.tipText}>
          • Ensure good lighting for best results
        </ThemedText>
        <ThemedText style={styles.tipText}>
          • Keep the car clearly visible in the frame
        </ThemedText>
      </ThemedView>

      <View style={styles.buttonContainer}>
        <Button
          size="xl"
          onPress={() => router.push("/auth/signup")}
          style={styles.button}
        >
          🚗 Start Identifying Cars
        </Button>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    alignItems: "center",
    marginTop: 60,
    marginBottom: 40,
  },
  title: {
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    lineHeight: 22,
  },
  stepsContainer: {
    flex: 1,
    marginBottom: 30,
  },
  step: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  stepIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
    padding: 0,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    marginBottom: 4,
  },
  stepDescription: {
    lineHeight: 20,
  },
  stepDivider: {
    height: 20,
    width: 2,
    marginLeft: 19,
    marginBottom: 20,
    backgroundColor: "#e0e0e0",
  },
  tipsContainer: {
    padding: 20,
    marginBottom: 30,
  },
  tipsTitle: {
    marginBottom: 12,
  },
  tipText: {
    lineHeight: 20,
    marginBottom: 8,
  },
  buttonContainer: {
    marginBottom: 40,
  },
  button: {
    width: "100%",
    borderRadius: 100,
  },
});
