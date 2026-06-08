import { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useRouter } from "expo-router";
import { useProgress } from "../store/useAppStore";

export default function Index() {
  const router = useRouter();
  const userProgress = useProgress();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      const destination = userProgress ? "dashboard" : "onboarding";
      router.replace(destination);
    }
  }, [isLoading, userProgress, router]);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <View style={styles.logo}>
          <View style={styles.logoCircle} />
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Pool Training</Text>
        <Text style={styles.subtitle}>Master Your Game</Text>
        <Text style={styles.tagline}>Track progress, improve skills, dominate the table</Text>
      </View>

      <View style={styles.loadingContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: isLoading ? "100%" : "0%" }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a0a",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  logoContainer: {
    marginBottom: 60,
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#0a0a0a",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#1a1a1a",
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "linear-gradient(45deg, #00ff88, #00cc6a)",
  },
  content: {
    alignItems: "center",
    marginBottom: 80,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 10,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 24,
    fontWeight: "600",
    color: "#00ff88",
    marginBottom: 20,
  },
  tagline: {
    fontSize: 14,
    color: "#666666",
    textAlign: "center",
    lineHeight: 22,
  },
  loadingContainer: {
    width: "100%",
    maxWidth: 300,
  },
  progressBar: {
    height: 4,
    backgroundColor: "#1a1a1a",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#00ff88",
    borderRadius: 2,
  },
});
