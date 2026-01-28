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

const InStockSection = ({ status, mrp, quantity }) => {
  const isInStock = status === 'ACTIVE';

  return (
    <View
      style={[
        styles.container,
        {
          paddingHorizontal: scale(16),
          marginBottom: scale(12),
        },
      ]}
    >
      {/* ===== STOCK STATUS ===== */}
      <Text
        style={[
          styles.stockText,
          { fontSize: scale(14) },
          isInStock ? styles.inStock : styles.outOfStock,
        ]}
        allowFontScaling={false}
      >
        {isInStock ? 'In Stock' : 'Out of Stock'}
      </Text>

      {/* ===== PRICE ROW ===== */}
      <View
        style={[
          styles.priceRow,
          {
            marginTop: scale(4),
            borderRadius: scale(12),
            paddingHorizontal: scale(14),
            paddingBottom: scale(14),
          },
        ]}
      >
        {/* Price per unit */}
        <View>
          <Text
            style={[
              styles.label,
              {
                fontSize: scale(12),
                marginTop: scale(4),
              },
            ]}
            allowFontScaling={false}
          >
            Price per Unit
          </Text>
        </View>

        {/* Total price */}
        <Text
          style={[
            styles.totalPrice,
            { fontSize: scale(12) },
          ]}
          allowFontScaling={false}
        >
          ₹ {mrp}.00
        </Text>
      </View>

      {/* Divider */}
      <View
        style={[
          styles.divider,
          { marginTop: scale(6) },
        ]}
      />
    </View>
  );
};

export default InStockSection;

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {},

  stockText: {
    fontWeight: '500',
  },

  inStock: {
    color: '#43EA00', // ✅ Green
  },

  outOfStock: {
    color: '#DC2626', // ❌ Red
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  label: {
    color: '#707070',
    fontWeight: '500',
  },

  totalPrice: {
    fontWeight: '700',
    color: '#111',
  },

  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
});
