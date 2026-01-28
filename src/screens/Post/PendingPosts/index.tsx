import React, { useEffect, useMemo, useState, useRef } from 'react';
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
  Layout,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { styles } from './styles';
import { COLORS } from '../../../constants/COLORS';
import AppHeader from '../../../components/AppHeader';
import CustomText from '../../../components/CustomText';
import Button from '../../../components/Button';
import { Icon } from '../../../components';
import CustomModal from '../../../components/CustomModal';
import { wp } from '../../../constants/Dimensions';
import { useNavigation, useScrollToTop } from '@react-navigation/native';
import ScreenNames from '../../../navigations/ScreenNames';
import { useTranslation } from 'react-i18next';

interface PendingPost {
  id: string;
  title: string;
  date: string;
  status: 'pending' | 'rejected' | 'approved';
  price: string;
  location: string;
  description: string;
  image: { uri: string };
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const PendingCard = ({
  item,
  index,
  onRequestDelete,
  onEdit,
  onPress,
}: {
  item: PendingPost;
  index: number;
  onRequestDelete: () => void;
  onEdit: () => void;
  onPress: () => void;
}) => {
  const { t } = useTranslation();
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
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
          label: t('pending.status.pending'),
          color: '#F59E0B',
          bgColor: '#FEF3C7',
          icon: 'clock-outline',
          iconType: 'MaterialCommunityIcons' as const,
        };
      case 'rejected':
        return {
          label: t('pending.status.rejected'),
          color: '#DC2626',
          bgColor: '#FEE2E2',
          icon: 'close-circle-outline',
          iconType: 'MaterialCommunityIcons' as const,
        };
      case 'approved':
        return {
          label: t('pending.status.approved'),
          color: '#059669',
          bgColor: '#D1FAE5',
          icon: 'check-circle-outline',
          iconType: 'MaterialCommunityIcons' as const,
        };
      default:
        return {
          label: t('pending.status.unknown'),
          color: COLORS.gray,
          bgColor: COLORS.grayMoreLight,
          icon: 'help-circle-outline',
          iconType: 'MaterialCommunityIcons' as const,
        };
    }
  };

  const statusConfig = getStatusConfig(item.status);

  // Animated style for delete indicator
  return (
    <GestureHandlerRootView>
      <View style={styles.cardWrapper}>
        {/* Card */}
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
              <CustomText
                text={t('pending.submitted', { date: item.date })}
                textStyle={styles.date}
              />
            </View>

            {/* Action Buttons */}
            <View style={styles.actionContainer}>
              <TouchableOpacity style={styles.actionButton} onPress={onEdit}>
                <Icon type="MaterialCommunityIcons" name="pencil" size={18} color={COLORS.primary} />
                <CustomText text={t('pending.actions.edit')} textStyle={styles.actionText} />
              </TouchableOpacity>

              {item.status === 'rejected' && (
                <TouchableOpacity style={styles.actionButton} onPress={() => {}}>
                  <Icon type="MaterialCommunityIcons" name="refresh" size={18} color={COLORS.Accent} />
                  <CustomText
                    text={t('pending.actions.resubmit')}
                    textStyle={[styles.actionText, { color: COLORS.Accent }]}
                  />
                </TouchableOpacity>
              )}

              <TouchableOpacity style={styles.actionButton} onPress={onRequestDelete}>
                <Icon type="MaterialCommunityIcons" name="delete-outline" size={18} color={COLORS.red} />
                <CustomText
                  text={t('pending.actions.delete')}
                  textStyle={[styles.actionText, { color: COLORS.red }]}
                />
              </TouchableOpacity>
            </View>
          </View>
        </AnimatedPressable>
      </View>
    </GestureHandlerRootView>
  );
};

const EmptyState = () => {
  const { t } = useTranslation();
  return (
    <Animated.View style={styles.emptyContainer}>
      <Icon
        type="MaterialCommunityIcons"
        name="file-document-outline"
        size={80}
        color={COLORS.grayLight}
      />
      <CustomText text={t('pending.empty.title')} textStyle={styles.emptyTitle} />
      <CustomText text={t('pending.empty.subtitle')} textStyle={styles.emptySubtitle} />
      <TouchableOpacity style={styles.emptyButton}>
        <CustomText text={t('pending.empty.button')} textStyle={styles.emptyButtonText} />
      </TouchableOpacity>
    </Animated.View>
  );
};

