import React, { useEffect, useMemo } from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const { width, height } = Dimensions.get("window");

interface Particle {
  x: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
}

function makeParticles(count: number, seed: number): Particle[] {
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: count }, () => ({
    x: rand() * width,
    size: 1.5 + rand() * 3.5,
    duration: 9000 + rand() * 10000,
    delay: rand() * 8000,
    drift: (rand() - 0.5) * 80,
    opacity: 0.25 + rand() * 0.55,
  }));
}

function ParticleDot({ p, color }: { p: Particle; color: string }) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(
      p.delay,
      withRepeat(
        withTiming(1, { duration: p.duration, easing: Easing.linear }),
        -1,
        false,
      ),
    );
    return () => cancelAnimation(progress);
  }, [p.delay, p.duration, progress]);

  const animatedStyle = useAnimatedStyle(() => {
    const y = height + 20 - progress.value * (height + 80);
    const x = p.x + Math.sin(progress.value * Math.PI * 2) * p.drift;
    const fade =
      progress.value < 0.1
        ? progress.value * 10
        : progress.value > 0.85
          ? (1 - progress.value) * 6.67
          : 1;
    return {
      transform: [{ translateX: x }, { translateY: y }],
      opacity: p.opacity * fade,
    };
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.particle,
        {
          width: p.size,
          height: p.size,
          borderRadius: p.size / 2,
          backgroundColor: color,
          shadowColor: color,
        },
        animatedStyle,
      ]}
    />
  );
}

interface Props {
  count?: number;
  color?: string;
  seed?: number;
}

export function ParticleField({
  count = 22,
  color = "#F5C16C",
  seed = 7,
}: Props) {
  const particles = useMemo(() => makeParticles(count, seed), [count, seed]);
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {particles.map((p, i) => (
        <ParticleDot key={`${seed}-${i}`} p={p} color={color} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  particle: {
    position: "absolute",
    top: 0,
    left: 0,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.95,
    shadowRadius: 6,
    elevation: 4,
  },
});
