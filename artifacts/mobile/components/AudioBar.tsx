import { Feather } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import * as Haptics from "expo-haptics";
import React, { useEffect } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";

interface Props {
  index: number;
  total: number;
  title: string;
  subtitle: string;
  accent: string;
}

export function AudioBar({ index, total, title, subtitle, accent }: Props) {
  const colors = useColors();

  // Subtle continuous shimmer on the progress track to indicate "awaiting recitation".
  const shimmer = useSharedValue(0);
  useEffect(() => {
    shimmer.value = withRepeat(
      withTiming(1, { duration: 2600, easing: Easing.inOut(Easing.sin) }),
      -1,
      true,
    );
    return () => cancelAnimation(shimmer);
  }, [shimmer]);

  const shimmerStyle = useAnimatedStyle(() => ({
    width: `${30 + shimmer.value * 40}%`,
    opacity: 0.35 + shimmer.value * 0.4,
  }));

  const onPress = async () => {
    if (Platform.OS !== "web") {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  return (
    <View style={styles.wrap} pointerEvents="box-none">
      <BlurView
        intensity={Platform.OS === "ios" ? 60 : 0}
        tint="dark"
        style={[
          styles.bar,
          {
            backgroundColor:
              Platform.OS === "ios"
                ? "rgba(20,16,40,0.45)"
                : "rgba(20,16,40,0.92)",
            borderColor: colors.border,
          },
        ]}
      >
        <View style={styles.row}>
          <Pressable
            onPress={onPress}
            style={({ pressed }) => [
              styles.btn,
              {
                backgroundColor: accent,
                opacity: pressed ? 0.85 : 1,
                transform: [{ scale: pressed ? 0.96 : 1 }],
              },
            ]}
            hitSlop={10}
          >
            <Feather
              name="play"
              size={18}
              color="#0B0A14"
              style={{ marginLeft: 2 }}
            />
          </Pressable>

          <View style={styles.textBlock}>
            <Text
              style={[styles.title, { color: colors.foreground }]}
              numberOfLines={1}
            >
              {title}
            </Text>
            <Text
              style={[styles.subtitle, { color: colors.mutedForeground }]}
              numberOfLines={1}
            >
              {subtitle}
            </Text>
          </View>

          <View style={styles.indexCol}>
            <Text style={[styles.indexNow, { color: accent }]}>
              {String(index + 1).padStart(2, "0")}
            </Text>
            <Text style={[styles.indexTotal, { color: colors.mutedForeground }]}>
              / {String(total).padStart(2, "0")}
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.track,
            { backgroundColor: "rgba(244,233,212,0.10)" },
          ]}
        >
          <Animated.View
            style={[styles.fill, { backgroundColor: accent }, shimmerStyle]}
          />
        </View>

        <Text style={[styles.recitation, { color: colors.mutedForeground }]}>
          श्लोक पाठ · Recitation coming soon
        </Text>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
  },
  bar: {
    marginHorizontal: 16,
    marginBottom: 28,
    borderRadius: 22,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 14,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  btn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  textBlock: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontFamily: "NotoSerifDevanagari_600SemiBold",
    fontSize: 15,
  },
  subtitle: {
    fontFamily: "Cormorant_500Medium",
    fontSize: 13,
    fontStyle: "italic",
    marginTop: 2,
    opacity: 0.85,
  },
  indexCol: {
    alignItems: "flex-end",
  },
  indexNow: {
    fontFamily: "Cormorant_700Bold",
    fontSize: 22,
    lineHeight: 24,
  },
  indexTotal: {
    fontFamily: "Inter_500Medium",
    fontSize: 10,
    letterSpacing: 1.4,
    marginTop: 2,
  },
  track: {
    height: 3,
    borderRadius: 2,
    marginTop: 12,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 2,
  },
  recitation: {
    marginTop: 8,
    fontFamily: "Inter_500Medium",
    fontSize: 10,
    letterSpacing: 1.8,
    textTransform: "uppercase",
  },
});
