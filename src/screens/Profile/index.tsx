import React from 'react';
import {
  View,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { styles } from './styles';
import { COLORS } from '../../constants/COLORS';
import { wp } from '../../constants/Dimensions';
import ScreenNames from '../../navigations/ScreenNames';
import CustomText from '../../components/CustomText';
import Button from '../../components/Button';

const ProfileScreen = () => {
  const navigation = useNavigation<any>();

  // Mock User Data
  const user = {
    name: 'Abdullah Elseginy',
    email: 'abdullah@example.com',
    phone: '+20 123 456 7890',
    type: 'Owner',
    image: { uri: 'https://via.placeholder.com/150' }, // Replace with real or asset
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: () => navigation.replace(ScreenNames.AuthStack) }
    ]);
  };

  const ProfileOption = ({ icon, title, onPress, danger }: any) => (
    <TouchableOpacity style={styles.optionItem} onPress={onPress}>
        <View style={styles.optionLeft}>
            <CustomText text={icon} textStyle={{fontSize: wp(5), marginRight: wp(4)}} />
            <CustomText text={title} textStyle={[styles.optionTitle, danger && {color: COLORS.red}]} />
        </View>
        <CustomText text=">" textStyle={{fontSize: wp(4), color: COLORS.gray}} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        
        {/* Profile Card */}
        <View style={styles.profileCard}>
            <View style={styles.avatarContainer}>
                <Image source={user.image} style={styles.avatar} />
                <View style={styles.typeBadge}>
                    <CustomText text={user.type} textStyle={styles.typeText} />
                </View>
            </View>
            <CustomText text={user.name} textStyle={styles.name} />
            <CustomText text={user.email} textStyle={styles.detail} />
            <CustomText text={user.phone} textStyle={styles.detail} />
            
            <View style={{marginTop: 10}}> 
                <Button
                    text="Edit Profile"
                    onPress={() => {}}
                    style={styles.editBtn}
                    buttonTextStyle={styles.editBtnText}
                    secondry
                />
            </View>
        </View>

        {/* Sections */}
        <View style={styles.section}>
            <CustomText text="My Activity" textStyle={styles.sectionTitle} />
            <ProfileOption 
                icon="🏠" 
                title="My Posts" 
                onPress={() => navigation.navigate(ScreenNames.Pending)} 
            />
            <ProfileOption 
                icon="❤️" 
                title="Saved Apartments" 
                onPress={() => navigation.navigate(ScreenNames.Save)} 
            />
        </View>

        <View style={styles.section}>
            <CustomText text="Settings" textStyle={styles.sectionTitle} />
            <ProfileOption icon="🔔" title="Notifications" onPress={() => {}} />
            <ProfileOption icon="🛡️" title="Privacy & Security" onPress={() => {}} />
            <ProfileOption icon="📄" title="Terms & Conditions" onPress={() => {}} />
        </View>

        <View style={styles.section}>
             <ProfileOption icon="🚪" title="Logout" danger onPress={handleLogout} />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;
