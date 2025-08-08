import { useAuth } from "@/components/AuthContext";
import { Button } from "@/components/Button";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Colors } from "@/constants/Colors";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  useColorScheme,
  View,
} from "react-native";
import { z } from "zod";

const SignupSchema = z
  .object({
    email: z.email(),
    password: z.string().min(6, "Password must be at least 6 characters long"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function Signup() {
  const { createUser } = useAuth();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(SignupSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const theme = useColorScheme() ?? "light";

  const handleSignUp = async (data: any) => {
    const { email, password } = data;

    setIsLoading(true);
    setError("");

    try {
      await createUser(email, password);
      Alert.alert("Success", "Account created successfully!");
    } catch (error: any) {
      
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ThemedView style={styles.container} safe>
          <View style={styles.content}>
            <ThemedText size="large" weight="bold" style={styles.title}>
              Create Account
            </ThemedText>
            <ThemedText size="medium" style={styles.subtitle}>
              Join us to start identifying cars
            </ThemedText>
          </View>
          {error ? (
            <ThemedText size="small" color="error" style={styles.errorText}>
              {error}
            </ThemedText>
          ) : null}

          <View style={styles.form}>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <View>
                  <TextInput
                    style={[
                      styles.input,
                      {
                        backgroundColor: Colors[theme].surface,
                        color: Colors[theme].text,
                        borderColor: errors.email
                          ? Colors[theme].error
                          : Colors[theme].border,
                      },
                    ]}
                    placeholder="Email"
                    placeholderTextColor={Colors[theme].textSecondary}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  {errors.email && (
                    <ThemedText size="small" color="error" style={styles.fieldError}>
                      {errors.email.message}
                    </ThemedText>
                  )}
                </View>
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <View>
                  <TextInput
                    style={[
                      styles.input,
                      {
                        backgroundColor: Colors[theme].surface,
                        color: Colors[theme].text,
                        borderColor: errors.password
                          ? Colors[theme].error
                          : Colors[theme].border,
                      },
                    ]}
                    placeholder="Password"
                    placeholderTextColor={Colors[theme].textSecondary}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    secureTextEntry
                    autoCapitalize="none"
                  />
                  {errors.password && (
                    <ThemedText size="small" color="error" style={styles.fieldError}>
                      {errors.password.message}
                    </ThemedText>
                  )}
                </View>
              )}
            />

            <Controller
              control={control}
              name="confirmPassword"
              render={({ field: { onChange, onBlur, value } }) => (
                <View>
                  <TextInput
                    style={[
                      styles.input,
                      {
                        backgroundColor: Colors[theme].surface,
                        color: Colors[theme].text,
                        borderColor: errors.confirmPassword
                          ? Colors[theme].error
                          : Colors[theme].border,
                      },
                    ]}
                    placeholder="Confirm Password"
                    placeholderTextColor={Colors[theme].textSecondary}
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    secureTextEntry
                    autoCapitalize="none"
                  />
                  {errors.confirmPassword && (
                    <ThemedText size="small" color="error" style={styles.fieldError}>
                      {errors.confirmPassword.message}
                    </ThemedText>
                  )}
                </View>
              )}
            />
          </View>

          <View style={styles.actions}>
            <Button
              size="xl"
              style={styles.button}
              onPress={handleSubmit(handleSignUp)}
              disabled={isLoading}
            >
              {isLoading ? (
                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center" }}>
                  <ActivityIndicator color={Colors[theme].primary} size="small" style={{ marginRight: 8 }} />
                  <ThemedText style={{ color: Colors[theme].primary, fontWeight: "bold" }}>
                    Create Account
                  </ThemedText>
                </View>
              ) : (
                "Create Account"
              )}
            </Button>
          </View>
        </ThemedView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 60,
  },
  title: {
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
  },
  form: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    gap: 16,
  },
  input: {
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
  },
  errorText: {
    textAlign: "center",
    marginBottom: 10,
  },
  fieldError: {
    marginTop: 4,
    textAlign: "left",
    color: "red",
  },
  actions: {
    paddingHorizontal: 24,
    paddingBottom: 40,
    gap: 16,
  },
  button: {
    width: "100%",
    borderRadius: 12,
  },
});
