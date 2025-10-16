import React from 'react';
import { View } from 'react-native';
import FastImg from '../FastImg';
import { CaroselComponent, CustomText } from '../index';
import { styles } from './styles';
import { hp, wp } from '../../constants';
import { Location, Money } from '../../assets';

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
        height={hp(20)}
        autoplay={false}
        loop={false}
        scrollAnimationDuration={800}
        renderItem={({ item }: any) => (
          <FastImg source={item} style={styles.image} resizeMode="cover" />
        )}
      />
      {/* <CustomText text={'sssss'}  /> */}
      {/* 🏷 Info */}
      <View style={styles.infoBox}>
        <CustomText text={name} textStyle={styles.nameText} />

        <View style={styles.infoRow}>
          <View style={styles.locationBox}>
            <Location width={wp(5.8)} />
            <CustomText text={location} textStyle={styles.locationText} />
          </View>
          <View style={styles.locationBox}>
            <Money width={wp(6)} />
            <CustomText text={price} textStyle={styles.priceText} />
          </View>
        </View>
      </View>
    </View>
  );
};

export default React.memo(AppartCard);
