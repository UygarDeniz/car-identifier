import { useAuth } from "@/components/AuthContext";
import { Button } from "@/components/Button";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Colors } from "@/constants/Colors";
import { HistoryService } from "@/services/history";
import { HistoryEntry } from "@/types/types";
import { MaterialIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { DocumentSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  useColorScheme,
  View,
} from "react-native";
type HistoryResult = {
  entries: HistoryEntry[];
  lastDoc: DocumentSnapshot | null;
  hasNextPage: boolean;
};

export default function History() {
  const theme = useColorScheme() ?? "light";
  const { user } = useAuth();
  const [historyResult, setHistoryResult] = useState<HistoryResult>({
    entries: [],
    lastDoc: null,
    hasNextPage: true,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getHistory = async () => {
      if (!user?.uid) return;

      try {
        setIsLoading(true);
        setError(null);
        const res = await HistoryService.getUserHistory(user.uid, 2, null);
        setHistoryResult({
          entries: res.entries,
          lastDoc: res.lastDoc,
          hasNextPage: res.hasNextPage,
        });
      } catch (err) {
        console.error("Error loading history:", err);
        setError(err instanceof Error ? err.message : "Failed to load history");
      } finally {
        setIsLoading(false);
      }
    };

    getHistory();
  }, [user?.uid]);

  const loadMore = async () => {
    if (!user?.uid || isLoadingMore || !historyResult.hasNextPage) return;

    try {
      setIsLoadingMore(true);
      const res = await HistoryService.getUserHistory(
        user.uid,
        2,
        historyResult.lastDoc
      );
      setHistoryResult((prev) => ({
        entries: [...prev.entries, ...res.entries],
        lastDoc: res.lastDoc,
        hasNextPage: res.hasNextPage,
      }));
    } catch (err) {
      console.error("Error loading more history:", err);
      setError(
        err instanceof Error ? err.message : "Failed to load more history"
      );
    } finally {
      setIsLoadingMore(false);
    }
  };

  if (isLoading) {
    return (
      <ThemedView style={[styles.container, { justifyContent: "center" }]}>
        <ActivityIndicator size="large" color={Colors[theme].primary} />
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText size="large" weight="bold" style={styles.title}>
          History
        </ThemedText>
        <ThemedText size="medium" style={styles.subtitle}>
          Your car identification history
        </ThemedText>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {error ? (
          <ThemedView variant="card" style={styles.errorState}>
            <ThemedText weight="bold" style={styles.errorTitle} color="error">
              Error Loading History
            </ThemedText>
            <ThemedText size="small" style={styles.errorDescription}>
              {error}
            </ThemedText>
          </ThemedView>
        ) : historyResult.entries.length === 0 ? (
          <ThemedView variant="card" style={styles.emptyState}>
            <ThemedText weight="bold" style={styles.emptyTitle}>
              No History Yet
            </ThemedText>
            <ThemedText size="small" style={styles.emptyDescription}>
              Your identified cars will appear here
            </ThemedText>
          </ThemedView>
        ) : (
          <View style={styles.resultsContainer}>
            {historyResult.entries.map((entry) => (
              <ThemedView
                key={entry.id}
                variant="card"
                style={styles.resultCard}
              >
                <Image
                  source={{ uri: entry.imageUri }}
                  style={styles.resultImage}
                  contentFit="cover"
                />
                <View style={styles.resultInfo}>
                  <ThemedText weight="bold" style={styles.carTitle}>
                    {entry.carInfo.brand} {entry.carInfo.model}
                  </ThemedText>
                  <ThemedText size="small" color="muted" style={styles.carYear}>
                    {entry.carInfo.year}
                  </ThemedText>
                  <View style={styles.confidenceContainer}>
                    <MaterialIcons
                      name="verified"
                      size={16}
                      color={Colors[theme].primary}
                    />
                    <ThemedText size="small" color="muted">
                      {Math.round(entry.carInfo.confidence * 100)}% confidence
                    </ThemedText>
                  </View>
                  <ThemedText
                    size="small"
                    color="muted"
                    style={styles.timestamp}
                  >
                    {entry.timestamp.toLocaleDateString()}{" "}
                    {entry.timestamp.toLocaleTimeString()}
                  </ThemedText>
                </View>
              </ThemedView>
            ))}
          </View>
        )}
      </ScrollView>
      {historyResult.hasNextPage && (
        <Button
          variant="outline"
          size="default"
          onPress={loadMore}
          disabled={isLoadingMore}
          style={styles.loadMoreButton}
        >
          {isLoadingMore ? (
            <ActivityIndicator size="small" color={Colors[theme].primary} />
          ) : (
            "Load more"
          )}
        </Button>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  header: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 24,
  },
  loadMoreButton: {
    margin: 24,
    marginTop: 16,
  },
  title: {
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
  },
  emptyState: {
    padding: 24,
    alignItems: "center",
  },
  emptyTitle: {
    marginBottom: 8,
    textAlign: "center",
  },
  emptyDescription: {
    textAlign: "center",
    lineHeight: 20,
  },
  resultCard: {
    flexDirection: "row",
    padding: 16,
    gap: 12,
  },
  resultImage: {
    width: 80,
    height: 60,
    borderRadius: 8,
  },
  resultInfo: {
    flex: 1,
    justifyContent: "center",
  },
  carTitle: {
    marginBottom: 4,
  },
  carYear: {
    marginBottom: 8,
  },
  confidenceContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 4,
  },
  timestamp: {
    fontSize: 12,
  },
  errorState: {
    padding: 24,
    alignItems: "center",
  },
  errorTitle: {
    marginBottom: 8,
    textAlign: "center",
  },
  errorDescription: {
    textAlign: "center",
    lineHeight: 20,
  },
  resultsContainer: {
    gap: 16,
    paddingBottom: 24,
  },
});
