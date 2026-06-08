import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useActions, useSession } from '../../store/useAppStore';
import { Button, PoolTable, StatCard } from '../../components';
import { Drill } from '../../types';

export default function DrillExecutionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const actions = useActions();
  const currentSession = useSession();
  const [currentDrill, setCurrentDrill] = useState<Drill | null>(null);

  const [currentStep, setCurrentStep] = useState(0);
  const [madeCount, setMadeCount] = useState(0);
  const [missedCount, setMissedCount] = useState(0);
  const [streak, setStreak] = useState(0);

  const handleShotMade = () => {
    if (!currentSession) return;
    const newMade = madeCount + 1;
    const newStreak = streak + 1;
    setMadeCount(newMade);
    setStreak(newStreak);
    
    const totalShots = newMade + missedCount;
    const accuracy = (newMade / totalShots) * 100;
    
    actions.updateSession({
      madeShots: newMade,
      totalShots: currentSession.shots,
      accuracy,
      bestStreak: Math.max(currentSession.bestStreak, newStreak),
      streaks: [
        ...currentSession.streaks,
        { made: newMade, missed: missedCount }
      ]
    });
  };

  const handleShotMissed = () => {
    if (!currentSession) return;
    const newMissed = missedCount + 1;
    setMissedCount(newMissed);
    setStreak(0);
    
    const totalShots = madeCount + newMissed;
    const accuracy = (madeCount / totalShots) * 100;
    
    actions.updateSession({
      totalShots: currentSession.shots,
      accuracy,
      streaks: [
        ...currentSession.streaks,
        { made: madeCount, missed: newMissed }
      ]
    });
  };

  const handleNextStep = () => {
    if (currentDrill && currentStep < currentDrill.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleComplete = async () => {
    if (!currentSession || !currentDrill) return;
    
    const totalShots = madeCount + missedCount;
    const accuracy = (madeCount / totalShots) * 100;
    
    await actions.completeSession({
      ...currentSession,
      endTime: new Date().toISOString(),
      madeShots: madeCount,
      totalShots: currentDrill.shots,
      accuracy,
      bestStreak: Math.max(currentSession.bestStreak, streak),
    });
    
    router.push('/dashboard');
  };

  if (!currentDrill) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Drill not found</Text>
        <Button onPress={() => router.push('/drills')}>Back to Drills</Button>
      </SafeAreaView>
    );
  }

  const step = currentDrill.steps[currentStep];
  const progress = ((currentStep + 1) / currentDrill.steps.length) * 100;
  const shotsRemaining = currentDrill.shots - (madeCount + missedCount);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.title}>{currentDrill.title}</Text>
        <Text style={styles.subtitle}>Step {currentStep + 1} of {currentDrill.steps.length}</Text>
        
        <View style={styles.statsRow}>
          <StatCard
            title="Made"
            value={madeCount.toString()}
            color="#4CAF50"
          />
          <StatCard
            title="Missed"
            value={missedCount.toString()}
            color="#F44336"
          />
          <StatCard
            title="Streak"
            value={streak.toString()}
            color="#FFC107"
          />
        </View>

        <View style={styles.stepContainer}>
          <Text style={styles.stepTitle}>{step.description}</Text>
        </View>

        {step.visual && (
          <View style={styles.tableContainer}>
            <PoolTable />
          </View>
        )}

        <View style={styles.shotControls}>
          <TouchableOpacity
            style={[styles.shotButton, styles.madeButton]}
            onPress={handleShotMade}
            disabled={shotsRemaining <= 0}
          >
            <Text style={styles.buttonText}>✓ Made</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.shotButton, styles.missedButton]}
            onPress={handleShotMissed}
            disabled={shotsRemaining <= 0}
          >
            <Text style={styles.buttonText}>✗ Missed</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.shotsRemaining}>Shots remaining: {shotsRemaining}</Text>
        <Text style={styles.accuracy}>Accuracy: {currentSession?.accuracy.toFixed(1) || 0}%</Text>

        <View style={styles.navigationButtons}>
          {currentStep < currentDrill.steps.length - 1 ? (
            <Button
              onPress={handleNextStep}
              disabled={shotsRemaining > 0}
            >
              Next Step
            </Button>
          ) : (
            <Button
              onPress={handleComplete}
              disabled={shotsRemaining > 0}
            >
              Complete Drill
            </Button>
          )}

          <Button
            onPress={() => router.push('/drills')}
            variant="secondary"
          >
            Cancel
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  stepContainer: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  stepTitle: {
    fontSize: 18,
    color: '#333',
    lineHeight: 24,
  },
  tableContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  shotControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  shotButton: {
    flex: 1,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  madeButton: {
    backgroundColor: '#4CAF50',
  },
  missedButton: {
    backgroundColor: '#F44336',
  },
  buttonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
  },
  shotsRemaining: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
  },
  accuracy: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  navigationButtons: {
    gap: 12,
  },
  errorText: {
    fontSize: 18,
    color: '#F44336',
    textAlign: 'center',
    marginBottom: 20,
  },
});
