import {
  Cormorant_500Medium,
  Cormorant_600SemiBold,
  Cormorant_700Bold,
} from "@expo-google-fonts/cormorant";
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import {
  NotoSerifDevanagari_400Regular,
  NotoSerifDevanagari_600SemiBold,
  NotoSerifDevanagari_700Bold,
} from "@expo-google-fonts/noto-serif-devanagari";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import React, { useEffect } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { ErrorBoundary } from "@/components/ErrorBoundary";

SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#0B0A14" } }}>
      <Stack.Screen name="index" />
      <Stack.Screen
        name="experience/[id]"
        options={{ animation: "fade", animationDuration: 400 }}
      />
    </Stack>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Cormorant_500Medium,
    Cormorant_600SemiBold,
    Cormorant_700Bold,
    NotoSerifDevanagari_400Regular,
    NotoSerifDevanagari_600SemiBold,
    NotoSerifDevanagari_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) return null;

  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <GestureHandlerRootView style={{ flex: 1, backgroundColor: "#0B0A14" }}>
          <StatusBar style="light" />
          <RootLayoutNav />
        </GestureHandlerRootView>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}
