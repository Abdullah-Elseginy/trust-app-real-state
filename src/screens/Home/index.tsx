import React, { useState } from 'react';
import { AppHeader, AppScreenContainer } from '../../components';
import { FlatList } from 'react-native';
import AppartmentCard from '../../components/AppartmentCard';
import { Im1, Im2, Im3, Im4 } from '../../assets';

const HomeScreen = () => {
  const [apparts] = useState([
    {
      id: 1,
      name: 'Modern Apartment',
      location: 'Cairo, Egypt',
      price: '$1200 / month',

      image: [Im1, Im2, Im3, Im4],
    },
    {
      id: 2,
      name: 'Cozy Studio',
      location: 'Giza, Egypt',
      price: '$850 / month',
      image: [Im1, Im2, Im3],
    },
  ]);

  return (
    <AppScreenContainer children>
      <AppHeader title="Welcome Abdullah" />

      <FlatList
        data={apparts}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <AppartmentCard
            name={item.name}
            location={item.location}
            price={item.price}
            images={item.image}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </AppScreenContainer>
  );
};

export default HomeScreen;
