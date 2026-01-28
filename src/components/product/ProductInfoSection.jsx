import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';

import WeightCapacitySelector from './WeightCapacitySelector';
import ColourSelector from './ColourSelector';
import FinishSelector from './FinishSelector';
import AboutProductSection from './AboutProductSection';
import InBoxContentsSection from './InBoxContentsSection';
import UsabilitySection from './UsabilitySection';
import TopSpecsSection from './TopSpecsSection';
import InStockSection from './InStockSection';
import EstimatedPriceSection from './EstimatedPriceSection';
import ReplacementSection from './ReplacementSection';
import RatingBreakdownSection from './RatingBreakdownSection';

/* ================= RESPONSIVE HELPERS ================= */
const { width } = Dimensions.get('window');
const scale = (v) => (width / 375) * v;

/* ================= COMPONENT ================= */
const ProductInfoSection = ({ product, quantity, setQuantity }) => {
  const variants = product?.variants || [];

  /* ================= STATE ================= */
  const [selectedWeight, setSelectedWeight] = useState(null);
  const [selectedColour, setSelectedColour] = useState(null);
  const [selectedFinish, setSelectedFinish] = useState(null);

  /* ================= AVAILABLE OPTIONS ================= */
  const availableWeights = useMemo(() => {
    return [...new Set(variants.map(v => v.attributes[0].weight_capacity))];
  }, [variants]);

  const availableColours = useMemo(() => {
    if (!selectedWeight) return [];
    return [
      ...new Set(
        variants
          .filter(v => v.attributes[0].weight_capacity === selectedWeight)
          .map(v => v.attributes[0].colour)
      ),
    ];
  }, [variants, selectedWeight]);

  const availableFinishes = useMemo(() => {
    if (!selectedWeight || !selectedColour) return [];
    return [
      ...new Set(
        variants
          .filter(
            v =>
              v.attributes[0].weight_capacity === selectedWeight &&
              v.attributes[0].colour === selectedColour
          )
          .map(v => v.attributes[0].finish)
      ),
    ];
  }, [variants, selectedWeight, selectedColour]);

  /* ================= DEFAULT SELECTIONS ================= */
 useEffect(() => {
  if (!variants.length) return;

  const weight =
    selectedWeight ?? variants[0].attributes[0].weight_capacity;

  const colours = variants
    .filter(v => v.attributes[0].weight_capacity === weight)
    .map(v => v.attributes[0].colour);

  const colour =
    colours.includes(selectedColour) ? selectedColour : colours[0];

  const finishes = variants
    .filter(
      v =>
        v.attributes[0].weight_capacity === weight &&
        v.attributes[0].colour === colour
    )
    .map(v => v.attributes[0].finish);

  const finish =
    finishes.includes(selectedFinish) ? selectedFinish : finishes[0];

  setSelectedWeight(weight);
  setSelectedColour(colour);
  setSelectedFinish(finish);
}, [variants, selectedWeight, selectedColour, selectedFinish]);

  /* ================= SELECTED VARIANT ================= */
  const selectedVariant = useMemo(() => {
    return variants.find(v => {
      const a = v.attributes[0];
      return (
        a.weight_capacity === selectedWeight &&
        a.colour === selectedColour &&
        a.finish === selectedFinish
      );
    });
  }, [variants, selectedWeight, selectedColour, selectedFinish]);

  /* ================= HELPERS ================= */
  const renderStars = (rating) => '⭐'.repeat(Math.floor(rating || 0));

  const parseInBoxContent = (raw) => {
    if (!raw) return [];
    return raw
      .replace(/^{|}$/g, '')
      .replace(/"/g, '')
      .split(',')
      .map(item => {
        const [name, qty] = item.split('-');
        const q = qty?.match(/\d+/)?.[0] || 1;
        return `${q}x ${name.trim()}`;
      });
  };

  const parseUsability = (raw) => {
    if (!raw) return [];
    return raw
      .replace(/^{|}$/g, '')
      .replace(/"/g, '')
      .split(',')
      .map(i => i.trim());
  };

  /* ================= UI ================= */
  return (
    <View style={styles.whiteSection}>
      {/* ===== BRAND ===== */}
      <View style={styles.brandRow}>
        <View style={styles.brandLeft}>
          <View style={styles.brandLogoWrapper}>
            <Image
              source={{ uri: product.brand_image }}
              style={styles.brandLogo}
            />
          </View>

          <View>
            <Text style={styles.brandName}>{product.brand}</Text>
            <Text style={styles.visitStore}>Visit the store</Text>
          </View>
        </View>
      </View>

      {/* ===== PRODUCT HEADER ===== */}
      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.name}>{product.product_name}</Text>

          <View style={styles.qty}>
            <Pressable onPress={() => quantity > 1 && setQuantity(quantity - 1)}>
              <Text style={styles.qtyButton}>−</Text>
            </Pressable>
            <Text style={styles.qtyValue}>{quantity}</Text>
            <Pressable onPress={() => setQuantity(quantity + 1)}>
              <Text style={styles.qtyButton}>+</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.code}>{product.product_code}</Text>
        <Text style={styles.rating}>
          {renderStars(product.reviews.avg_rating)} ({product.reviews.total_reviews} Reviews)
        </Text>
      </View>

      {/* ===== SELECTORS ===== */}
   {/* ===== SELECTORS ===== */}
<WeightCapacitySelector
  capacities={availableWeights}
  selected={selectedWeight}
  onSelect={setSelectedWeight}
/>

{availableColours.length > 0 && (
  <ColourSelector
    colours={availableColours}
    selected={selectedColour}
    onSelect={setSelectedColour}
  />
)}

{availableFinishes.length > 0 && (
  <FinishSelector
    finishes={availableFinishes}
    selected={selectedFinish}
    onSelect={setSelectedFinish}
  />
)}


      {/* ===== VARIANT UI ===== */}
      {selectedVariant && (
        <>
          <AboutProductSection
            highlights={product.highlights}
            description={product.description}
          />

          <InBoxContentsSection
            items={parseInBoxContent(selectedVariant.in_box_content)}
          />

          <UsabilitySection
            items={parseUsability(selectedVariant.usability)}
          />

          <TopSpecsSection variant={selectedVariant} />

          <InStockSection
            status={selectedVariant.status}
            mrp={selectedVariant.mrp}
            quantity={quantity}
          />

          <EstimatedPriceSection
            mrp={selectedVariant.mrp}
            quantity={quantity}
          />

          <ReplacementSection />

          <RatingBreakdownSection reviews={product.reviews} />
        </>
      )}
    </View>
  );
};

