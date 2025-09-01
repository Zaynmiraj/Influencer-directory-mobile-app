import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { spacing } from "@/constants/spacing";
import { Api, useAuth } from "@/context/AuthContext";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";

import { StatusBar } from "expo-status-bar";
const { width, height } = Dimensions.get("window");

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { auth, StoreToken, StoreUser, setUser } = useAuth();

  const [loading, setLoading] = useState<boolean>(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Toast.show({ type: "info", text1: "Please fill in all fields" });
      return;
    }

    if (!email.includes("@")) {
      Toast.show({ type: "info", text1: "Please enter a valid email" });
      return;
    }

    try {
      setLoading(true);
      const response = await Api.post("/auth/login", {
        email,
        password,
      });

      if (response?.status === 200) {
        await StoreToken(response.data.access_token);
        await StoreUser(response.data.user);
        if (response.data.user.role === "admin") {
          router.replace("/(admin)");
        } else router.replace("/(viewer)");
      } else if (response?.status === 400) {
        console.log(response?.data?.message);
        Toast.show({ type: "error", text1: response?.data?.message });
      }
    } catch (err: any) {
      Toast.show({
        type: "error",
        text1: err?.response?.data?.message || "Error logging in",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <SafeAreaView
        style={[styles.container, { backgroundColor: "#0167FF" }]}
        edges={["top"]}
      >
        <StatusBar style="light" />
        <View style={styles.header}>
          <View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => router.back()}
              >
                {/* <ChevronLeft size={30} color={"black"} /> */}
              </TouchableOpacity>
              <Text style={[styles.headerTitle]}></Text>
            </View>

            <View
              style={{
                alignItems: "center",
                alignSelf: "center",
                justifyContent: "center",
                width: "100%",
                height: "80%",
              }}
            >
              {/* <Image
                source={require("@/assets/images/logo.png")}
                style={{ width: 100, height: 100, marginBottom: spacing.lg }}
              /> */}
              <Text style={[styles.title]}>Welcome Back</Text>
              <Text style={[styles.subtitle]}>
                Sign in to your account to continue
              </Text>
            </View>
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.form}>
            <Input
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
              containerStyle={styles.inputContainer}
            />

            <Input
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry
              containerStyle={styles.inputContainer}
            />

            <Button
              title="Log In"
              onPress={handleLogin}
              loading={loading}
              style={styles.loginButton}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    height: height * 0.4,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: { fontFamily: "Inter-SemiBold", fontSize: 18 },
  placeholder: { width: 40 },
  content: {
    height: height * 0.6,
    paddingHorizontal: spacing.lg,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    backgroundColor: "#ffffff",
    paddingVertical: spacing.lg,
  },
  form: { paddingTop: spacing.xl },
  title: {
    fontFamily: "Inter-Bold",
    fontSize: 30,
    marginBottom: spacing.xs,
    color: "#fff",
  },
  subtitle: {
    fontFamily: "Inter-Regular",
    fontSize: 16,
    marginBottom: spacing.xl,
    lineHeight: 24,
    color: "#cdcdcd",
  },
  inputContainer: { marginBottom: spacing.md },
  forgotPassword: { alignSelf: "flex-end", marginBottom: spacing.lg },
  forgotPasswordText: { fontFamily: "Inter-Medium", fontSize: 14 },
  loginButton: { marginBottom: spacing.lg },
  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  signupText: { fontFamily: "Inter-Regular", fontSize: 14 },
  signupLink: { fontFamily: "Inter-SemiBold", fontSize: 14 },
});
