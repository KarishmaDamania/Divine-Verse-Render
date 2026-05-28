import * as Haptics from "expo-haptics";
import React, { useCallback, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Platform,
  StyleSheet,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type ViewToken,
} from "react-native";

import { AudioBar } from "@/components/AudioBar";
import { IntroCard } from "@/components/IntroCard";
import { VerseCard } from "@/components/VerseCard";
import { verses } from "@/constants/shlokData";

const { height } = Dimensions.get("window");

type Item = { kind: "intro" } | { kind: "verse"; index: number };

const data: Item[] = [
  { kind: "intro" },
  ...verses.map((_, i) => ({ kind: "verse" as const, index: i })),
];

export default function Home() {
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

  const renderItem = useCallback(
    ({ item }: { item: Item }) => {
      if (item.kind === "intro") return <IntroCard />;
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
    [currentIndex],
  );

  // For the AudioBar: when on intro, hide indexing; otherwise reflect verse.
  const isIntro = currentIndex === 0;
  const verseIndex = isIntro ? 0 : currentIndex - 1;
  const activeVerse = verses[verseIndex];

  const onMomentumScrollEnd = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const idx = Math.round(e.nativeEvent.contentOffset.y / height);
      setCurrentIndex(idx);
    },
    [],
  );

  return (
    <View style={styles.root}>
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

      <AudioBar
        index={isIntro ? 0 : verseIndex}
        total={verses.length}
        title={isIntro ? "श्रीमद्भागवत १.१.१" : activeVerse.sanskrit}
        subtitle={
          isIntro
            ? "Meditation on the Supreme Truth"
            : activeVerse.transliteration
        }
        accent={isIntro ? "#F5C16C" : activeVerse.accent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#0B0A14",
  },
});
