import { useAuth } from "@/components/AuthContext";
import { Button } from "@/components/Button";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Colors } from "@/constants/Colors";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TextInput,
  useColorScheme,
  View,
} from "react-native";
import { z } from "zod";

const LoginSchema = z.object({
  email: z.email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export default function Login() {
  const { signIn } = useAuth();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const theme = useColorScheme() ?? "light";

  const handleSignIn = async (data: any) => {
    const { email, password } = data;

    setIsLoading(true);
    setError("");

    try {
      await signIn(email, password);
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
              Welcome Back
            </ThemedText>
            <ThemedText size="medium" style={styles.subtitle}>
              Sign in to continue identifying cars
            </ThemedText>
          </View>

          {error ? (
            <ThemedText size="small" color="error" style={styles.errorText}>
              {error}
            </ThemedText>
          ) : null}

          <View style={styles.contentContainer}>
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
            </View>

            <Button
              size="xl"
              style={styles.button}
              onPress={handleSubmit(handleSignIn)}
              disabled={isLoading}
            >
              Sign In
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
  contentContainer: {
    paddingHorizontal: 24,
  },
  form: {
    marginBottom: 20,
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
  button: {
    width: "100%",
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 20,
  },
});
