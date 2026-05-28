import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect } from "react";
import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

import { ParticleField } from "@/components/ParticleField";
import { fullShlok } from "@/constants/shlokData";
import { useColors } from "@/hooks/useColors";

const { width, height } = Dimensions.get("window");

function useFadeIn(delay: number) {
  const v = useSharedValue(0);
  useEffect(() => {
    v.value = withDelay(
      delay,
      withTiming(1, { duration: 1100, easing: Easing.out(Easing.cubic) }),
    );
  }, [delay, v]);
  return useAnimatedStyle(() => ({
    opacity: v.value,
    transform: [{ translateY: (1 - v.value) * 14 }],
  }));
}

export function IntroCard() {
  const colors = useColors();

  const headerStyle = useFadeIn(100);
  const devStyle = useFadeIn(450);
  const translitStyle = useFadeIn(900);
  const meaningStyle = useFadeIn(1300);
  const hintStyle = useFadeIn(1700);

  const orbPulse = useSharedValue(0);
  useEffect(() => {
    orbPulse.value = withRepeat(
      withTiming(1, { duration: 4200, easing: Easing.inOut(Easing.sin) }),
      -1,
      true,
    );
    return () => cancelAnimation(orbPulse);
  }, [orbPulse]);

  const orbStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + orbPulse.value * 0.08 }],
    opacity: 0.55 + orbPulse.value * 0.35,
  }));

  const hintBarHeight = useSharedValue(0);
  useEffect(() => {
    hintBarHeight.value = withDelay(
      1900,
      withRepeat(
        withTiming(1, { duration: 1600, easing: Easing.inOut(Easing.sin) }),
        -1,
        true,
      ),
    );
    return () => cancelAnimation(hintBarHeight);
  }, [hintBarHeight]);

  const hintBarStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: hintBarHeight.value * 8 }],
    opacity: 0.5 + hintBarHeight.value * 0.5,
  }));

  return (
    <View
      style={[
        styles.container,
        { width, height, backgroundColor: colors.background },
      ]}
    >
      <LinearGradient
        colors={["#221A55", "#0B0A14", "#0B0A14"]}
        locations={[0, 0.55, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.orbWrap} pointerEvents="none">
        <Animated.View
          style={[
            styles.orb,
            { shadowColor: colors.saffron, backgroundColor: colors.saffron },
            orbStyle,
          ]}
        />
      </View>

      <ParticleField count={26} color="#F5C16C" seed={3} />

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.header, headerStyle]}>
          <View style={[styles.ornament, { backgroundColor: colors.saffron }]} />
          <Text style={[styles.kicker, { color: colors.saffron }]}>
            श्रीमद्भागवत महापुराण
          </Text>
          <Text style={[styles.subKicker, { color: colors.mutedForeground }]}>
            ŚRĪMAD BHĀGAVATA MAHĀPURĀṆA · 1.1.1
          </Text>
        </Animated.View>

        <Animated.View style={[styles.shlokBlock, devStyle]}>
          {fullShlok.devanagari.map((line, idx) => (
            <Text
              key={`dn-${idx}`}
              style={[styles.devLine, { color: colors.foreground }]}
            >
              {line}
            </Text>
          ))}
        </Animated.View>

        <View style={[styles.thinDivider, { backgroundColor: colors.border }]} />

        <Animated.View style={[styles.shlokBlock, translitStyle]}>
          {fullShlok.transliteration.map((line, idx) => (
            <Text
              key={`tr-${idx}`}
              style={[styles.translitLine, { color: colors.saffron }]}
            >
              {line}
            </Text>
          ))}
        </Animated.View>

        <View style={[styles.thinDivider, { backgroundColor: colors.border }]} />

        <Animated.View style={meaningStyle}>
          <Text style={[styles.label, { color: colors.mutedForeground }]}>
            MEDITATION ON THE SUPREME TRUTH
          </Text>
          <Text style={[styles.meaning, { color: colors.text }]}>
            {fullShlok.englishMeaning}
          </Text>
        </Animated.View>

        <Animated.View style={[styles.swipeHint, hintStyle]}>
          <Animated.View
            style={[
              styles.hintLine,
              { backgroundColor: colors.saffron },
              hintBarStyle,
            ]}
          />
          <Text style={[styles.hintText, { color: colors.mutedForeground }]}>
            Swipe up to meditate on each verse
          </Text>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    overflow: "hidden",
  },
  orbWrap: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 110,
  },
  orb: {
    width: 220,
    height: 220,
    borderRadius: 110,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 80,
    opacity: 0.25,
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
  },
  hintText: {
    fontFamily: "Inter_500Medium",
    fontSize: 11,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
});
