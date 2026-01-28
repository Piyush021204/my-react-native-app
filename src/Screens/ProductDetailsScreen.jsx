import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Text,
  View,
  ImageBackground,
  StyleSheet,
  Dimensions,
} from 'react-native';

import { getProductById } from '../api/productApi';

import HeaderBar from '../components/product/HeaderBar';
import ProductImageSection from '../components/product/ProductImageSection';
import ProductInfoSection from '../components/product/ProductInfoSection';
import BottomActionBar from '../components/product/BottomActionBar';

/* ================= RESPONSIVE HELPER ================= */
const { width } = Dimensions.get('window');
const scale = (v) => (width / 375) * v;

const PRODUCT_ID = '9c9e0531-3ee5-4a42-90e6-4c8973382d91';

const ProductDetailsScreen = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    getProductById(PRODUCT_ID)
      .then(setProduct)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  if (!product) {
    return (
      <SafeAreaView style={styles.center}>
        <Text>Failed to load product</Text>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.root}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ===== TOP BACKGROUND IMAGE ===== */}
        <ImageBackground
          source={require('../assets/icons/background.jpg')}
          style={styles.topBg}
          resizeMode="cover"
        >
          <SafeAreaView>
            <HeaderBar />
            <ProductImageSection images={product.images} />
          </SafeAreaView>
        </ImageBackground>

        {/* ===== WHITE SECTION ===== */}
        <ProductInfoSection
          product={product}
          quantity={quantity}
          setQuantity={setQuantity}
        />
      </ScrollView>

      {/* ===== FIXED BOTTOM BAR ===== */}
      <BottomActionBar />
    </View>
  );
};

export default ProductDetailsScreen;

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#EAF3FB', // fallback
  },

  scrollContent: {
    paddingBottom: scale(11), // 👈 space for BottomActionBar (scaled)
  },

  topBg: {
    width: '100%',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
