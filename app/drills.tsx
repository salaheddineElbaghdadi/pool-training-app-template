import { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Image } from "react-native";
import { useRouter } from "expo-router";
import { useProgress, useActions } from "../store/useAppStore";
import { Drill, DrillCategory } from "../types";
import { StatusBar } from "expo-status-bar";

export type FilterCategory = DrillCategory | "all";

const drillCategories: DrillCategory[] = ["fundamentals", "aiming", "position", "pattern", "safety", "advanced"];

const sampleDrills: Drill[] = [
  {
    id: "1",
    title: "Perfect Cue Control",
    description: "Master your cue ball control with consistent positioning shots",
    category: "fundamentals",
    difficulty: "easy",
    skillLevel: 1,
    estimatedTime: 15,
    shots: 20,
    steps: [
      { step: 1, description: "Set up the cue ball on the head string" },
      { step: 2, description: "Place object ball at a 45-degree angle" },
      { step: 3, description: "Practice consistent bridge and stroke" },
    ],
  },
  {
    id: "2",
    title: "Corner Pocket Aim",
    description: "Improve your aim for corner pockets with precision training",
    category: "aiming",
    difficulty: "medium",
    skillLevel: 2,
    estimatedTime: 20,
    shots: 25,
    steps: [
      { step: 1, description: "Position cue ball for corner pocket entry" },
      { step: 2, description: "Practice rail cushion impact points" },
      { step: 3, description: "Track your accuracy percentage" },
    ],
  },
  {
    id: "3",
    title: "Position Play Training",
    description: "Develop advanced position play for next shot opportunities",
    category: "position",
    difficulty: "medium",
    skillLevel: 3,
    estimatedTime: 30,
    shots: 30,
    steps: [
      { step: 1, description: "Set up position play scenarios" },
      { step: 2, description: "Plan your trajectory and angle" },
      { step: 3, description: "Execute and analyze results" },
    ],
  },
  {
    id: "4",
    title: "Shot Pattern Mastery",
    description: "Learn complex shot patterns and sequences",
    category: "pattern",
    difficulty: "hard",
    skillLevel: 4,
    estimatedTime: 45,
    shots: 40,
    steps: [
      { step: 1, description: "Study the shot pattern diagram" },
      { step: 2, description: "Plan your entire sequence" },
      { step: 3, description: "Execute pattern with precision" },
    ],
  },
  {
    id: "5",
    title: "Safety Shot Practice",
    description: "Master safety shots to control the table",
    category: "safety",
    difficulty: "medium",
    skillLevel: 3,
    estimatedTime: 25,
    shots: 35,
    steps: [
      { step: 1, description: "Identify safety opportunities" },
      { step: 2, description: "Position cue ball for safe placement" },
      { step: 3, description: "Execute with control and precision" },
    ],
  },
  {
    id: "6",
    title: "Advanced Bank Shot Drills",
    description: "Advanced bank shots with multiple rails",
    category: "advanced",
    difficulty: "expert",
    skillLevel: 5,
    estimatedTime: 60,
    shots: 50,
    steps: [
      { step: 1, description: "Analyze bank angles and speed" },
      { step: 2, description: "Practice multiple rail combinations" },
      { step: 3, description: "Master speed control for banking" },
    ],
  },
];

