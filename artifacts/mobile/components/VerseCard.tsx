import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect } from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

import { KenBurnsImage } from "@/components/KenBurnsImage";
import { ParticleField } from "@/components/ParticleField";
import type { VerseSegment } from "@/constants/shlokData";
import { useColors } from "@/hooks/useColors";

interface Props {
  verse: VerseSegment;
  index: number;
  total: number;
  isActive: boolean;
}

const { width, height } = Dimensions.get("window");

function useReveal(active: boolean, delay: number) {
  const v = useSharedValue(0);
  useEffect(() => {
    if (active) {
      v.value = withDelay(
        delay,
        withTiming(1, { duration: 900, easing: Easing.out(Easing.cubic) }),
      );
    } else {
      v.value = 0;
    }
  }, [active, delay, v]);
  return useAnimatedStyle(() => ({
    opacity: v.value,
    transform: [{ translateY: (1 - v.value) * 18 }],
  }));
}

export function VerseCard({ verse, index, total, isActive }: Props) {
  const colors = useColors();

  const accentLineStyle = useReveal(isActive, 100);
  const sanskritStyle = useReveal(isActive, 250);
  const translitStyle = useReveal(isActive, 500);
  const meaningHiStyle = useReveal(isActive, 750);
  const meaningEnStyle = useReveal(isActive, 950);
  const indexStyle = useReveal(isActive, 50);

  const glow = useSharedValue(0);
  useEffect(() => {
    glow.value = withRepeat(
      withTiming(1, { duration: 2400, easing: Easing.inOut(Easing.sin) }),
      -1,
      true,
    );
    return () => cancelAnimation(glow);
  }, [glow]);

  const accentLineGlowStyle = useAnimatedStyle(() => ({
    opacity: 0.6 + glow.value * 0.4,
    shadowOpacity: 0.6 + glow.value * 0.4,
  }));

  return (
    <View style={[styles.container, { width, height }]}>
      <KenBurnsImage source={verse.image as number} />
      <LinearGradient
        colors={[
          "rgba(11,10,20,0.25)",
          "rgba(11,10,20,0.55)",
          "rgba(11,10,20,0.97)",
        ]}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
      />

      {isActive && (
        <ParticleField count={18} color={verse.accent} seed={verse.id * 13} />
      )}

      <Animated.View style={[styles.topBar, indexStyle]}>
        <View style={[styles.indexPill, { borderColor: verse.accent }]}>
          <Text style={[styles.indexPillText, { color: verse.accent }]}>
            {String(index + 1).padStart(2, "0")} · {String(total).padStart(2, "0")}
          </Text>
        </View>
      </Animated.View>

      <View style={styles.content}>
        <Animated.View
          style={[
            styles.accentLine,
            {
              backgroundColor: verse.accent,
              shadowColor: verse.accent,
            },
            accentLineStyle,
            accentLineGlowStyle,
          ]}
        />

        <Animated.Text
          style={[styles.sanskrit, { color: colors.foreground }, sanskritStyle]}
          adjustsFontSizeToFit
          numberOfLines={3}
        >
          {verse.sanskrit}
        </Animated.Text>

        <Animated.Text
          style={[styles.translit, { color: verse.accent }, translitStyle]}
          numberOfLines={3}
        >
          {verse.transliteration}
        </Animated.Text>

        <View style={styles.divider} />

        <Animated.View style={[styles.meaningBlock, meaningHiStyle]}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            अर्थ
          </Text>
          <Text style={[styles.meaningHi, { color: colors.foreground }]}>
            {verse.meaningHi}
          </Text>
        </Animated.View>

        <Animated.View style={[styles.meaningBlock, meaningEnStyle]}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            MEANING
          </Text>
          <Text style={[styles.meaningEn, { color: colors.text }]}>
            {verse.meaningEn}
          </Text>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    overflow: "hidden",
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
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 8,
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
