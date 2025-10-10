import React from 'react';
import { View } from 'react-native';
import FastImg from '../FastImg';
import { CaroselComponent, CustomText } from '../index';
import { styles } from './styles';
import { hp } from '../../constants';

interface AppartCardProps {
  name: string;
  location: string;
  price: string;
  images: string[];
}

const AppartCard: React.FC<AppartCardProps> = ({
  name,
  location,
  price,
  images,
}) => {
  return (
    <View style={styles.cardContainer}>
      {/* 🖼 Image Carousel */}
      <CaroselComponent
        data={images}
        height={hp(25)}
        autoplay={false}
        loop={false}
        scrollAnimationDuration={800}
        renderItem={({ item }: any) => (
          <FastImg source={item} style={styles.image} resizeMode="cover" />
        )}
      />

      {/* 🏷 Info */}
      <View style={styles.infoBox}>
        <CustomText text={name} textStyle={styles.nameText} />
        <CustomText text={location} textStyle={styles.locationText} />
        <CustomText text={price} textStyle={styles.priceText} />
      </View>
    </View>
  );
};

export default React.memo(AppartCard);
