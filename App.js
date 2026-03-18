import React, { useState, useRef } from "react";
import {
  View,
  ImageBackground,
  ScrollView,
  Pressable,
  Image,
  SafeAreaView,
  Dimensions,
} from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const Images = [
  { id: "0", src: require("./assets/android-icon-background.png") },
  { id: "1", src: require("./assets/android-icon-foreground.png") },
  { id: "2", src: require("./assets/android-icon-monochrome.png") },
  { id: "3", src: require("./assets/splash-icon.png") },
];

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const mainScrollRef = useRef(null);

  const handlePageChange = (event) => {
    const offset = event.nativeEvent.contentOffset.x;
    const index = Math.round(offset / SCREEN_WIDTH);
    setCurrentIndex(index);
  };

  const scrollToImage = (index) => {
    setCurrentIndex(index);
    mainScrollRef.current?.scrollTo({
      x: index * SCREEN_WIDTH,
      animated: true,
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <ScrollView
        ref={mainScrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handlePageChange}
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
      >
        {Images.map((img) => (
          <ImageBackground
            key={img.id}
            source={img.src}
            style={{ width: SCREEN_WIDTH, height: "100%" }}
            resizeMode="cover"
          />
        ))}
      </ScrollView>

      <SafeAreaView
        style={{
          flex: 1,
          justifyContent: "flex-end",
          pointerEvents: "box-none",
        }}
      >
        <View style={{ paddingBottom: 20 }}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20 }}
          >
            {Images.map((image, index) => {
              const selected = index === currentIndex;

              return (
                <Pressable
                  key={image.id}
                  onPress={() => scrollToImage(index)}
                  style={{
                    marginRight: 12,
                    padding: 3,
                    borderRadius: 10,
                    borderWidth: 3,
                    borderColor: selected ? "black" : "transparent",
                  }}
                >
                  <Image
                    source={image.src}
                    style={{ width: 60, height: 60, borderRadius: 8 }}
                  />
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </SafeAreaView>
    </View>
  );
}
