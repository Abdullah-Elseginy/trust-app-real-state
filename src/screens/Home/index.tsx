import React, { useRef, useState } from 'react';
import {
    View,
    TouchableOpacity,
    Image,
    FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import Animated, {
    Layout,
} from 'react-native-reanimated';

import styles from './styles';
import { COLORS } from '../../constants/COLORS';
import { wp } from '../../constants/Dimensions';
import AppartmentCard from '../../components/AppartmentCard';
import CustomBottomSheet from '../../components/CustomBottomSheet';
import ScreenNames from '../../navigations/ScreenNames';
import CustomText from '../../components/CustomText';
import AppInput from '../../components/AppInput';
import { hp } from '../../constants/Dimensions';
import { Icon } from '../../components';

// Mock Data
const MOCK_APARTMENTS = [
    {
        id: '1',
        title: 'Luxury Apartment in Cairo',
        price: '15,000 EGP',
        location: 'Maadi, Cairo',
        rooms: 3,
        rating: 4.8,
        image: { uri: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80' },
    },
    {
        id: '2',
        title: 'Modern Studio',
        price: '8,000 EGP',
        location: 'Nasr City, Cairo',
        rooms: 1,
        rating: 4.5,
        image: { uri: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80' },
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
    {
        id: '4',
        title: 'Cosy Downtown Loft',
        price: '12,000 EGP',
        location: 'Downtown, Cairo',
        rooms: 2,
        rating: 4.6,
        image: { uri: 'https://images.unsplash.com/photo-1600596542815-2a4d9fddace7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2340&q=80' },
    },
];

const CATEGORIES = ['All', 'Rent', 'Daily', 'Monthly'];

const HomeScreen = () => {
    const navigation = useNavigation<any>();
    const [activeCategory, setActiveCategory] = useState(0);
    const [filterOpen, setFilterOpen] = useState(false);

    // Header Component
    const renderHeader = () => (
        <View style={styles.headerContainer}>
            <View style={styles.topRow}>
                <View>
                    <CustomText text="Welcome back," textStyle={styles.greetingText} />
                    <CustomText text="Abdullah" textStyle={styles.userName} />
                </View>
                <TouchableOpacity onPress={() => navigation.navigate(ScreenNames.Profile)}>
                    <Image source={{ uri: 'https://via.placeholder.com/150' }} style={styles.avatar} />
                </TouchableOpacity>
            </View>

            {/* Small Modern Search & Filter */}
            <View style={styles.searchRow}>
                <AppInput
                    appInputStyle={styles.compactSearchContainer}
                    containerStyle={styles.compactSearchInputBox}
                    placeholder="Search location..."
                    placeholderTextColor={COLORS.gray}
                    leftIcon={<Icon name='search-web' type='MaterialCommunityIcons' />}
                />

                {/* Filter Button */}
                <TouchableOpacity
                    style={styles.filterBtn}
                    onPress={() => setFilterOpen(true)}
                >
                    <Image
                        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/107/107799.png' }}
                        style={{ width: wp(5), height: wp(5), tintColor: COLORS.white }}
                    />
                </TouchableOpacity>
            </View>


            {/* Categories */}
            <View>
                <FlatList
                    data={CATEGORIES}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.chipsContainer}
                    keyExtractor={(item) => item}
                    renderItem={({ item, index }) => {
                        const isActive = activeCategory === index;
                        return (
                            <TouchableOpacity
                                onPress={() => setActiveCategory(index)}
                                activeOpacity={0.7}
                            >
                                <Animated.View
                                    style={[styles.chip, isActive && styles.activeChip]}
                                >
                                    <CustomText
                                        text={item}
                                        textStyle={[styles.chipText, isActive && styles.activeChipText]}
                                    />
                                </Animated.View>
                            </TouchableOpacity>
                        );
                    }}
                />
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <Animated.FlatList
                data={MOCK_APARTMENTS}
                keyExtractor={(item) => item.id}
                ListHeaderComponent={renderHeader()}
                renderItem={({ item, index }) => (
                    <Animated.View>
                        <AppartmentCard
                            name={item.title}
                            price={item.price}
                            location={item.location}
                            images={[item.image.uri]}
                            viewsnumber={item.rating.toString()} // Mapping rating to views for now
                            interestsnumber={item.rooms.toString()} // 'Interests' slot used for rooms
                        />
                    </Animated.View>
                )}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />

            <CustomBottomSheet
                isOpen={filterOpen}
                onClose={() => setFilterOpen(false)}
                height={hp(40)}
            >
                <View style={{ padding: 20 }}>
                    <CustomText text="Filter Options" textStyle={{ fontSize: 20, marginBottom: 20 }} />
                    {/* Add filter logic here using AppInput/Button if needed */}
                </View>
            </CustomBottomSheet>
        </SafeAreaView>
    );
};

export default HomeScreen;
