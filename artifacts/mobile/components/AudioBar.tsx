import { Feather } from "@expo/vector-icons";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { BlurView } from "expo-blur";
import * as Haptics from "expo-haptics";
import React, { useEffect } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { useColors } from "@/hooks/useColors";

const audioSource = require("../assets/audio/shlok.mp3");

interface Props {
  index: number;
  total: number;
  title: string;
  subtitle: string;
  accent: string;
}

export function AudioBar({ index, total, title, subtitle, accent }: Props) {
  const colors = useColors();
  const player = useAudioPlayer(audioSource);
  const status = useAudioPlayerStatus(player);
  const progress = useSharedValue(0);

  const isPlaying = status.playing;
  const duration = status.duration ?? 0;
  const current = status.currentTime ?? 0;
  const pct = duration > 0 ? Math.min(1, current / duration) : 0;

  useEffect(() => {
    progress.value = withTiming(pct, { duration: 220 });
  }, [pct, progress]);

  const barStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const togglePlay = async () => {
    if (Platform.OS !== "web") {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    if (isPlaying) {
      player.pause();
    } else {
      if (pct >= 0.999) {
        player.seekTo(0);
      }
      player.play();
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
            onPress={togglePlay}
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
              name={isPlaying ? "pause" : "play"}
              size={18}
              color="#0B0A14"
              style={{ marginLeft: isPlaying ? 0 : 2 }}
            />
          </Pressable>

          <View style={styles.textBlock}>
            <Text style={[styles.title, { color: colors.foreground }]} numberOfLines={1}>
              {title}
            </Text>
            <Text style={[styles.subtitle, { color: colors.mutedForeground }]} numberOfLines={1}>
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

        <View style={[styles.track, { backgroundColor: "rgba(244,233,212,0.10)" }]}>
          <Animated.View
            style={[styles.fill, { backgroundColor: accent }, barStyle]}
          />
        </View>

        <Text style={[styles.recitation, { color: colors.mutedForeground }]}>
          {duration > 0
            ? `${formatTime(current)} · श्लोक पाठ · ${formatTime(duration)}`
            : "श्लोक पाठ · Recitation"}
        </Text>
      </BlurView>
    </View>
  );
}

function formatTime(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, "0")}`;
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
