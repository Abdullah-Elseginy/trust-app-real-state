import React from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import { StyleProp, TextStyle, ViewStyle } from 'react-native';

export type IconType = 
    | 'MaterialCommunityIcons'
    | 'Ionicons'
    | 'FontAwesome'
    | 'MaterialIcons'
    | 'Entypo'
    | 'AntDesign'
    | 'Feather';

interface IconProps {
    type: IconType;
    name: string;
    size?: number;
    color?: string;
    style?: StyleProp<TextStyle>;
}

const Icon = ({ type, name, size = 24, color = '#000', style }: IconProps) => {
    switch (type) {
        case 'MaterialCommunityIcons':
            return <MaterialCommunityIcons name={name} size={size} color={color} style={style} />;
        case 'Ionicons':
            return <Ionicons name={name} size={size} color={color} style={style} />;
        case 'FontAwesome':
            return <FontAwesome name={name} size={size} color={color} style={style} />;
        case 'MaterialIcons':
            return <MaterialIcons name={name} size={size} color={color} style={style} />;
        case 'Entypo':
            return <Entypo name={name} size={size} color={color} style={style} />;
        case 'AntDesign':
            return <AntDesign name={name} size={size} color={color} style={style} />;
        case 'Feather':
            return <Feather name={name} size={size} color={color} style={style} />;
        default:
            return <Ionicons name={name} size={size} color={color} style={style} />;
    }
};

export default Icon;
