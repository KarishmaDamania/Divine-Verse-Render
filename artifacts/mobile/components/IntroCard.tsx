import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";

import { fullShlok } from "@/constants/shlokData";
import { useColors } from "@/hooks/useColors";

const { width, height } = Dimensions.get("window");

export function IntroCard() {
  const colors = useColors();

  return (
    <View style={[styles.container, { width, height, backgroundColor: colors.background }]}>
      <LinearGradient
        colors={["#1A1545", "#0B0A14", "#0B0A14"]}
        locations={[0, 0.6, 1]}
        style={StyleSheet.absoluteFill}
      />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={[styles.ornament, { backgroundColor: colors.saffron }]} />
          <Text style={[styles.kicker, { color: colors.saffron }]}>
            श्रीमद्भागवत महापुराण
          </Text>
          <Text style={[styles.subKicker, { color: colors.mutedForeground }]}>
            ŚRĪMAD BHĀGAVATA MAHĀPURĀṆA · 1.1.1
          </Text>
        </View>

        <View style={styles.shlokBlock}>
          {fullShlok.devanagari.map((line, idx) => (
            <Text
              key={`dn-${idx}`}
              style={[styles.devLine, { color: colors.foreground }]}
            >
              {line}
            </Text>
          ))}
        </View>

        <View style={[styles.thinDivider, { backgroundColor: colors.border }]} />

        <View style={styles.shlokBlock}>
          {fullShlok.transliteration.map((line, idx) => (
            <Text
              key={`tr-${idx}`}
              style={[styles.translitLine, { color: colors.saffron }]}
            >
              {line}
            </Text>
          ))}
        </View>

        <View style={[styles.thinDivider, { backgroundColor: colors.border }]} />

        <Text style={[styles.label, { color: colors.mutedForeground }]}>
          MEDITATION ON THE SUPREME TRUTH
        </Text>
        <Text style={[styles.meaning, { color: colors.text }]}>
          {fullShlok.englishMeaning}
        </Text>

        <View style={styles.swipeHint}>
          <View style={[styles.hintLine, { backgroundColor: colors.saffron }]} />
          <Text style={[styles.hintText, { color: colors.mutedForeground }]}>
            Swipe up to meditate on each verse
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  scroll: {
    paddingHorizontal: 28,
    paddingTop: 90,
    paddingBottom: 200,
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  ornament: {
    width: 40,
    height: 2,
    borderRadius: 2,
    marginBottom: 18,
  },
  kicker: {
    fontFamily: "NotoSerifDevanagari_700Bold",
    fontSize: 22,
    textAlign: "center",
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  subKicker: {
    fontFamily: "Inter_500Medium",
    fontSize: 10,
    letterSpacing: 2.5,
    textAlign: "center",
  },
  shlokBlock: {
    marginVertical: 8,
  },
  devLine: {
    fontFamily: "NotoSerifDevanagari_600SemiBold",
    fontSize: 19,
    lineHeight: 32,
    textAlign: "center",
    letterSpacing: 0.2,
  },
  translitLine: {
    fontFamily: "Cormorant_600SemiBold",
    fontSize: 16,
    lineHeight: 26,
    textAlign: "center",
    fontStyle: "italic",
    letterSpacing: 0.4,
    opacity: 0.95,
  },
  thinDivider: {
    height: 1,
    width: 60,
    alignSelf: "center",
    marginVertical: 24,
    opacity: 0.6,
  },
  label: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 10,
    letterSpacing: 2.5,
    textAlign: "center",
    marginBottom: 14,
  },
  meaning: {
    fontFamily: "Cormorant_500Medium",
    fontSize: 17,
    lineHeight: 27,
    fontStyle: "italic",
    textAlign: "center",
    opacity: 0.9,
  },
  swipeHint: {
    marginTop: 40,
    alignItems: "center",
  },
  hintLine: {
    width: 2,
    height: 28,
    borderRadius: 2,
    marginBottom: 10,
    opacity: 0.7,
  },
  hintText: {
    fontFamily: "Inter_500Medium",
    fontSize: 11,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
});
