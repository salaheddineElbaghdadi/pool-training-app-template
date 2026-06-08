import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" options={{ animation: "fade" }} />
        <Stack.Screen name="onboarding" options={{ animation: "slide_from_right" }} />
        <Stack.Screen name="assessment" options={{ animation: "slide_from_right" }} />
        <Stack.Screen name="dashboard" options={{ animation: "fade" }} />
        <Stack.Screen name="drills" options={{ animation: "slide_from_right" }} />
        <Stack.Screen name="drill/[id]" options={{ animation: "slide_from_right" }} />
      </Stack>
      <StatusBar style="auto" />
    </>
  );
}
