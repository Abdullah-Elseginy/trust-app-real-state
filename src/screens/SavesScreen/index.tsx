import React, { useState } from 'react';
import {
  View,
  FlatList,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { styles } from './styles';
import AppartmentCard from '../../components/AppartmentCard';
import AppHeader from '../../components/AppHeader';
import CustomText from '../../components/CustomText';
import ScreenNames from '../../navigations/ScreenNames';

// Mock Saved Data
const MOCK_SAVED = [
  {
    id: '1',
    title: 'Luxury Apartment in Maadi',
    price: '15,000 EGP',
    location: 'Maadi, Cairo',
    rooms: 3,
    rating: 4.8,
    image: { uri: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80' },
  },
  {
    id: '3',
    title: 'Sea View Villa',
    price: '25,000 EGP',
    location: 'Alexandria',
    rooms: 5,
    rating: 4.9,
    image: { uri: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80' },
  },
];

const SavesScreen = () => {
  const navigation = useNavigation<any>();
  const [savedItems, setSavedItems] = useState(MOCK_SAVED);

  const handleUnsave = (id: string) => {
    Alert.alert('Remove', 'Remove this apartment from saved?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', onPress: () => setSavedItems(prev => prev.filter(item => item.id !== id)) }
    ]);
  };

  const handleCardPress = (item: typeof MOCK_SAVED[0]) => {
    navigation.navigate(ScreenNames.PostDetails, {
      post: {
        id: item.id,
        title: item.title,
        price: item.price,
        location: item.location,
        rooms: item.rooms,
        size: '120 m²',
        description: 'Beautiful property with great amenities. Located in a prime area.',
        images: [item.image.uri],
        rating: item.rating,
        views: Math.floor(item.rating * 250),
        phone: '01234567890',
        category: 'For Rent',
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader title="Saved Apartments" arrowBack/>

      {savedItems.length === 0 ? (
        <View style={styles.emptyContainer}>
            <CustomText text="No saved apartments yet." textStyle={styles.emptyText} />
        </View>
      ) : (
        <FlatList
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
