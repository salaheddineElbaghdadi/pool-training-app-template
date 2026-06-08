import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { useProgress } from '../store/useAppStore';
import { Drill } from '../types';
import { Button, Card, StatCard, ProgressBar, PoolTable } from '../components';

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

export default function Dashboard() {
  const router = useRouter();
  const userProgress = useProgress();

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy": return "#00ff88";
      case "medium": return "#ffaa00";
      case "hard": return "#ff6600";
      case "expert": return "#ff0000";
      default: return "#999999";
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Dashboard</Text>
          <Text style={styles.headerSubtitle}>Welcome back, Player</Text>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statsGrid}>
            <StatCard
              title="Current Level"
              value={userProgress?.skillLevel || 1}
              icon="🎯"
              color={getDifficultyColor("easy")}
            />
            <StatCard
              title="Sessions"
              value={userProgress?.totalSessions || 0}
              icon="📊"
              color="#ffaa00"
            />
            <StatCard
              title="Accuracy"
              value={`${userProgress?.accuracy || 0}%`}
              icon="✅"
              color="#00ccff"
            />
            <StatCard
              title="Best Streak"
              value={userProgress?.bestStreak || 0}
              icon="🔥"
              color="#ff6600"
            />
          </View>
        </View>

        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Text style={styles.sectionTitle}>Overall Progress</Text>
            <Text style={styles.progressText}>Level {userProgress?.skillLevel || 1}/6</Text>
          </View>
          <Card style={styles.progressCard}>
            <View style={styles.progressStats}>
              <View style={styles.statRow}>
                <Text style={styles.statLabel}>Total Shots</Text>
                <Text style={styles.statValue}>{userProgress?.totalShots || 0}</Text>
              </View>
              <View style={styles.statRow}>
                <Text style={styles.statLabel}>Made Shots</Text>
                <Text style={styles.statValue}>{userProgress?.totalMadeShots || 0}</Text>
              </View>
              <View style={styles.progressIndicator}>
                <View style={[styles.progressLevel, { width: `${((userProgress?.skillLevel || 1) / 6) * 100}%`, backgroundColor: '#00ff88' }]} />
              </View>
              <Text style={styles.progressBarText}>Progress to next level</Text>
            </View>
          </Card>
        </View>

        <View style={styles.drillsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Continue Training</Text>
            <TouchableOpacity onPress={() => router.push('/drills')}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.drillsList}>
            {sampleDrills.slice(0, 2).map((drill) => (
              <Card key={drill.id} style={styles.drillCard}>
                <View style={styles.drillHeader}>
                  <View style={[styles.difficultyBadge, { backgroundColor: `${getDifficultyColor(drill.difficulty)}20` }]}>
                    <Text style={[styles.difficultyText, { color: getDifficultyColor(drill.difficulty) }]}>
                      {drill.difficulty.charAt(0).toUpperCase() + drill.difficulty.slice(1)}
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
                </View>
                <Button onPress={() => router.push(`/drill/${drill.id}`)} style={styles.startButton}>
                  Start Drill
                </Button>
              </Card>
            ))}
          </View>
        </View>

        <View style={styles.recentSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
          </View>
          <Card style={styles.recentCard}>
            <PoolTable />
          </Card>
        </View>

        <View style={styles.achievementsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Achievements</Text>
            <TouchableOpacity onPress={() => router.push('/drills')}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.achievementsList}>
            {[
              { title: "First Shot", icon: "🥉", unlocked: true },
              { title: "50 Made Shots", icon: "🥈", unlocked: true },
              { title: "Level 3 Reached", icon: "🥇", unlocked: true },
              { title: "Perfect Session", icon: "💎", unlocked: false },
            ].map((achievement, index) => (
              <Card key={index} style={styles.achievementCard}>
                <View style={styles.achievementContent}>
                  <Text style={styles.achievementIcon}>{achievement.unlocked ? achievement.icon : '🔒'}</Text>
                  <View style={styles.achievementInfo}>
                    <Text style={styles.achievementTitle}>{achievement.title}</Text>
                    <Text style={styles.achievementSubtitle}>
                      {achievement.unlocked ? 'Unlocked' : 'Locked'}
                    </Text>
                  </View>
                </View>
              </Card>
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
    padding: 20,
  },
  header: {
    marginTop: 40,
    marginBottom: 24,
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
  statsContainer: {
    marginBottom: 24,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  progressSection: {
    marginBottom: 24,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ffffff",
  },
  progressText: {
    fontSize: 14,
    color: "#00ff88",
    fontWeight: "600",
  },
  progressCard: {
    marginBottom: 0,
  },
  progressStats: {
    gap: 20,
  },
  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statLabel: {
    fontSize: 14,
    color: "#999999",
  },
  statValue: {
    fontSize: 16,
    color: "#ffffff",
    fontWeight: "600",
  },
  progressIndicator: {
    height: 8,
    backgroundColor: "#1a1a1a",
    borderRadius: 4,
    overflow: "hidden",
    marginTop: 8,
  },
  progressLevel: {
    height: "100%",
    borderRadius: 4,
  },
  progressBarText: {
    fontSize: 12,
    color: "#666666",
    marginTop: 8,
  },
  drillsSection: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  viewAllText: {
    fontSize: 14,
    color: "#00ff88",
    fontWeight: "600",
  },
  drillsList: {
    gap: 16,
  },
  drillCard: {
    padding: 0,
  },
  drillHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    paddingHorizontal: 20,
    paddingTop: 20,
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
    fontSize: 18,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 8,
    paddingHorizontal: 20,
  },
  drillDescription: {
    fontSize: 14,
    color: "#999999",
    marginBottom: 16,
    paddingHorizontal: 20,
    lineHeight: 20,
  },
  drillStats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: "#2a2a2a",
    paddingHorizontal: 20,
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
  startButton: {
    marginBottom: 16,
  },
  recentSection: {
    marginBottom: 24,
  },
  recentCard: {
    padding: 0,
    marginBottom: 16,
  },
  achievementsSection: {
    marginBottom: 40,
  },
  achievementsList: {
    gap: 12,
  },
  achievementCard: {
    padding: 16,
  },
  achievementContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  achievementIcon: {
    fontSize: 32,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: 4,
  },
  achievementSubtitle: {
    fontSize: 12,
    color: "#666666",
  },
});
