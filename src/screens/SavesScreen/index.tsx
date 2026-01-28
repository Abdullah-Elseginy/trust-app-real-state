import React, { useEffect, useMemo, useState, useRef } from 'react';
import {
  View,
  FlatList,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useScrollToTop } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { styles } from './styles';
import AppartmentCard from '../../components/AppartmentCard';
import AppHeader from '../../components/AppHeader';
import CustomText from '../../components/CustomText';
import ScreenNames from '../../navigations/ScreenNames';


const SavesScreen = () => {
  const navigation = useNavigation<any>();
  const { t } = useTranslation();
  const listRef = useRef<FlatList<any>>(null);

  useScrollToTop(listRef);
  const savedCopy = useMemo(
    () => ({
      '1': {
        title: t('saves.mock.luxuryMaadi.title'),
        price: t('saves.mock.luxuryMaadi.price'),
        location: t('saves.mock.luxuryMaadi.location'),
        description: t('saves.mock.luxuryMaadi.description'),
      },
      '3': {
        title: t('saves.mock.seaViewVilla.title'),
        price: t('saves.mock.seaViewVilla.price'),
        location: t('saves.mock.seaViewVilla.location'),
        description: t('saves.mock.seaViewVilla.description'),
      },
    }),
    [t]
  );
  const initialSaved = useMemo(
    () => [
      {
        id: '1',
        rooms: 3,
        rating: 4.8,
        image: {
          uri: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
        },
        ...savedCopy['1'],
      },
      {
        id: '3',
        rooms: 5,
        rating: 4.9,
        image: {
          uri: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80',
        },
        ...savedCopy['3'],
      },
    ],
    [savedCopy]
  );
  const [savedItems, setSavedItems] = useState(initialSaved);

  useEffect(() => {
    setSavedItems((prev) =>
      prev.map((item) => ({
        ...item,
        ...savedCopy[item.id],
      }))
    );
  }, [savedCopy]);

  const handleUnsave = (id: string) => {
    Alert.alert(t('saves.alert.removeTitle'), t('saves.alert.removeMessage'), [
      { text: t('saves.alert.cancel'), style: 'cancel' },
      {
        text: t('saves.alert.remove'),
        onPress: () =>
          setSavedItems((prev) => prev.filter((item) => item.id !== id)),
      },
    ]);
  };

  const handleCardPress = (item: (typeof initialSaved)[0]) => {
    navigation.navigate(ScreenNames.PostDetails, {
      post: {
        id: item.id,
        title: item.title,
        price: item.price,
        location: item.location,
        rooms: item.rooms,
        size: '120 m²',
        description: item.description,
        images: [item.image.uri],
        rating: item.rating,
        views: Math.floor(item.rating * 250),
        phone: '01234567890',
        category: t('property.categories.forRent'),
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader title={t('saves.title')} arrowBack/>

      {savedItems.length === 0 ? (
        <View style={styles.emptyContainer}>
            <CustomText text={t('saves.empty')} textStyle={styles.emptyText} />
        </View>
      ) : (
        <FlatList
          ref={listRef}
          data={savedItems}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <AppartmentCard
              name={item.title}
              price={item.price}
              location={item.location}
              images={[item.image.uri]}
              viewsnumber={item.rating?.toString() || '0'}
              interestsnumber={'5'}
              onPress={() => handleCardPress(item)}
            />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

export default SavesScreen;
