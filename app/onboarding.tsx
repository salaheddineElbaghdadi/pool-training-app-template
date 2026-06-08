import { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from "react-native";
import { useRouter } from "expo-router";
import { useActions } from "../store/useAppStore";

export default function Onboarding() {
  const router = useRouter();
  const { updateProgress } = useActions();
  const [step, setStep] = useState(1);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  const stepContent: Record<number, { title: string; description: string; icon: string }> = {
    1: {
      title: "Welcome to Pool Training",
      description: "Take control of your pool game with our comprehensive training system. Track your progress, master new techniques, and become a better player.",
      icon: "🎯",
    },
    2: {
      title: "Features You'll Love",
      description: "Interactive drills, skill assessments, detailed analytics, and progress tracking all in one app. Practice smarter, play better.",
      icon: "🚀",
    },
    3: {
      title: "Ready to Start?",
      description: "Let's get you set up with your personalized training plan. Your journey to becoming a pool master starts now.",
      icon: "💪",
    },
  };

  const currentStepContent = stepContent[step];

  const handleNext = () => {
    if (step === 3) {
      setHasCompletedOnboarding(true);
      updateProgress({ skillLevel: 1 });
      router.replace("dashboard");
    } else {
      setStep(step + 1);
    }
  };

  const handleSkip = () => {
    router.replace("dashboard");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>{stepContent[step].icon}</Text>
          </View>

          <Text style={styles.title}>{stepContent[step].title}</Text>
          <Text style={styles.description}>{stepContent[step].description}</Text>
        </View>

        <View style={styles.dotsContainer}>
          {[1, 2, 3].map((dot) => (
            <View
              key={dot}
              style={[
                styles.dot,
                {
                  backgroundColor: dot === step ? "#00ff88" : "#333333",
                },
              ]}
            />
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.button}
          onPress={hasCompletedOnboarding ? undefined : handleNext}
        >
          <Text style={styles.buttonText}>
            {hasCompletedOnboarding ? "Get Started" : "Continue"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a0a",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "space-between",
    padding: 24,
  },
  header: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 20,
  },
  skipButton: {
    padding: 8,
  },
  skipText: {
    color: "#666666",
    fontSize: 16,
  },
  content: {
    alignItems: "center",
    marginTop: 60,
    marginBottom: 60,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#1a1a1a",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
  },
  icon: {
    fontSize: 64,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#ffffff",
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 40,
  },
  description: {
    fontSize: 16,
    color: "#999999",
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 40,
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginBottom: 40,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  footer: {
    padding: 24,
    paddingBottom: 40,
  },
  button: {
    backgroundColor: "#00ff88",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0a0a0a",
  },
});
