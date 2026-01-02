import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import FastImg from '../FastImg';
import { Button, CaroselComponent, CustomText, Icon } from '../index';
import { styles } from './styles';
import { generalStyles, hp, wp } from '../../constants';
// import { Interests, Location, Money, Save, Share, Views } from '../../assets'; // REMOVED
import { COLORS } from '../../constants/COLORS';

interface AppartCardProps {
  name: string;
  location: string;
  price: string;
  images: string[];
  viewsnumber: string;
  interestsnumber: string;
  onPress?: () => void;
  onSave?: () => void;
}

const AppartCard = ({
  name,
  location,
  price,
  images,
  viewsnumber,
  interestsnumber,
  onPress,
  onSave
}: AppartCardProps) => {
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={styles.cardContainer}>
      
      {/* ❤️ Floating Save Button */}
      <TouchableOpacity style={styles.floatingSaveBtn} onPress={onSave}>
         <Icon type="Ionicons" name="bookmark" size={wp(5)} color={COLORS.primary} />
      </TouchableOpacity>

      {/* 🖼 Image Carousel - Taller & Full Width */}
      <CaroselComponent
        data={images}
        height={hp(28)}
        autoplay={false}
        loop={false}
        scrollAnimationDuration={800}
        renderItem={({ item }: any) => (
          <FastImg source={item} style={styles.image} resizeMode="cover" />
        )}
      />

      {/* 📄 Content */}
      <View style={styles.contentContainer}>
        
        {/* Title */}
        <View style={styles.headerRow}>
           <CustomText text={name} textStyle={styles.nameText} numberOfLines={1} />
        </View>

        {/* Location */}
        <View style={styles.locationRow}>
           <Icon type="Ionicons" name="location-sharp" size={wp(4)} color={COLORS.gray} />
           <CustomText text={location} textStyle={styles.locationText} numberOfLines={1} />
        </View>

        {/* Footer: Price & Stats */}
        <View style={styles.footerRow}>
           <View>
             <CustomText text={price} textStyle={styles.priceText} />
             <Text style={styles.perMonthText}>/month</Text>
           </View>

           <View style={styles.statsRow}>
              <View style={styles.statItem}>
                 <Icon type="Ionicons" name="eye-outline" size={wp(4)} color={COLORS.gray} />
                 <Text style={styles.statText}>{viewsnumber}</Text>
              </View>
              <View style={styles.statItem}>
                 <Icon type="Ionicons" name="star-outline" size={wp(4)} color={COLORS.gray} />
                 <Text style={styles.statText}>{interestsnumber}</Text>
              </View>
           </View>
        </View>

      </View>
    </TouchableOpacity>
  );
};

export default React.memo(AppartCard);
