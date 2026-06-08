const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

const NOTION_KEY = fs.readFileSync(process.env.HOME + '/.config/notion/api_key', 'utf8').trim();
const DATABASE_ID = '46ea11d5-6d17-48fe-86bf-3e1991857b5a';

const tasks = [
  // Phase 1: Data Layer & Mock Data
  { name: "Create 15 sample drills across all 6 categories", phase: "Phase 1: Data Layer", complexity: "Medium", priority: "High" },
  { name: "Include variations of difficulty (easy, medium, hard, expert)", phase: "Phase 1: Data Layer", complexity: "Medium", priority: "Medium" },
  { name: "Define proper skill level progression (1-6)", phase: "Phase 1: Data Layer", complexity: "Medium", priority: "High" },
  { name: "Create step-by-step instructions for each drill", phase: "Phase 1: Data Layer", complexity: "Medium", priority: "High" },
  { name: "Add estimated time and shot count to drills", phase: "Phase 1: Data Layer", complexity: "Low", priority: "Medium" },
  { name: "Design 5 core assessment questions covering fundamentals", phase: "Phase 1: Data Layer", complexity: "Low", priority: "High" },
  { name: "Define scoring system (points per answer)", phase: "Phase 1: Data Layer", complexity: "Low", priority: "High" },
  { name: "Map question responses to skill level (1-6)", phase: "Phase 1: Data Layer", complexity: "Low", priority: "High" },
  { name: "Create feedback messages for each skill level", phase: "Phase 1: Data Layer", complexity: "Low", priority: "Medium" },
  { name: "Create utilities for data persistence using AsyncStorage", phase: "Phase 1: Data Layer", complexity: "Low", priority: "High" },
  { name: "Implement JSON serialization/deserialization", phase: "Phase 1: Data Layer", complexity: "Low", priority: "Medium" },
  { name: "Create load/save functions for drills, sessions, progress", phase: "Phase 1: Data Layer", complexity: "Low", priority: "High" },
  { name: "Implement data backup and restore", phase: "Phase 1: Data Layer", complexity: "Low", priority: "Low" },
  { name: "Define achievement criteria (e.g., 10 perfect sessions, accuracy >80%)", phase: "Phase 1: Data Layer", complexity: "Low", priority: "Medium" },
  { name: "Create achievement names and descriptions", phase: "Phase 1: Data Layer", complexity: "Low", priority: "Medium" },
  { name: "Map achievements to skill level unlocks", phase: "Phase 1: Data Layer", complexity: "Low", priority: "Medium" },

  // Phase 2: State Management
  { name: "Define user state: skill level, progress, unlocked drills", phase: "Phase 2: State Management", complexity: "Medium", priority: "High" },
  { name: "Create user store with persistence middleware", phase: "Phase 2: State Management", complexity: "Medium", priority: "High" },
  { name: "Implement state mutations for progress tracking", phase: "Phase 2: State Management", complexity: "Medium", priority: "High" },
  { name: "Add calculated properties (accuracy, streaks)", phase: "Phase 2: State Management", complexity: "Medium", priority: "Medium" },
  { name: "Define session state: current drill, shot status, timer", phase: "Phase 2: State Management", complexity: "Medium", priority: "High" },
  { name: "Implement step-by-step drill execution tracking", phase: "Phase 2: State Management", complexity: "Medium", priority: "High" },
  { name: "Add real-time made/missed tracking", phase: "Phase 2: State Management", complexity: "Medium", priority: "High" },
  { name: "Create session results calculation logic", phase: "Phase 2: State Management", complexity: "Medium", priority: "High" },
  { name: "Define drill selection and filtering state", phase: "Phase 2: State Management", complexity: "Low", priority: "Medium" },
  { name: "Implement category filtering logic", phase: "Phase 2: State Management", complexity: "Low", priority: "Medium" },
  { name: "Add search functionality", phase: "Phase 2: State Management", complexity: "Low", priority: "Medium" },
  { name: "Create drill detail view state", phase: "Phase 2: State Management", complexity: "Low", priority: "Low" },
  { name: "Define dashboard metrics state", phase: "Phase 2: State Management", complexity: "Medium", priority: "High" },
  { name: "Implement progress calculation", phase: "Phase 2: State Management", complexity: "Medium", priority: "High" },
  { name: "Create achievement tracking", phase: "Phase 2: State Management", complexity: "Medium", priority: "Medium" },
  { name: "Add statistics aggregation", phase: "Phase 2: State Management", complexity: "Medium", priority: "Medium" },

  // Phase 3: UI Components
  { name: "Create Button component with variants", phase: "Phase 3: UI Components", complexity: "Low", priority: "High" },
  { name: "Create Card component for drill display", phase: "Phase 3: UI Components", complexity: "Low", priority: "High" },
  { name: "Create Progress bar component", phase: "Phase 3: UI Components", complexity: "Low", priority: "Medium" },
  { name: "Create Avatar component for user profile", phase: "Phase 3: UI Components", complexity: "Low", priority: "Low" },
  { name: "Create Badge component for skill levels", phase: "Phase 3: UI Components", complexity: "Low", priority: "Medium" },
  { name: "Create Loading/Spinner components", phase: "Phase 3: UI Components", complexity: "Low", priority: "Medium" },
  { name: "Create Question card component for assessment", phase: "Phase 3: UI Components", complexity: "Low", priority: "High" },
  { name: "Create Answer button component with selection state", phase: "Phase 3: UI Components", complexity: "Low", priority: "High" },
  { name: "Create Progress indicator for multi-step form", phase: "Phase 3: UI Components", complexity: "Low", priority: "Medium" },
  { name: "Create Result display component", phase: "Phase 3: UI Components", complexity: "Low", priority: "Medium" },
  { name: "Create Skill level selection component", phase: "Phase 3: UI Components", complexity: "Low", priority: "Low" },
  { name: "Create Drill list item component", phase: "Phase 3: UI Components", complexity: "Medium", priority: "High" },
  { name: "Create Filter bar component (category buttons)", phase: "Phase 3: UI Components", complexity: "Medium", priority: "High" },
  { name: "Create Search input component", phase: "Phase 3: UI Components", complexity: "Medium", priority: "Medium" },
  { name: "Create Drill detail view component", phase: "Phase 3: UI Components", complexity: "Medium", priority: "High" },
  { name: "Create Drill preview card component", phase: "Phase 3: UI Components", complexity: "Medium", priority: "Medium" },
  { name: "Create Difficulty badge component", phase: "Phase 3: UI Components", complexity: "Medium", priority: "Low" },
  { name: "Create Step indicator component", phase: "Phase 3: UI Components", complexity: "Medium", priority: "High" },
  { name: "Create Shot counter component", phase: "Phase 3: UI Components", complexity: "Medium", priority: "High" },
  { name: "Create Made/missed toggle component", phase: "Phase 3: UI Components", complexity: "Medium", priority: "High" },
  { name: "Create Timer component", phase: "Phase 3: UI Components", complexity: "Medium", priority: "Medium" },
  { name: "Create Diagram viewer component", phase: "Phase 3: UI Components", complexity: "Medium", priority: "Medium" },
  { name: "Create Instruction card component", phase: "Phase 3: UI Components", complexity: "Medium", priority: "High" },
  { name: "Create Session summary component", phase: "Phase 3: UI Components", complexity: "Medium", priority: "High" },
  { name: "Create Stat card component (accuracy, sessions, streak)", phase: "Phase 3: UI Components", complexity: "Medium", priority: "High" },
  { name: "Create Progress chart component", phase: "Phase 3: UI Components", complexity: "Medium", priority: "High" },
  { name: "Create Streak visualizer component", phase: "Phase 3: UI Components", complexity: "Medium", priority: "Medium" },
  { name: "Create Achievement list component", phase: "Phase 3: UI Components", complexity: "Medium", priority: "Medium" },
  { name: "Create Level progress indicator", phase: "Phase 3: UI Components", complexity: "Medium", priority: "Medium" },
  { name: "Create Recent sessions list component", phase: "Phase 3: UI Components", complexity: "Medium", priority: "Low" },

  // Phase 4: Screens
  { name: "Create onboarding page structure", phase: "Phase 4: Screens", complexity: "Low", priority: "High" },
  { name: "Implement question navigation", phase: "Phase 4: Screens", complexity: "Low", priority: "High" },
  { name: "Add progress tracking", phase: "Phase 4: Screens", complexity: "Low", priority: "Medium" },
  { name: "Handle assessment completion", phase: "Phase 4: Screens", complexity: "Low", priority: "High" },
  { name: "Save user data to store", phase: "Phase 4: Screens", complexity: "Low", priority: "High" },
  { name: "Navigate to next screen", phase: "Phase 4: Screens", complexity: "Low", priority: "Medium" },
  { name: "Create bottom navigation tab layout", phase: "Phase 4: Screens", complexity: "Low", priority: "High" },
  { name: "Implement tab switching logic", phase: "Phase 4: Screens", complexity: "Low", priority: "High" },
  { name: "Add quick stats summary", phase: "Phase 4: Screens", complexity: "Low", priority: "Medium" },
  { name: "Show next recommended drill", phase: "Phase 4: Screens", complexity: "Low", priority: "Medium" },
  { name: "Handle onboarding redirect", phase: "Phase 4: Screens", complexity: "Low", priority: "High" },
  { name: "Implement drill list display", phase: "Phase 4: Screens", complexity: "Medium", priority: "High" },
  { name: "Add category filtering", phase: "Phase 4: Screens", complexity: "Medium", priority: "High" },
  { name: "Implement search functionality", phase: "Phase 4: Screens", complexity: "Medium", priority: "High" },
  { name: "Create drill detail navigation", phase: "Phase 4: Screens", complexity: "Medium", priority: "High" },
  { name: "Add drill execution button", phase: "Phase 4: Screens", complexity: "Medium", priority: "High" },
  { name: "Show difficulty indicators", phase: "Phase 4: Screens", complexity: "Medium", priority: "Medium" },
  { name: "Implement step-by-step drill navigation", phase: "Phase 4: Screens", complexity: "Medium", priority: "High" },
  { name: "Add shot tracking interface", phase: "Phase 4: Screens", complexity: "Medium", priority: "High" },
  { name: "Track made/missed shots", phase: "Phase 4: Screens", complexity: "Medium", priority: "High" },
  { name: "Manage drill state (start, pause, finish)", phase: "Phase 4: Screens", complexity: "Medium", priority: "High" },
  { name: "Calculate session results", phase: "Phase 4: Screens", complexity: "Medium", priority: "High" },
  { name: "Save session to history", phase: "Phase 4: Screens", complexity: "Medium", priority: "High" },
  { name: "Display overall statistics", phase: "Phase 4: Screens", complexity: "Medium", priority: "High" },
  { name: "Show accuracy charts", phase: "Phase 4: Screens", complexity: "Medium", priority: "High" },
  { name: "Display session history", phase: "Phase 4: Screens", complexity: "Medium", priority: "Medium" },
  { name: "Show achievements", phase: "Phase 4: Screens", complexity: "Medium", priority: "Medium" },
  { name: "Display skill level progression", phase: "Phase 4: Screens", complexity: "Medium", priority: "High" },
  { name: "Highlight recent activity", phase: "Phase 4: Screens", complexity: "Medium", priority: "Low" },

  // Phase 5: Integration
  { name: "Calculate total score from answers", phase: "Phase 5: Integration", complexity: "Low", priority: "High" },
  { name: "Map score to skill level (1-6)", phase: "Phase 5: Integration", complexity: "Low", priority: "High" },
  { name: "Generate personalized feedback", phase: "Phase 5: Integration", complexity: "Low", priority: "Medium" },
  { name: "Handle edge cases (low scores, high scores)", phase: "Phase 5: Integration", complexity: "Low", priority: "Medium" },
  { name: "Show recommended starting drills", phase: "Phase 5: Integration", complexity: "Low", priority: "Medium" },
  { name: "Define skill level unlock criteria", phase: "Phase 5: Integration", complexity: "Medium", priority: "High" },
  { name: "Calculate new skill level based on performance", phase: "Phase 5: Integration", complexity: "Medium", priority: "High" },
  { name: "Update unlocked drills based on level", phase: "Phase 5: Integration", complexity: "Medium", priority: "High" },
  { name: "Track progress toward level up", phase: "Phase 5: Integration", complexity: "Medium", priority: "Medium" },
  { name: "Show level up notifications", phase: "Phase 5: Integration", complexity: "Medium", priority: "Medium" },
  { name: "Track achievement criteria (accuracy, streaks, sessions)", phase: "Phase 5: Integration", complexity: "Medium", priority: "High" },
  { name: "Check and unlock achievements after sessions", phase: "Phase 5: Integration", complexity: "Medium", priority: "High" },
  { name: "Display achievement notifications", phase: "Phase 5: Integration", complexity: "Medium", priority: "Medium" },
  { name: "Store unlocked achievements", phase: "Phase 5: Integration", complexity: "Medium", priority: "Medium" },
  { name: "Show achievements on dashboard", phase: "Phase 5: Integration", complexity: "Medium", priority: "Medium" },
  { name: "Store completed sessions", phase: "Phase 5: Integration", complexity: "Medium", priority: "High" },
  { name: "Calculate historical accuracy", phase: "Phase 5: Integration", complexity: "Medium", priority: "Medium" },
  { name: "Identify patterns and trends", phase: "Phase 5: Integration", complexity: "Medium", priority: "Low" },
  { name: "Display session statistics", phase: "Phase 5: Integration", complexity: "Medium", priority: "Medium" },
  { name: "Allow session filtering by date/category", phase: "Phase 5: Integration", complexity: "Medium", priority: "Low" },
  { name: "Create data initialization routine", phase: "Phase 5: Integration", complexity: "Low", priority: "High" },
  { name: "Handle missing user data", phase: "Phase 5: Integration", complexity: "Low", priority: "High" },
  { name: "Provide reset functionality", phase: "Phase 5: Integration", complexity: "Low", priority: "Low" },
  { name: "Implement data export (debug)", phase: "Phase 5: Integration", complexity: "Low", priority: "Low" },
  { name: "Create data validation", phase: "Phase 5: Integration", complexity: "Low", priority: "Medium" },

  // Phase 6: Testing
  { name: "Test drill library functionality", phase: "Phase 6: Testing", complexity: "Medium", priority: "High" },
  { name: "Test skill assessment logic", phase: "Phase 6: Testing", complexity: "Medium", priority: "High" },
  { name: "Test session tracking", phase: "Phase 6: Testing", complexity: "Medium", priority: "High" },
  { name: "Test progress calculations", phase: "Phase 6: Testing", complexity: "Medium", priority: "High" },
  { name: "Test data persistence", phase: "Phase 6: Testing", complexity: "Medium", priority: "High" },
  { name: "Add animations and transitions", phase: "Phase 6: Testing", complexity: "Medium", priority: "Medium" },
  { name: "Improve spacing and layout", phase: "Phase 6: Testing", complexity: "Medium", priority: "Medium" },
  { name: "Add loading states", phase: "Phase 6: Testing", complexity: "Medium", priority: "Medium" },
  { name: "Implement error handling", phase: "Phase 6: Testing", complexity: "Medium", priority: "High" },
  { name: "Add empty states", phase: "Phase 6: Testing", complexity: "Medium", priority: "Medium" },
  { name: "Test on multiple screen sizes", phase: "Phase 6: Testing", complexity: "Medium", priority: "Medium" },
  { name: "Optimize list rendering (virtualization)", phase: "Phase 6: Testing", complexity: "Medium", priority: "Medium" },
  { name: "Reduce bundle size", phase: "Phase 6: Testing", complexity: "Medium", priority: "Low" },
  { name: "Optimize state updates", phase: "Phase 6: Testing", complexity: "Medium", priority: "Medium" },
  { name: "Implement lazy loading", phase: "Phase 6: Testing", complexity: "Medium", priority: "Low" },
  { name: "Test memory usage", phase: "Phase 6: Testing", complexity: "Medium", priority: "Low" },
  { name: "Add code comments", phase: "Phase 6: Testing", complexity: "Low", priority: "Medium" },
  { name: "Create README with setup instructions", phase: "Phase 6: Testing", complexity: "Low", priority: "Medium" },
  { name: "Document API usage", phase: "Phase 6: Testing", complexity: "Low", priority: "Medium" },
  { name: "Add contribution guidelines", phase: "Phase 6: Testing", complexity: "Low", priority: "Low" },
  { name: "Document data structures", phase: "Phase 6: Testing", complexity: "Low", priority: "Medium" },

  // Phase 7: Deployment
  { name: "Configure Expo app.json", phase: "Phase 7: Deployment", complexity: "Low", priority: "High" },
  { name: "Add app icons and splash screens", phase: "Phase 7: Deployment", complexity: "Low", priority: "Medium" },
  { name: "Configure navigation structure", phase: "Phase 7: Deployment", complexity: "Low", priority: "High" },
  { name: "Set up environment variables", phase: "Phase 7: Deployment", complexity: "Low", priority: "Medium" },
  { name: "Test production build", phase: "Phase 7: Deployment", complexity: "Low", priority: "High" },
  { name: "Test all user flows end-to-end", phase: "Phase 7: Deployment", complexity: "Low", priority: "High" },
  { name: "Test on physical devices", phase: "Phase 7: Deployment", complexity: "Low", priority: "High" },
  { name: "Verify data persistence", phase: "Phase 7: Deployment", complexity: "Low", priority: "High" },
  { name: "Test offline scenarios", phase: "Phase 7: Deployment", complexity: "Low", priority: "Medium" },
  { name: "Check performance metrics", phase: "Phase 7: Deployment", complexity: "Low", priority: "Medium" }
];

