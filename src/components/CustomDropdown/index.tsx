import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  TextInput,
  Pressable,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';
import Icon from '../Icon';
import { styles } from './styles';
import { COLORS } from '../../constants/COLORS';

interface DropdownItem {
  label: string;
  value: string;
  icon?: string;
  iconType?: any;
}

interface CustomDropdownProps {
  data: DropdownItem[];
  value: string;
  onChange: (item: DropdownItem) => void;
  placeholder?: string;
  label?: string;
  searchable?: boolean;
  disabled?: boolean;
  error?: string;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({
  data,
  value,
  onChange,
  placeholder,
  label,
  searchable = false,
  disabled = false,
  error,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = useTranslation();
  const placeholderText = placeholder || t('common.selectOption');
  
  const rotation = useSharedValue(0);
  const scale = useSharedValue(1);

  const selectedItem = data.find((item) => item.value === value);

  const filteredData = searchable
    ? data.filter((item) =>
        item.label.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : data;

  const handleOpen = () => {
    if (disabled) return;
    setIsOpen(true);
    rotation.value = withSpring(180);
  };

  const handleClose = () => {
    setIsOpen(false);
    rotation.value = withSpring(0);
    setSearchQuery('');
  };

  const handleSelect = (item: DropdownItem) => {
    onChange(item);
    scale.value = withSpring(1.1, {}, () => {
      scale.value = withSpring(1);
    });
    handleClose();
  };

  const animatedChevron = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const animatedScale = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const renderItem = ({ item, index }: { item: DropdownItem; index: number }) => {
    const isSelected = item.value === value;
    
    return (
      <View >
        <TouchableOpacity
          style={[styles.dropdownItem, isSelected && styles.selectedItem]}
          onPress={() => handleSelect(item)}
          activeOpacity={0.7}
        >
          {item.icon && item.iconType && (
            <Icon
              type={item.iconType}
              name={item.icon}
              size={20}
              color={isSelected ? COLORS.primary : COLORS.gray}
            />
          )}
          <Text style={[styles.itemText, isSelected && styles.selectedItemText]}>
            {item.label}
          </Text>
          {isSelected && (
            <View >
              <Icon
                type="MaterialCommunityIcons"
                name="check-circle"
                size={20}
                color={COLORS.primary}
              />
            </View>
          )}
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      
      <View style={animatedScale}>
        <TouchableOpacity
          style={[
            styles.selector,
            isOpen && styles.selectorOpen,
            error && styles.selectorError,
            disabled && styles.selectorDisabled,
          ]}
          onPress={handleOpen}
          activeOpacity={0.8}
          disabled={disabled}
        >
          <View style={styles.selectorContent}>
            {selectedItem?.icon && selectedItem?.iconType && (
              <Icon
                type={selectedItem.iconType}
                name={selectedItem.icon}
                size={20}
                color={COLORS.primary}
              />
            )}
            <Text
              style={[
                styles.selectorText,
                !selectedItem && styles.placeholderText,
              ]}
            >
              {selectedItem?.label || placeholderText}
            </Text>
          </View>
          
          <View style={animatedChevron}>
            <Icon
              type="MaterialCommunityIcons"
              name="chevron-down"
              size={24}
              color={COLORS.gray}
            />
          </View>
        </TouchableOpacity>
      </View>

      {error && <Text style={styles.errorText}>{error}</Text>}

      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={handleClose}
      >
        <Pressable style={styles.modalOverlay} onPress={handleClose}>
          <Pressable style={styles.modalContent} onPress={(e) => e.stopPropagation()}>
            <View >
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>
                  {label || t('common.selectOption')}
                </Text>
                <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
                  <Icon
                    type="MaterialCommunityIcons"
                    name="close"
                    size={24}
                    color={COLORS.gray}
                  />
                </TouchableOpacity>
              </View>

              {searchable && (
                <View style={styles.searchContainer}>
                  <Icon
                    type="MaterialCommunityIcons"
                    name="magnify"
                    size={20}
                    color={COLORS.gray}
                  />
                  <TextInput
                    style={styles.searchInput}
                    placeholder={t('common.searchShort')}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    placeholderTextColor={COLORS.grayLight}
                  />
                </View>
              )}

              <FlatList
                data={filteredData}
                keyExtractor={(item) => item.value}
                renderItem={renderItem}
                style={styles.list}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={() => (
                  <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>
                      {t('common.noOptionsFound')}
                    </Text>
                  </View>
                )}
              />
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
};

export default CustomDropdown;
