import React, { useState } from 'react';
import {
  View,
  Image,
  Pressable,
  StyleSheet,
  Dimensions,
} from 'react-native';

// ✅ Static dimensions (safe)
const { width } = Dimensions.get('window');
const scale = (size) => (width / 375) * size;

const ProductImageSection = ({ images = [] }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images.length) return null;

  return (
    <View
      style={[
        styles.container,
        { height: scale(300) }, // same logic, just scaled
      ]}
    >
      {/* ===== BACKGROUND IMAGE ===== */}
      <Image
        source={require('../../assets/icons/background.jpg')}
        style={styles.backgroundImage}
      />

      {/* ===== PRODUCT IMAGE ===== */}
      <Image
        source={{ uri: images[activeIndex].media_url }}
        style={[
          styles.productImage,
          {
            width: scale(144),
            height: scale(194),
            marginTop: scale(25),
          },
        ]}
      />

      {/* ===== ACTION ICONS ===== */}
      <View
        style={[
          styles.actions,
          {
            right: scale(29),
            top: scale(60),
            marginTop: scale(25),
          },
        ]}
      >
        <Pressable>
          <Image
            source={require('../../assets/icons/like.png')}
            style={{
              width: scale(36),
              height: scale(36),
            }}
          />
        </Pressable>
        <Pressable>
          <Image
            source={require('../../assets/icons/share.png')}
            style={{
              width: scale(36),
              height: scale(36),
            }}
          />
        </Pressable>
      </View>

      {/* ===== DOTS (UNCHANGED FLOW) ===== */}
      <View
        style={[
          styles.dotsRow,
          { marginTop: scale(10) }, // same flow as before
        ]}
      >
        {images.map((_, index) => (
          <Pressable key={index} onPress={() => setActiveIndex(index)}>
            <Image
              source={
                index === activeIndex
                  ? require('../../assets/icons/circle2.png')
                  : require('../../assets/icons/circle1.png')
              }
              style={{
                width: scale(14),
                height: scale(14),
                resizeMode: 'contain',
              }}
            />
          </Pressable>
        ))}
      </View>
    </View>
  );
};

export default ProductImageSection;

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#EAF3FB',
    alignItems: 'center',
    position: 'relative',
  },

  backgroundImage: {
    position: 'absolute',
    top: 0,
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  productImage: {
    resizeMode: 'contain',
  },

  actions: {
    position: 'absolute',
    gap: 14, // original value preserved
  },

  dotsRow: {
    flexDirection: 'row',
    gap: 8, // original value preserved
  },
});
