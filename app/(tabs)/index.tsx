import { Button } from "@/components/Button";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Colors } from "@/constants/Colors";
import { MaterialIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { StyleSheet, useColorScheme, View } from "react-native";

export default function Home() {
  const theme = useColorScheme() ?? "light";

  const handleCameraOpen = () => {
    router.push("/camera");
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled) {
      router.push({
        pathname: "/analyzing",
        params: { imageUri: result.assets[0].uri }
      });
    }
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText size="large" weight="bold" style={styles.title}>
          Car Identifier
        </ThemedText>
        <ThemedText size="small" color="muted">
          Identify any car with AI
        </ThemedText>
      </View>

      <View style={styles.content}>
        <ThemedView variant="card" style={styles.card}>
          <ThemedText weight="bold" style={styles.cardTitle}>
            Ready to identify?
          </ThemedText>
          <ThemedText size="small" style={styles.cardDescription}>
            Take a photo of any car and get instant identification
          </ThemedText>
        </ThemedView>
      </View>

      <View style={styles.actions}>
        <View
          style={[
            styles.buttonContainer,
            { backgroundColor: Colors[theme].primaryButtonBg },
          ]}
        >
          <MaterialIcons
            name="camera-alt"
            size={24}
            color={Colors[theme].primaryButtonText}
          />
          <Button
            variant="primary"
            size="lg"
            onPress={handleCameraOpen}
            style={{ backgroundColor: "transparent" }}
          >
            Take Photo
          </Button>
        </View>

        <View
          style={[
            styles.buttonContainer,
            { backgroundColor: Colors[theme].secondaryButtonBg },
          ]}
        >
          <MaterialIcons
            name="photo-library"
            size={24}
            color={Colors[theme].secondaryButtonText}
          />
          <Button
            variant="secondary"
            size="lg"
            onPress={pickImage}
            style={{ backgroundColor: "transparent" }}
          >
            Choose from Gallery
          </Button>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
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
  content: {
    flex: 1,
    justifyContent: "center",
  },
  card: {
    padding: 24,
    alignItems: "center",
  },
  cardTitle: {
    marginBottom: 8,
    textAlign: "center",
  },
  cardDescription: {
    textAlign: "center",
    lineHeight: 20,
  },
  selectedImage: {
    width: 200,
    height: 150,
    marginTop: 16,
    borderRadius: 8,
  },
  actions: {
    gap: 12,
  },
  buttonContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    borderRadius: 12,
    padding: 12,
  },
});
