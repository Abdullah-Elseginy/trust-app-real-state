import React from 'react';
import { View } from 'react-native';
import FastImg from '../FastImg';
import { Button, CaroselComponent, CustomText } from '../index';
import { styles } from './styles';
import { generalStyles, hp, wp } from '../../constants';
import { Interests, Location, Money, Save, Share, Views } from '../../assets';

interface AppartCardProps {
  name: string;
  location: string;
  price: string;
  images: string[];
  viewsnumber: string;
  interestsnumber: string;
}

const AppartCard = ({
  name,
  location,
  price,
  images,
  viewsnumber,
  interestsnumber,
}: AppartCardProps) => {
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
            <Location width={wp(5.8)} height={hp(2)} />
            <CustomText text={location} textStyle={styles.locationText} />
          </View>
          <View style={styles.locationBox}>
            <Money width={wp(6)} height={hp(2)} />
            <CustomText text={price} textStyle={styles.priceText} />
          </View>
        </View>
        <View style={styles.infoRow}>
          <View style={styles.locationBox}>
            <Interests width={wp(6)} height={hp(2)} />
            <CustomText text={interestsnumber} textStyle={styles.priceText} />
          </View>
          <View style={styles.locationBox}>
            <Views width={wp(6)} height={hp(2)} />
            <CustomText text={viewsnumber} textStyle={styles.locationText} />
          </View>
        </View>
        <View style={generalStyles.rowBetween}>
          <Button
            text="Save"
            buttonTextStyle={styles.btntxtStyle}
            style={styles.SavebuttomStyle}
            rightIcon={<Save width={wp(6)} />}
            onPress={() => {}}
          />
          <Button
            text="Share"
            buttonTextStyle={styles.btntxtStyle}
            style={styles.SavebuttomStyle}
            rightIcon={<Share width={wp(6)} />}
            onPress={() => {}}
          />
        </View>
      </View>
    </View>
  );
};

export default React.memo(AppartCard);
