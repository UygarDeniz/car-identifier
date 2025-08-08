import { useAuth } from "@/components/AuthContext";
import { Button } from "@/components/Button";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Colors } from "@/constants/Colors";
import {
  CarIdentificationService,
  CarResult,
} from "@/services/carIdentification";
import { HistoryService } from "@/services/history";
import { router, useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";

type Step = "Analyzing the car..." | "Compressing and saving to history...";
export default function AnalyzingPage() {
  const theme = useColorScheme() ?? "light";
  const { user } = useAuth();
  const { imageUri } = useLocalSearchParams<{ imageUri: string }>();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [carResult, setCarResult] = useState<CarResult | null>(null);
  const [currentStep, setCurrentStep] = useState<Step>(
    "Analyzing the car..."
  );

  const analyzeCar = useCallback(async () => {
    if (!imageUri) return;

    try {
      setIsLoading(true);
      setError(null);
      setCurrentStep("Analyzing the car...");

      const response = await CarIdentificationService.identifyCar(imageUri);
      setCarResult(response);

      if (response.success) {
        try {
          setCurrentStep("Compressing and saving to history...");
          await HistoryService.saveAnalysisResult(
            user!.uid,
            imageUri,
            response.carInfo
          );
          console.log("Analysis result saved to history successfully");
        } catch (historyError) {
          console.error("Failed to save to history:", historyError);
        }
      }
    } catch (err) {
      console.error("Error analyzing car:", err);
      setError(err instanceof Error ? err.message : "Failed to analyze car");
    } finally {
      setIsLoading(false);
    }
  }, [imageUri, user]);

  useEffect(() => {
    if (imageUri) {
      analyzeCar();
    }
  }, [imageUri, analyzeCar]);

  const handleRetry = () => {
    setError(null);
    setCarResult(null);
    setCurrentStep("Analyzing the car...");
    analyzeCar();
  };

  const handleBack = () => {
    router.back();
  };

  const handleViewHistory = () => {
    router.push("/(tabs)/history");
  };

  if (!imageUri) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>No image selected</ThemedText>
        <Pressable onPress={handleBack} style={styles.backButton}>
          <ThemedText>Go Back</ThemedText>
        </Pressable>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: imageUri }} style={styles.selectedImage} />
        </View>

        <View style={styles.analysisContainer}>
          {isLoading && (
            <View style={styles.progressContainer}>
              <ActivityIndicator
                size="large"
                color={Colors[theme].primary}
                style={styles.spinner}
              />
              <ThemedText weight="bold" style={styles.analyzingText}>
                {currentStep}
              </ThemedText>
            </View>
          )}

          {error && (
            <View style={styles.errorContainer}>
              <ThemedText style={styles.errorText} color="error">
                {error}
              </ThemedText>
              <Pressable onPress={handleRetry} style={styles.retryButton}>
                <ThemedText style={styles.retryButtonText}>
                  Try Again
                </ThemedText>
              </Pressable>
            </View>
          )}

          {carResult && !isLoading && (
            <View style={styles.resultContainer}>
              <ThemedText weight="bold" style={styles.resultTitle}>
                Car Identification Results
              </ThemedText>

              <View style={styles.resultItem}>
                <ThemedText style={styles.resultLabel}>Brand:</ThemedText>
                <ThemedText weight="bold">{carResult.carInfo.brand}</ThemedText>
              </View>

              <View style={styles.resultItem}>
                <ThemedText style={styles.resultLabel}>Model:</ThemedText>
                <ThemedText weight="bold">{carResult.carInfo.model}</ThemedText>
              </View>

              <View style={styles.resultItem}>
                <ThemedText style={styles.resultLabel}>Year:</ThemedText>
                <ThemedText weight="bold">{carResult.carInfo.year}</ThemedText>
              </View>

              <View style={styles.resultItem}>
                <ThemedText style={styles.resultLabel}>Confidence:</ThemedText>
                <ThemedText weight="bold">
                  {carResult.carInfo.confidence * 100}%
                </ThemedText>
              </View>

              <View style={styles.buttonContainer}>
                <Button onPress={handleBack} variant="ghost">
                  Analyze Another Car
                </Button>

                <Button onPress={handleViewHistory}>View History</Button>
              </View>
            </View>
          )}
        </View>
      </View>

      {isLoading && (
        <View style={styles.footer}>
          <ThemedText size="small" color="muted" style={styles.footerText}>
            {currentStep.includes("Compressing")
              ? "Compressing image and uploading..."
              : "This may take a few moments..."}
          </ThemedText>
        </View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  imageContainer: {
    marginBottom: 40,
  },
  selectedImage: {
    width: 200,
    height: 150,
    borderRadius: 12,
  },
  analysisContainer: {
    alignItems: "center",
    width: "100%",
  },
  progressContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  spinner: {
    marginBottom: 20,
  },
  analyzingText: {
    marginBottom: 20,
    textAlign: "center",
  },
  errorContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  errorText: {
    textAlign: "center",
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: Colors.light.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: "white",
    fontWeight: "600",
  },
  resultContainer: {
    width: "100%",
    maxWidth: 300,
    alignItems: "center",
  },
  resultTitle: {
    fontSize: 20,
    marginBottom: 24,
    textAlign: "center",
  },
  resultItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  resultLabel: {
    color: Colors.light.textSecondary,
  },
  backButton: {
    backgroundColor: Colors.light.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  backButtonText: {
    color: "white",
    fontWeight: "600",
  },
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 24,
  },
  historyButton: {
    backgroundColor: Colors.light.background,
    borderWidth: 2,
    borderColor: Colors.light.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  historyButtonText: {
    color: Colors.light.primary,
    fontWeight: "600",
  },
  footer: {
    alignItems: "center",
    marginBottom: 40,
  },
  footerText: {
    textAlign: "center",
  },
});