export default ProductInfoSection;

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  whiteSection: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: scale(40),
    borderTopRightRadius: scale(40),
    marginTop: -scale(46),
    paddingTop: scale(25),
    paddingBottom: scale(40),
  },

  card: {
    padding: scale(16),
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  name: {
    fontSize: scale(16),
    fontFamily: 'Lufga-SemiBold',
  },

  qty: {
    width: scale(70),
    height: scale(34),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EEEEEE',
    borderRadius: scale(50),
    paddingHorizontal: scale(10),
  },

  qtyButton: {
    color: '#FF0448',
    fontSize: scale(18),
    fontWeight: '700',
  },

  qtyValue: {
    fontSize: scale(14),
    fontWeight: '600',
    color: '#111',
  },

  code: {
    color: '#777',
    fontSize: scale(12),
  },

  rating: {
    marginTop: scale(6),
    fontSize: scale(12),
  },

  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(16),
    marginBottom: scale(12),
  },

  brandLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  brandLogoWrapper: {
    width: scale(34),
    height: scale(34),
    borderRadius: scale(17),
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: scale(8),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: scale(4) },
    shadowOpacity: 0.25,
    shadowRadius: scale(4),
    elevation: 4,
  },

  brandLogo: {
    width: scale(25),
    height: scale(22),
    resizeMode: 'contain',
  },

  brandName: {
    fontSize: scale(12),
    fontWeight: '700',
    color: '#111',
    fontFamily: 'Helvetica Neue',
  
  },

  visitStore: {
    fontSize: scale(10),
    color: '#2563EB',
    fontWeight: '500',
  },
});
