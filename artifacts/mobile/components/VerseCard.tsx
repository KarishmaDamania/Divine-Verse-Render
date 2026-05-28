import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";

import type { VerseSegment } from "@/constants/shlokData";
import { useColors } from "@/hooks/useColors";

interface Props {
  verse: VerseSegment;
  index: number;
  total: number;
}

const { width, height } = Dimensions.get("window");

export function VerseCard({ verse, index, total }: Props) {
  const colors = useColors();

  return (
    <View style={[styles.container, { width, height }]}>
      <Image
        source={verse.image}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        transition={400}
      />
      <LinearGradient
        colors={[
          "rgba(11,10,20,0.25)",
          "rgba(11,10,20,0.55)",
          "rgba(11,10,20,0.95)",
        ]}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.topBar}>
        <View style={[styles.indexPill, { borderColor: verse.accent }]}>
          <Text style={[styles.indexPillText, { color: verse.accent }]}>
            {String(index + 1).padStart(2, "0")} · {String(total).padStart(2, "0")}
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={[styles.accentLine, { backgroundColor: verse.accent }]} />

        <Text
          style={[styles.sanskrit, { color: colors.foreground }]}
          adjustsFontSizeToFit
          numberOfLines={3}
        >
          {verse.sanskrit}
        </Text>

        <Text
          style={[styles.translit, { color: verse.accent }]}
          numberOfLines={3}
        >
          {verse.transliteration}
        </Text>

        <View style={styles.divider} />

        <View style={styles.meaningBlock}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            अर्थ
          </Text>
          <Text style={[styles.meaningHi, { color: colors.foreground }]}>
            {verse.meaningHi}
          </Text>
        </View>

        <View style={styles.meaningBlock}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            MEANING
          </Text>
          <Text style={[styles.meaningEn, { color: colors.text }]}>
            {verse.meaningEn}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  topBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 28,
    paddingTop: 12,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  indexPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    backgroundColor: "rgba(11,10,20,0.45)",
  },
  indexPillText: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 11,
    letterSpacing: 2,
  },
  content: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 28,
    paddingBottom: 180,
  },
  accentLine: {
    width: 36,
    height: 2,
    borderRadius: 2,
    marginBottom: 18,
  },
  sanskrit: {
    fontFamily: "NotoSerifDevanagari_700Bold",
    fontSize: 32,
    lineHeight: 44,
    letterSpacing: 0.2,
    marginBottom: 12,
  },
  translit: {
    fontFamily: "Cormorant_600SemiBold",
    fontSize: 20,
    fontStyle: "italic",
    letterSpacing: 0.3,
    lineHeight: 28,
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(244,233,212,0.12)",
    marginVertical: 22,
  },
  meaningBlock: {
    marginBottom: 16,
  },
  label: {
    fontFamily: "Inter_600SemiBold",
    fontSize: 10,
    letterSpacing: 2.5,
    marginBottom: 6,
  },
  meaningHi: {
    fontFamily: "NotoSerifDevanagari_400Regular",
    fontSize: 17,
    lineHeight: 26,
  },
  meaningEn: {
    fontFamily: "Cormorant_500Medium",
    fontSize: 18,
    lineHeight: 26,
    fontStyle: "italic",
    opacity: 0.92,
  },
});
