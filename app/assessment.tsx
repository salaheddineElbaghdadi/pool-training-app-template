import { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from "react-native";
import { useRouter } from "expo-router";
import { useActions, useAssessment } from "../store/useAppStore";
import { SkillLevel } from "../types";

interface QuestionOption {
  label: string;
  points: number;
  selected?: boolean;
}

interface Question {
  id: string;
  question: string;
  options: QuestionOption[];
}

export default function Assessment() {
  const router = useRouter();
  const { setAssessmentResult, updateProgress } = useActions();
  const assessmentResult = useAssessment();
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const questions: Question[] = [
    {
      id: "1",
      question: "How comfortable are you with basic cue ball control?",
      options: [
        { label: "Very comfortable", points: 5 },
        { label: "Somewhat comfortable", points: 3 },
        { label: "Not very comfortable", points: 1 },
        { label: "Just starting", points: 0 },
      ],
    },
    {
      id: "2",
      question: "How often do you play pool?",
      options: [
        { label: "Daily", points: 5 },
        { label: "Multiple times a week", points: 4 },
        { label: "Once a week", points: 3 },
        { label: "Rarely", points: 1 },
        { label: "Never", points: 0 },
      ],
    },
    {
      id: "3",
      question: "How would you describe your overall game strategy?",
      options: [
        { label: "Very planned and strategic", points: 5 },
        { label: "Somewhat planned", points: 3 },
        { label: "Impulsive", points: 2 },
        { label: "Just hitting balls", points: 1 },
      ],
    },
    {
      id: "4",
      question: "How comfortable are you with various cue ball positions?",
      options: [
        { label: "Very comfortable", points: 5 },
        { label: "Moderately comfortable", points: 3 },
        { label: "Uncomfortable", points: 1 },
        { label: "Very uncomfortable", points: 0 },
      ],
    },
    {
      id: "5",
      question: "How often do you track your practice progress?",
      options: [
        { label: "Always", points: 5 },
        { label: "Sometimes", points: 3 },
        { label: "Rarely", points: 1 },
        { label: "Never", points: 0 },
      ],
    },
  ];

  const calculateSkillLevel = (totalScore: number): SkillLevel => {
    if (totalScore >= 20) return 6;
    if (totalScore >= 16) return 5;
    if (totalScore >= 12) return 4;
    if (totalScore >= 8) return 3;
    if (totalScore >= 4) return 2;
    return 1;
  };

  const getSkillDescription = (level: SkillLevel): string => {
    const descriptions = {
      1: "Beginner: You're just starting your pool journey. Focus on fundamentals and basic mechanics.",
      2: "Novice: You have some experience but still learning the basics. Practice consistently.",
      3: "Intermediate: You have a solid foundation. Start focusing on more advanced techniques.",
      4: "Advanced: You're skilled at the game. Work on finesse and consistency.",
      5: "Expert: You're very skilled. Focus on strategy and mental game.",
      6: "Master: You're an exceptional player. Constant practice and analysis are key.",
    };
    return descriptions[level];
  };

  const handleSubmit = () => {
    const totalScore = questions.reduce((sum, q) => {
      const selectedOption = q.options.find(opt => opt.selected);
      return sum + (selectedOption?.points || 0);
    }, 0) as number;

    const assignedLevel = calculateSkillLevel(totalScore);
    const result = {
      totalScore,
      assignedLevel,
      description: getSkillDescription(assignedLevel),
    };

    setAssessmentResult(result);
    updateProgress({ skillLevel: assignedLevel });

    setTimeout(() => {
      router.replace("dashboard");
    }, 1500);
  };

  const selectOption = (option: QuestionOption) => {
    const newQuestions = [...questions];
    newQuestions[currentQuestion].options = newQuestions[currentQuestion].options.map(opt => ({
      ...opt,
      selected: opt === option,
    }));
    setCurrentQuestion(prev => prev + 1);
  };

  if (assessmentResult) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>✨</Text>
          </View>

          <Text style={styles.title}>Assessment Complete!</Text>
          <Text style={styles.subtitle}>Based on your responses</Text>

          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>Your Skill Level</Text>
            <View style={styles.levelIndicator}>
              <Text style={styles.levelText}>Level {assessmentResult.assignedLevel}</Text>
            </View>
            <Text style={styles.description}>{assessmentResult.description}</Text>
          </View>

          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Go to Dashboard</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const currentQuestionData = questions[currentQuestion];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Skill Assessment</Text>
          <Text style={styles.headerSubtitle}>
            Question {currentQuestion + 1} of {questions.length}
          </Text>
        </View>

        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${((currentQuestion + 1) / questions.length) * 100}%` }]} />
        </View>

        <View style={styles.content}>
          <Text style={styles.question}>{currentQuestionData.question}</Text>

          <View style={styles.optionsContainer}>
            {currentQuestionData.options.map((option) => (
              <TouchableOpacity
                key={option.label}
                style={[
                  styles.option,
                  option.selected && styles.optionSelected,
                ]}
                onPress={() => selectOption(option)}
              >
                <Text style={[styles.optionText, option.selected && styles.optionTextSelected]}>
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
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
    padding: 24,
  },
  header: {
    marginTop: 40,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#666666",
  },
  progressBarContainer: {
    height: 4,
    backgroundColor: "#1a1a1a",
    borderRadius: 2,
    marginBottom: 40,
  },
  progressBar: {
    height: "100%",
    backgroundColor: "#00ff88",
    borderRadius: 2,
  },
  content: {
    flex: 1,
  },
  question: {
    fontSize: 20,
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: 32,
    lineHeight: 30,
  },
  optionsContainer: {
    gap: 12,
  },
  option: {
    padding: 20,
    backgroundColor: "#1a1a1a",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "transparent",
  },
  optionSelected: {
    borderColor: "#00ff88",
    backgroundColor: "rgba(0, 255, 136, 0.1)",
  },
  optionText: {
    fontSize: 16,
    color: "#999999",
  },
  optionTextSelected: {
    color: "#00ff88",
    fontWeight: "600",
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(0, 255, 136, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  icon: {
    fontSize: 64,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#666666",
    textAlign: "center",
    marginBottom: 32,
  },
  resultCard: {
    padding: 24,
    backgroundColor: "rgba(0, 255, 136, 0.1)",
    borderRadius: 16,
    marginBottom: 24,
    borderWidth: 2,
    borderColor: "rgba(0, 255, 136, 0.3)",
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#00ff88",
    textAlign: "center",
    marginBottom: 16,
  },
  levelIndicator: {
    padding: 16,
    backgroundColor: "rgba(0, 255, 136, 0.2)",
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 16,
  },
  levelText: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#00ff88",
  },
  description: {
    fontSize: 14,
    color: "#999999",
    textAlign: "center",
    lineHeight: 22,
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
