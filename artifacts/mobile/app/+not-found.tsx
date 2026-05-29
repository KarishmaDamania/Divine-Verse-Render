import { LinearGradient } from "expo-linear-gradient";
import { Stack, router } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useColors } from "@/hooks/useColors";

export default function NotFound() {
  const colors = useColors();
  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <LinearGradient
        colors={["#221A55", "#0B0A14", "#0B0A14"]}
        locations={[0, 0.55, 1]}
        style={StyleSheet.absoluteFill}
      />
      <Text style={[styles.om, { color: colors.saffron }]}>ॐ</Text>
      <Text style={[styles.title, { color: colors.foreground }]}>
        This path leads nowhere
      </Text>
      <Text style={[styles.sub, { color: colors.mutedForeground }]}>
        The verse you seek could not be found.
      </Text>
      <Pressable
        onPress={() => router.replace("/")}
        style={[styles.btn, { borderColor: colors.saffron }]}
        hitSlop={10}
      >
        <Text style={[styles.btnText, { color: colors.saffron }]}>
          Return to the verses
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    gap: 14,
  },
  om: {
    fontFamily: "NotoSerifDevanagari_700Bold",
    fontSize: 52,
    marginBottom: 8,
  },
  title: {
    fontFamily: "Cormorant_700Bold",
    fontSize: 26,
    textAlign: "center",
  },
  sub: {
    fontFamily: "Cormorant_500Medium",
    fontSize: 16,
    fontStyle: "italic",
    textAlign: "center",
    opacity: 0.9,
    marginBottom: 16,
  },
  btn: {
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 999,
    borderWidth: 1,
  },
  btnText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    letterSpacing: 1.2,
  },
});
