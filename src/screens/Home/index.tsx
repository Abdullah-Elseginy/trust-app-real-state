import React, { useState } from 'react';
import { AppHeader, AppScreenContainer } from '../../components';
import { FlatList, View } from 'react-native';
import AppartmentCard from '../../components/AppartmentCard';
import { Im1, Im2, Im3, Im4 } from '../../assets';
import styles from './styles';

const HomeScreen = () => {
  const [apparts] = useState([
    {
      id: 1,
      name: 'Modern Apartment',
      location: 'Cairo, Egypt',
      price: '$1200 / month',
      image: [Im1, Im2, Im3, Im4],
      viewsnumber: '1500',
      interestsnumber: '300',
    },
    {
      id: 2,
      name: 'Cozy Studio',
      location: 'Giza, Egypt',
      price: '$850 / month',
      image: [Im1, Im2, Im3],
      viewsnumber: '1000',
      interestsnumber: '390',
    },
    {
      id: 2,
      name: 'Cozy Studio',
      location: 'Giza, Egypt',
      price: '$850 / month',
      image: [Im2, Im3, Im1],
      viewsnumber: '1900',
      interestsnumber: '800',
    },
    {
      id: 2,
      name: 'Cozy Studio',
      location: 'Giza, Egypt',
      price: '$850 / month',
      image: [Im2, Im1, Im3],
      viewsnumber: '3622',
      interestsnumber: '800',
    },
    {
      id: 2,
      name: 'Cozy Studio',
      location: 'Giza, Egypt',
      price: '$850 / month',
      image: [Im3, Im2, Im1],
      viewsnumber: '1500',
      interestsnumber: '300',
    },
  ]);

  return (
    <AppScreenContainer>
      <AppHeader title="Welcome Abdullah" />
      <View style={styles.HomeContainer}>
        <FlatList
          data={apparts}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <AppartmentCard
              name={item.name}
              location={item.location}
              price={item.price}
              images={item.image}
              viewsnumber={item.viewsnumber}
              interestsnumber={item.interestsnumber}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>
    </AppScreenContainer>
  );
};

export default React.memo(HomeScreen);
