import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import React, { useEffect } from "react";
import {
  Dimensions,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ParticleField } from "@/components/ParticleField";
import { collections, type ShlokCollection } from "@/constants/shlokData";
import { useColors } from "@/hooks/useColors";

const { width } = Dimensions.get("window");
const CARD_W = width - 40;
const CARD_H = 220;

function useEntrance(delay: number) {
  const v = useSharedValue(0);
  useEffect(() => {
    v.value = withDelay(
      delay,
      withTiming(1, { duration: 850, easing: Easing.out(Easing.cubic) }),
    );
  }, [delay, v]);
  return useAnimatedStyle(() => ({
    opacity: v.value,
    transform: [{ translateY: (1 - v.value) * 24 }],
  }));
}

function ShlokCard({
  collection,
  index,
}: {
  collection: ShlokCollection;
  index: number;
}) {
  const colors = useColors();
  const entrance = useEntrance(300 + index * 160);

  const onPress = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    }
    router.push(`/experience/${collection.id}`);
  };

  return (
    <Animated.View style={entrance}>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.card,
          {
            borderColor: collection.themeColor + "55",
            transform: [{ scale: pressed ? 0.98 : 1 }],
          },
        ]}
      >
        <Image
          source={collection.cover as number}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          transition={300}
        />
        <LinearGradient
          colors={[
            "rgba(11,10,20,0.15)",
            "rgba(11,10,20,0.55)",
            "rgba(11,10,20,0.96)",
          ]}
          locations={[0, 0.5, 1]}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.cardBody}>
          <View
            style={[styles.cardLine, { backgroundColor: collection.themeColor }]}
          />
          <Text style={[styles.cardTitle, { color: colors.foreground }]}>
            {collection.title}
          </Text>
          <Text
            style={[styles.cardSub, { color: collection.themeColor }]}
            numberOfLines={1}
          >
            {collection.titleEn}
          </Text>
          <View style={styles.cardFooter}>
            <Text
              style={[styles.cardTagline, { color: colors.mutedForeground }]}
              numberOfLines={1}
            >
              {collection.tagline}
            </Text>
            <View
              style={[
                styles.cardArrow,
                { backgroundColor: collection.themeColor },
              ]}
            >
              <Feather name="arrow-up-right" size={16} color="#0B0A14" />
            </View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

export default function Home() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const headerStyle = useEntrance(100);

  const orbPulse = useSharedValue(0);
  useEffect(() => {
    orbPulse.value = withRepeat(
      withTiming(1, { duration: 5000, easing: Easing.inOut(Easing.sin) }),
      -1,
      true,
    );
    return () => cancelAnimation(orbPulse);
  }, [orbPulse]);

  const orbStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 + orbPulse.value * 0.1 }],
    opacity: 0.3 + orbPulse.value * 0.25,
  }));

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={["#221A55", "#0B0A14", "#0B0A14"]}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.orbWrap} pointerEvents="none">
        <Animated.View
          style={[
            styles.orb,
            { backgroundColor: colors.saffron, shadowColor: colors.saffron },
            orbStyle,
          ]}
        />
      </View>
      <ParticleField count={22} color="#F5C16C" seed={11} />

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: insets.top + 50, paddingBottom: insets.bottom + 40 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.header, headerStyle]}>
          <Text style={[styles.om, { color: colors.saffron }]}>ॐ</Text>
          <Text style={[styles.appTitle, { color: colors.foreground }]}>
            दिव्य श्लोक
          </Text>
          <Text style={[styles.appSub, { color: colors.mutedForeground }]}>
            DIVYA SHLOK · SACRED VERSES IN LIGHT & SOUND
          </Text>
        </Animated.View>

        <View style={styles.list}>
          {collections.map((c, i) => (
            <ShlokCard key={c.id} collection={c} index={i} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  orbWrap: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 60,
  },
  orb: {
    width: 240,
    height: 240,
    borderRadius: 120,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 90,
    opacity: 0.2,
  },
  scroll: {
    paddingHorizontal: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  om: {
    fontFamily: "NotoSerifDevanagari_700Bold",
    fontSize: 56,
    marginBottom: 10,
  },
  appTitle: {
    fontFamily: "NotoSerifDevanagari_700Bold",
    fontSize: 30,
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  appSub: {
    fontFamily: "Inter_500Medium",
    fontSize: 10,
    letterSpacing: 2.5,
    textAlign: "center",
  },
  list: {
    gap: 20,
  },
  card: {
    width: CARD_W,
    height: CARD_H,
    borderRadius: 24,
    overflow: "hidden",
    borderWidth: 1,
  },
  cardBody: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: 22,
  },
  cardLine: {
    width: 32,
    height: 2,
    borderRadius: 2,
    marginBottom: 14,
  },
  cardTitle: {
    fontFamily: "NotoSerifDevanagari_700Bold",
    fontSize: 26,
    marginBottom: 4,
  },
  cardSub: {
    fontFamily: "Cormorant_600SemiBold",
    fontSize: 16,
    fontStyle: "italic",
    letterSpacing: 0.3,
    marginBottom: 16,
  },
  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardTagline: {
    flex: 1,
    fontFamily: "Inter_500Medium",
    fontSize: 11,
    letterSpacing: 1.2,
    textTransform: "uppercase",
    marginRight: 12,
  },
  cardArrow: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
});
