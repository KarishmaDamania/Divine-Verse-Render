import { Image } from "expo-image";
import React, { useEffect } from "react";
import { StyleSheet, type ImageSourcePropType } from "react-native";
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

interface Props {
  source: ImageSourcePropType;
  startScale?: number;
  endScale?: number;
  translateX?: number;
  translateY?: number;
  duration?: number;
}

export function KenBurnsImage({
  source,
  startScale = 1.05,
  endScale = 1.22,
  translateX = -12,
  translateY = -8,
  duration = 14000,
}: Props) {
  const t = useSharedValue(0);

  useEffect(() => {
    t.value = withRepeat(
      withTiming(1, { duration, easing: Easing.inOut(Easing.quad) }),
      -1,
      true,
    );
    return () => cancelAnimation(t);
  }, [duration, t]);

  const animatedStyle = useAnimatedStyle(() => {
    const scale = startScale + (endScale - startScale) * t.value;
    const tx = translateX * t.value;
    const ty = translateY * t.value;
    return {
      transform: [{ translateX: tx }, { translateY: ty }, { scale }],
    };
  });

  return (
    <Animated.View style={[StyleSheet.absoluteFill, animatedStyle]}>
      <Image
        source={source}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        transition={400}
      />
    </Animated.View>
  );
}
