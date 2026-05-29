import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Stack, router, useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";
import React, { useCallback, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type ViewToken,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AudioBar } from "@/components/AudioBar";
import { IntroCard } from "@/components/IntroCard";
import { VerseCard } from "@/components/VerseCard";
import { getCollection } from "@/constants/shlokData";

const { height } = Dimensions.get("window");

type Item = { kind: "intro" } | { kind: "verse"; index: number };

export default function Experience() {
  const params = useLocalSearchParams<{ id: string | string[] }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const collection = getCollection(id ?? "");
  const insets = useSafeAreaInsets();
  const [currentIndex, setCurrentIndex] = useState(0);
  const listRef = useRef<FlatList<Item>>(null);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      const first = viewableItems[0];
      if (first && typeof first.index === "number") {
        setCurrentIndex(first.index);
        if (Platform.OS !== "web") {
          Haptics.selectionAsync().catch(() => {});
        }
      }
    },
  ).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 60,
  }).current;

  const onMomentumScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const idx = Math.round(e.nativeEvent.contentOffset.y / height);
      setCurrentIndex(idx);
    },
    [],
  );

  const verses = collection?.verses ?? [];

  const renderItem = useCallback(
    ({ item }: { item: Item }) => {
      if (!collection) return null;
      if (item.kind === "intro") {
        return (
          <IntroCard intro={collection.intro} accent={collection.themeColor} />
        );
      }
      const v = verses[item.index];
      const isActive = currentIndex - 1 === item.index;
      return (
        <VerseCard
          verse={v}
          index={item.index}
          total={verses.length}
          isActive={isActive}
        />
      );
    },
    [collection, verses, currentIndex],
  );

  if (!collection) {
    return (
      <View style={styles.missing}>
        <Stack.Screen options={{ headerShown: false }} />
        <Text style={styles.missingText}>Shlok not found.</Text>
        <Pressable onPress={() => router.back()} style={styles.missingBtn}>
          <Text style={styles.missingBtnText}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  const data: Item[] = [
    { kind: "intro" },
    ...verses.map((_, i) => ({ kind: "verse" as const, index: i })),
  ];

  const isIntro = currentIndex === 0;
  const verseIndex = Math.min(
    Math.max(currentIndex - 1, 0),
    Math.max(verses.length - 1, 0),
  );
  const activeVerse = verses[verseIndex] ?? verses[0];

  return (
    <View style={styles.root}>
      <Stack.Screen options={{ headerShown: false }} />
      <FlatList
        ref={listRef}
        data={data}
        keyExtractor={(item) =>
          item.kind === "intro" ? "intro" : `v-${item.index}`
        }
        renderItem={renderItem}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={height}
        snapToAlignment="start"
        decelerationRate="fast"
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        onMomentumScrollEnd={onMomentumScrollEnd}
        getItemLayout={(_, index) => ({
          length: height,
          offset: height * index,
          index,
        })}
        windowSize={3}
        initialNumToRender={2}
        maxToRenderPerBatch={2}
        removeClippedSubviews
      />

      <Pressable
        onPress={() => router.back()}
        style={[styles.backBtn, { top: insets.top + 8 }]}
        hitSlop={12}
      >
        <LinearGradient
          colors={["rgba(20,16,40,0.85)", "rgba(20,16,40,0.55)"]}
          style={styles.backBtnInner}
        >
          <Feather name="chevron-left" size={22} color="#F4E9D4" />
        </LinearGradient>
      </Pressable>

      <AudioBar
        index={isIntro ? 0 : verseIndex}
        total={verses.length}
        title={isIntro ? collection.title : activeVerse.sanskrit}
        subtitle={isIntro ? collection.tagline : activeVerse.transliteration}
        accent={isIntro ? collection.themeColor : activeVerse.accent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#0B0A14",
  },
  backBtn: {
    position: "absolute",
    left: 16,
  },
  backBtnInner: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(244,233,212,0.15)",
  },
  missing: {
    flex: 1,
    backgroundColor: "#0B0A14",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  missingText: {
    color: "#F4E9D4",
    fontFamily: "Cormorant_600SemiBold",
    fontSize: 20,
  },
  missingBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#F5C16C",
  },
  missingBtnText: {
    color: "#F5C16C",
    fontFamily: "Inter_600SemiBold",
    fontSize: 13,
    letterSpacing: 1,
  },
});