export default function Drills() {
  const router = useRouter();
  const userProgress = useProgress();
  const actions = useActions();
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>("all");

  const filteredDrills = selectedCategory === "all"
    ? sampleDrills
    : sampleDrills.filter((drill: Drill) => drill.category === selectedCategory);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy": return "#00ff88";
      case "medium": return "#ffaa00";
      case "hard": return "#ff6600";
      case "expert": return "#ff0000";
      default: return "#999999";
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    return difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Drill Library</Text>
          <Text style={styles.headerSubtitle}>Choose your practice routine</Text>
        </View>

        <View style={styles.categoryFilter}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryContainer}>
            <TouchableOpacity
              style={[
                styles.categoryButton,
                selectedCategory === "all" && styles.categoryButtonSelected,
              ]}
              onPress={() => setSelectedCategory("all")}
            >
              <Text style={[
                styles.categoryButtonText,
                selectedCategory === "all" && styles.categoryButtonTextSelected,
              ]}>
                All
              </Text>
            </TouchableOpacity>
            {drillCategories.map(category => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryButton,
                  selectedCategory === category && styles.categoryButtonSelected,
                ]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text style={[
                  styles.categoryButtonText,
                  selectedCategory === category && styles.categoryButtonTextSelected,
                ]}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.drillsContainer}>
          {filteredDrills.map((drill) => (
            <TouchableOpacity
              key={drill.id}
              style={styles.drillCard}
              onPress={() => {
                actions.startSession(drill);
                router.push(`/drill/${drill.id}`);
              }}
            >
              <View style={styles.drillHeader}>
                <View style={[styles.difficultyBadge, { backgroundColor: `${getDifficultyColor(drill.difficulty)}20` }]}>
                  <Text style={[styles.difficultyText, { color: getDifficultyColor(drill.difficulty) }]}>
                    {getDifficultyLabel(drill.difficulty)}
                  </Text>
                </View>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryBadgeText}>
                    {drill.category.charAt(0).toUpperCase() + drill.category.slice(1)}
                  </Text>
                </View>
              </View>

              <Text style={styles.drillTitle}>{drill.title}</Text>
              <Text style={styles.drillDescription}>{drill.description}</Text>

              <View style={styles.drillStats}>
                <View style={styles.statItem}>
                  <Text style={styles.statIcon}>⏱️</Text>
                  <Text style={styles.statText}>{drill.estimatedTime} min</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statIcon}>🎯</Text>
                  <Text style={styles.statText}>{drill.shots} shots</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statIcon}>📊</Text>
                  <Text style={styles.statText}>Level {drill.skillLevel}</Text>
                </View>
              </View>

              <View style={styles.drillSteps}>
                {drill.steps.slice(0, 2).map((step, index) => (
                  <View key={index} style={styles.stepItem}>
                    <View style={styles.stepNumber}>
                      <Text style={styles.stepNumberText}>{step.step}</Text>
                    </View>
                    <Text style={styles.stepText}>{step.description}</Text>
                  </View>
                ))}
              </View>
            </TouchableOpacity>
          ))}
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
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 24,
    paddingTop: 40,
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
  categoryFilter: {
    marginBottom: 24,
  },
  categoryContainer: {
    paddingHorizontal: 16,
    gap: 12,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: "#1a1a1a",
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "transparent",
  },
  categoryButtonSelected: {
    borderColor: "#00ff88",
    backgroundColor: "rgba(0, 255, 136, 0.1)",
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#999999",
  },
  categoryButtonTextSelected: {
    color: "#00ff88",
  },
  drillsContainer: {
    paddingHorizontal: 16,
    paddingBottom: 40,
    gap: 16,
  },
  drillCard: {
    backgroundColor: "#1a1a1a",
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: "transparent",
  },
  drillHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  difficultyBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: "600",
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "rgba(0, 255, 136, 0.1)",
    borderRadius: 12,
  },
  categoryBadgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#00ff88",
  },
  drillTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 8,
  },
  drillDescription: {
    fontSize: 14,
    color: "#999999",
    marginBottom: 16,
    lineHeight: 20,
  },
  drillStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: "#2a2a2a",
  },
  statItem: {
    alignItems: "center",
  },
  statIcon: {
    fontSize: 16,
    marginBottom: 4,
  },
  statText: {
    fontSize: 12,
    color: "#666666",
    fontWeight: "600",
  },
  drillSteps: {
    gap: 12,
  },
  stepItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(0, 255, 136, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 0,
  },
  stepNumberText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#00ff88",
  },
  stepText: {
    fontSize: 14,
    color: "#999999",
    lineHeight: 20,
  },
});
