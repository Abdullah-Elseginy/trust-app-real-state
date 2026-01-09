import React, { useEffect, useState } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  Image,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  FadeInDown,
  FadeInUp,
  Layout,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';

import { styles } from './styles';
import { COLORS } from '../../../constants/COLORS';
import AppHeader from '../../../components/AppHeader';
import CustomText from '../../../components/CustomText';
import Button from '../../../components/Button';
import { Icon } from '../../../components';
import { wp } from '../../../constants/Dimensions';
import { useNavigation } from '@react-navigation/native';
import ScreenNames from '../../../navigations/ScreenNames';

const MOCK_PENDING: PendingPost[] = [
  {
    id: '1',
    title: 'Sunny Apartment in Maadi',
    date: '2023-10-25',
    status: 'pending' as const,
    price: '15,000 EGP',
    location: 'Maadi, Cairo',
    image: { uri: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400' },
  },
  {
    id: '2',
    title: 'Studio in Zamalek',
    date: '2023-10-24',
    status: 'rejected' as const,
    price: '12,000 EGP',
    location: 'Zamalek, Cairo',
    image: { uri: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400' },
  },
  {
    id: '3',
    title: 'Luxury Villa in New Cairo',
    date: '2023-10-23',
    status: 'approved' as const,
    price: '45,000 EGP',
    location: 'New Cairo',
    image: { uri: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400' },
  },
];

interface PendingPost {
  id: string;
  title: string;
  date: string;
  status: 'pending' | 'rejected' | 'approved';
  price: string;
  location: string;
  image: { uri: string };
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const PendingCard = ({ item, index, onDelete, onPress }: { item: PendingPost; index: number; onDelete: () => void; onPress: () => void }) => {
  const scale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const opacity = useSharedValue(1);
  
  // Pre-calculate the swipe distance to avoid calling wp() on UI thread
  const SWIPE_DELETE_DISTANCE = -wp(100);

  const panGesture = Gesture.Pan()
    .activeOffsetX([-10, 10]) // Only activate on horizontal swipes
    .onUpdate((event) => {
      if (event.translationX < 0) {
        translateX.value = event.translationX;
      }
    })
    .onEnd((event) => {
      if (event.translationX < -100) {
        translateX.value = withTiming(SWIPE_DELETE_DISTANCE, { duration: 300 });
        opacity.value = withTiming(0, { duration: 300 }, () => {
          runOnJS(onDelete)();
        });
      } else {
        translateX.value = withSpring(0);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { scale: scale.value },
    ],
    opacity: opacity.value,
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'pending':
        return {
          label: 'Pending Review',
          color: '#F59E0B',
          bgColor: '#FEF3C7',
          icon: 'clock-outline',
          iconType: 'MaterialCommunityIcons' as const,
        };
      case 'rejected':
        return {
          label: 'Rejected',
          color: '#DC2626',
          bgColor: '#FEE2E2',
          icon: 'close-circle-outline',
          iconType: 'MaterialCommunityIcons' as const,
        };
      case 'approved':
        return {
          label: 'Approved',
          color: '#059669',
          bgColor: '#D1FAE5',
          icon: 'check-circle-outline',
          iconType: 'MaterialCommunityIcons' as const,
        };
      default:
        return {
          label: 'Unknown',
          color: COLORS.gray,
          bgColor: COLORS.grayMoreLight,
          icon: 'help-circle-outline',
          iconType: 'MaterialCommunityIcons' as const,
        };
    }
  };

  const statusConfig = getStatusConfig(item.status);

  // Animated style for delete indicator
  const deleteIndicatorStyle = useAnimatedStyle(() => ({
    opacity: translateX.value < -20 ? Math.min(Math.abs(translateX.value) / 100, 1) : 0,
  }));

  return (
    <GestureHandlerRootView>
      <View style={styles.cardWrapper}>
        {/* Delete Indicator Background */}
        <Animated.View style={[styles.deleteIndicator, deleteIndicatorStyle]}>
          <Icon type="MaterialCommunityIcons" name="delete" size={32} color={COLORS.white} />
          <CustomText text="Delete" textStyle={styles.deleteText} />
        </Animated.View>

        {/* Card */}
        <GestureDetector gesture={panGesture}>
          <AnimatedPressable
            entering={FadeInDown.delay(index * 100).springify()}
            layout={Layout.springify()}
            style={[styles.card, animatedStyle]}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={onPress}
          >
            {/* Image Container */}
            <View style={styles.imageContainer}>
              <Image source={item.image} style={styles.image} />
              <View style={[styles.statusBadge, { backgroundColor: statusConfig.bgColor }]}>
                <Icon
                  type={statusConfig.iconType}
                  name={statusConfig.icon}
                  size={14}
                  color={statusConfig.color}
                />
                <CustomText
                  text={statusConfig.label}
                  textStyle={[styles.statusText, { color: statusConfig.color }]}
                />
              </View>
            </View>

            {/* Content */}
            <View style={styles.content}>
              <CustomText text={item.title} textStyle={styles.title} numberOfLines={2} />
              
              <View style={styles.detailsRow}>
                <Icon type="MaterialCommunityIcons" name="map-marker" size={14} color={COLORS.gray} />
                <CustomText text={item.location} textStyle={styles.location} />
              </View>

              <View style={styles.detailsRow}>
                <Icon type="MaterialCommunityIcons" name="currency-usd" size={14} color={COLORS.gray} />
                <CustomText text={item.price} textStyle={styles.price} />
              </View>

              <View style={styles.detailsRow}>
                <Icon type="MaterialCommunityIcons" name="calendar" size={14} color={COLORS.gray} />
                <CustomText text={`Submitted: ${item.date}`} textStyle={styles.date} />
              </View>

              {/* Action Buttons */}
              <View style={styles.actionContainer}>
                <TouchableOpacity style={styles.actionButton} onPress={() => {}}>
                  <Icon type="MaterialCommunityIcons" name="pencil" size={18} color={COLORS.primary} />
                  <CustomText text="Edit" textStyle={styles.actionText} />
                </TouchableOpacity>

                {item.status === 'rejected' && (
                  <TouchableOpacity style={styles.actionButton} onPress={() => {}}>
                    <Icon type="MaterialCommunityIcons" name="refresh" size={18} color={COLORS.Accent} />
                    <CustomText text="Resubmit" textStyle={[styles.actionText, { color: COLORS.Accent }]} />
                  </TouchableOpacity>
                )}

                <TouchableOpacity style={styles.actionButton} onPress={onDelete}>
                  <Icon type="MaterialCommunityIcons" name="delete-outline" size={18} color={COLORS.red} />
                  <CustomText text="Delete" textStyle={[styles.actionText, { color: COLORS.red }]} />
                </TouchableOpacity>
              </View>
            </View>
          </AnimatedPressable>
        </GestureDetector>
      </View>
    </GestureHandlerRootView>
  );
};

const EmptyState = () => (
  <Animated.View style={styles.emptyContainer}>
    <Icon type="MaterialCommunityIcons" name="file-document-outline" size={80} color={COLORS.grayLight} />
    <CustomText text="No Pending Posts" textStyle={styles.emptyTitle} />
    <CustomText text="You don't have any pending posts at the moment" textStyle={styles.emptySubtitle} />
    <TouchableOpacity style={styles.emptyButton}>
      <CustomText text="Create New Post" textStyle={styles.emptyButtonText} />
    </TouchableOpacity>
  </Animated.View>
);

const PendingPostsScreen = () => {
  const navigation = useNavigation<any>();
  const [pendingPosts, setPendingPosts] = useState<PendingPost[]>(MOCK_PENDING);

  const handleDelete = (id: string) => {
    setPendingPosts((prev) => prev.filter((post) => post.id !== id));
  };

  const handleCardPress = (item: PendingPost) => {
    navigation.navigate(ScreenNames.PostDetails, {
      post: {
        id: item.id,
        title: item.title,
        price: item.price,
        location: item.location,
        rooms: 3,
        size: '120 m²',
        description: 'Beautiful property with great amenities. Located in a prime area.',
        images: [item.image.uri],
        rating: 4.5,
        views: 500,
        phone: '01234567890',
        category: 'For Rent',
      },
    });
  };

  const renderItem = ({ item, index }: { item: PendingPost; index: number }) => (
    <PendingCard
      item={item}
      index={index}
      onDelete={() => handleDelete(item.id)}
      onPress={() => handleCardPress(item)}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader title="My Pending Posts" arrowBack />

      {pendingPosts.length === 0 ? (
        <EmptyState key="empty"/>
      ) : (
        <FlatList
          key="pending-posts-list" // Force remount when switching to/from empty
          data={pendingPosts}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={true}
          maxToRenderPerBatch={5}
          windowSize={5}
          initialNumToRender={3}
        />
      )}
    </SafeAreaView>
  );
};

export default PendingPostsScreen;