const PendingPostsScreen = () => {
  const navigation = useNavigation<any>();
  const { t } = useTranslation();
  const listRef = useRef<FlatList<any>>(null);

  useScrollToTop(listRef);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const pendingCopy = useMemo(
    () => ({
      '1': {
        title: t('pending.mock.sunnyMaadi.title'),
        location: t('pending.mock.sunnyMaadi.location'),
        description: t('pending.mock.sunnyMaadi.description'),
      },
      '2': {
        title: t('pending.mock.studioZamalek.title'),
        location: t('pending.mock.studioZamalek.location'),
        description: t('pending.mock.studioZamalek.description'),
      },
      '3': {
        title: t('pending.mock.luxuryNewCairo.title'),
        location: t('pending.mock.luxuryNewCairo.location'),
        description: t('pending.mock.luxuryNewCairo.description'),
      },
    }),
    [t]
  );
  const initialPending = useMemo(
    () => [
      {
        id: '1',
        date: '2023-10-25',
        status: 'pending' as const,
        price: '15,000 EGP',
        image: {
          uri: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400',
        },
        ...pendingCopy['1'],
      },
      {
        id: '2',
        date: '2023-10-24',
        status: 'rejected' as const,
        price: '12,000 EGP',
        image: {
          uri: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400',
        },
        ...pendingCopy['2'],
      },
      {
        id: '3',
        date: '2023-10-23',
        status: 'approved' as const,
        price: '45,000 EGP',
        image: {
          uri: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400',
        },
        ...pendingCopy['3'],
      },
    ],
    [pendingCopy]
  );
  const [pendingPosts, setPendingPosts] = useState<PendingPost[]>(initialPending);

  useEffect(() => {
    setPendingPosts((prev) =>
      prev.map((item) => ({
        ...item,
        ...pendingCopy[item.id],
      }))
    );
  }, [pendingCopy]);

  const handleDelete = (id: string) => {
    setPendingPosts((prev) => prev.filter((post) => post.id !== id));
  };
  const handleRequestDelete = (id: string) => {
    setPendingDeleteId(id);
    setDeleteModalVisible(true);
  };
  const handleConfirmDelete = () => {
    if (!pendingDeleteId) {
      setDeleteModalVisible(false);
      return;
    }
    handleDelete(pendingDeleteId);
    setPendingDeleteId(null);
    setDeleteModalVisible(false);
  };
  const handleCancelDelete = () => {
    setPendingDeleteId(null);
    setDeleteModalVisible(false);
  };

  const buildPostPayload = (item: PendingPost) => ({
    id: item.id,
    title: item.title,
    price: item.price,
    location: item.location,
    rooms: 3,
    size: '120 mÂ²',
    description: item.description,
    images: [item.image.uri],
    rating: 4.5,
    views: 500,
    phone: '01234567890',
    category: t('property.categories.forRent'),
  });

  const handleCardPress = (item: PendingPost) => {
    navigation.navigate(ScreenNames.PostDetails, {
      post: buildPostPayload(item),
    });
  };

  const handleEditPress = (item: PendingPost) => {
    navigation.navigate(ScreenNames.EditPost, {
      post: buildPostPayload(item),
    });
  };

  const renderItem = ({ item, index }: { item: PendingPost; index: number }) => (
    <PendingCard
      item={item}
      index={index}
      onRequestDelete={() => handleRequestDelete(item.id)}
      onEdit={() => handleEditPress(item)}
      onPress={() => handleCardPress(item)}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader title={t('pending.title')} arrowBack />

      {pendingPosts.length === 0 ? (
        <EmptyState key="empty"/>
      ) : (
        <FlatList
          ref={listRef}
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

      <CustomModal
        modalVisible={deleteModalVisible}
        setModalVisible={setDeleteModalVisible}
        title={t('pending.confirmDeleteTitle')}
        subtitle={t('pending.confirmDeleteSubtitle')}
        closeIcon
        modalContentStyle={styles.deleteModalContent}
      >
        <View style={styles.deleteModalActions}>
          <Button
            text={t('common.cancel')}
            onPress={handleCancelDelete}
            secondry
            style={styles.deleteModalCancel}
            buttonTextStyle={styles.deleteModalCancelText}
          />
          <Button
            text={t('common.delete')}
            onPress={handleConfirmDelete}
            style={styles.deleteModalConfirm}
            buttonTextStyle={styles.deleteModalConfirmText}
          />
        </View>
      </CustomModal>
    </SafeAreaView>
  );
};

export default PendingPostsScreen;