async function createTask(task, index) {
  try {
    const requestBody = JSON.stringify({
      parent: { database_id: DATABASE_ID },
      properties: {
        Name: { title: [{ text: { content: task.name } }] },
        Status: { select: { name: "Todo" } },
        Phase: { select: { name: task.phase } },
        Complexity: { select: { name: task.complexity } },
        Priority: { select: { name: task.priority } }
      }
    });

    const tempFile = `/tmp/notion_task_${index}.json`;
    fs.writeFileSync(tempFile, requestBody);

    const response = execSync(
      `curl -s -X POST "https://api.notion.com/v1/pages" \
        -H "Authorization: Bearer ${NOTION_KEY}" \
        -H "Notion-Version: 2025-09-03" \
        -H "Content-Type: application/json" \
        -d @${tempFile}`,
      { encoding: 'utf8' }
    );

    fs.unlinkSync(tempFile);

    const result = JSON.parse(response);
    if (result.id) {
      console.log(`✅ ${index + 1}/${tasks.length}: ${task.name.substring(0, 50)}...`);
      return true;
    } else {
      console.log(`❌ ${index + 1}/${tasks.length}: Failed - ${task.name.substring(0, 30)}`);
      console.log(JSON.stringify(result, null, 2));
      return false;
    }
  } catch (error) {
    console.log(`❌ ${index + 1}/${tasks.length}: Error - ${task.name.substring(0, 30)}`);
    console.log(error.message);
    return false;
  }
}

async function main() {
  console.log(`\n📋 Adding ${tasks.length} tasks to Kanban board...\n`);

  let successCount = 0;
  for (let i = 0; i < tasks.length; i++) {
    const success = await createTask(tasks[i], i);
    if (success) successCount++;
    await new Promise(resolve => setTimeout(resolve, 400)); // Rate limiting
  }

  console.log(`\n✅ Done! Created ${successCount}/${tasks.length} tasks successfully.\n`);
}

main();
