import React from 'react';
import { useState } from 'react';
import { Dimensions, View } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { styles } from './style';
import { SCREEN_WIDTH } from '../../constants/Dimensions';

interface CarouselComponentProps<T> {
  data: T[];
  renderItem: ({ item, index }: { item: T; index: number }) => React.ReactNode;
  width?: number;
  height?: number;
  autoplay?: boolean;
  loop?: boolean;
  scrollAnimationDuration?: number;
}

const CarouselComponent = <T,>({
  data,
  renderItem,
  width = SCREEN_WIDTH * 0.85, // show part of prev/next
  height = 200,
  autoplay = true,
  loop = true,
  scrollAnimationDuration = 1000,
}: CarouselComponentProps<T>) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <View style={styles.container}>
      <Carousel
        width={width}
        height={height}
        data={data}
        loop={loop}
        autoPlay={autoplay}
        scrollAnimationDuration={scrollAnimationDuration}
        onSnapToItem={setCurrentIndex}
        renderItem={renderItem}
        style={{ borderRadius: 16 }}
        pagingEnabled
        mode="parallax"
        modeConfig={{
          parallaxScrollingScale: 0.9,
          parallaxScrollingOffset: 50,
        }}
      />

      {/* Pagination */}
      <View style={styles.paginationContainer}>
        {data.map((_, index) => (
          <View
            key={index.toString() + ''}
            style={[
              styles.dot,
              index === currentIndex ? styles.activeDot : styles.inactiveDot,
            ]}
          />
        ))}
      </View>
    </View>
  );
};

export default React.memo(CarouselComponent);
