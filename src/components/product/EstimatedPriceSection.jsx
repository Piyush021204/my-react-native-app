import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';

// ✅ Static dimensions (Fabric-safe)
const { width } = Dimensions.get('window');
const scale = (size) => (width / 375) * size;

const EstimatedPriceSection = ({ mrp, quantity }) => {
  if (!mrp || !quantity) return null;

  const estimatedPrice = mrp * quantity;

  return (
    <View
      style={[
        styles.wrapper,
        {
          marginHorizontal: scale(16),
          marginTop: scale(5),
        },
      ]}
    >
      {/* LABEL */}
      <Text
        style={[
          styles.label,
          { fontSize: scale(12) },
        ]}
        allowFontScaling={false}
      >
        Estimated Price
      </Text>

      {/* INPUT-LIKE BOX */}
      <View
        style={[
          styles.inputBox,
          {
            height: scale(46),
            paddingHorizontal: scale(14),
            borderRadius: scale(14),
          },
        ]}
      >
        <Text
          style={[
            styles.priceText,
            { fontSize: scale(14) },
          ]}
          allowFontScaling={false}
        >
          ₹{estimatedPrice}
        </Text>
      </View>

      {/* DIVIDER */}
      <View
        style={[
          styles.divider,
          { marginTop: scale(6) },
        ]}
      />
    </View>
  );
};

export default EstimatedPriceSection;

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  wrapper: {},

  label: {
    color: '#000000',
    marginBottom: 12,
    fontWeight: '700',
  },

  inputBox: {
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  priceText: {
    color: '#9CA3AF', // muted like placeholder
    fontWeight: '400',
  },

  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
});
