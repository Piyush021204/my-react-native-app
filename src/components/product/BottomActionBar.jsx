import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';

// ✅ Static dimensions (Fabric-safe)
const { width } = Dimensions.get('window');
const scale = (size) => (width / 375) * size;

const BottomActionBar = () => {
  return (
    <View style={[styles.bar, { padding: scale(12) }]}>
      {/* ORDER CHAT BUTTON */}
      <Pressable
        style={[
          styles.chatButton,
          {
            height: scale(55),
            marginRight: scale(10),
            borderRadius: scale(10),
          },
        ]}
      >
        <Text
          style={[styles.chatText, { fontSize: scale(14) }]}
          allowFontScaling={false}
        >
          Order Chat
        </Text>
      </Pressable>

      {/* ADD TO CART BUTTON */}
      <Pressable
        style={[
          styles.cartButton,
          {
            height: scale(55),
            borderRadius: scale(10),
          },
        ]}
      >
        <Image
          source={require('../../assets/icons/addcart.png')}
          style={{
            width: scale(19),
            height: scale(19),
            marginRight: scale(9),
            resizeMode: 'contain',
          }}
        />
        <Text
          style={[styles.cartText, { fontSize: scale(14) }]}
          allowFontScaling={false}
        >
          Add to Cart
        </Text>
      </Pressable>
    </View>
  );
};

export default BottomActionBar;

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: '#EEE',
    // ❌ NO backgroundColor (design preserved)
  },

  chatButton: {
    flex: 1,
    backgroundColor: '#D9D9D9',
    alignItems: 'center',
    justifyContent: 'center',
  },

  chatText: {
    fontWeight: '500',
    color: '#000',
  },

  cartButton: {
    flex: 1,
    backgroundColor: '#FF0448',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  cartText: {
    fontWeight: '700',
    color: '#FFF',
  },
});
