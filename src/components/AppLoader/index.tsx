import {ActivityIndicator, Modal, View} from 'react-native';
import React from 'react';
import {useTranslation} from 'react-i18next';

import CustomText from '../CustomText';
import styles from './styles';
import {COLORS} from '../../constants';

type Props = {
  message?: string;
  visible?: boolean;
};

const Apploader = ({message, visible}: Props) => {
  const {t} = useTranslation();
  const displayMessage = message || t('common.loading');
  return (
    <View>
      <Modal
        transparent
        animationType="fade"
        visible={visible}
        onRequestClose={() => {}}>
        <View style={styles.overlay}>
          <View style={styles.modalContent}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <CustomText textStyle={styles.message} text={displayMessage} />
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Apploader;
