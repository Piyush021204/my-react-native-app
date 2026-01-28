import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';

/* ================= RESPONSIVE HELPER ================= */
const { width } = Dimensions.get('window');
const scale = (v) => (width / 375) * v;

const parseSetString = (raw) => {
  if (!raw || typeof raw !== 'string') return '';
  return raw.replace(/[{}"]/g, '').trim();
};

const TopSpecsSection = ({ variant }) => {
  if (!variant) return null;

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
      {/* ===== TITLE ===== */}
      <Text
        style={[
          styles.title,
          {
            fontSize: scale(12),
            marginBottom: scale(12),
          },
        ]}
        allowFontScaling={false}
      >
        Top Highlights
      </Text>

      {/* ===== CONTENT ===== */}
      <View style={styles.row}>
        {/* LEFT COLUMN */}
        <View style={styles.column}>
          <Spec label="Alloy Type" value={parseSetString(variant.alloy)} />
          <Spec
            label="Weight Capacity"
            value={`${variant.attributes?.[0]?.weight_capacity || ''}`}
          />
        </View>

        {/* RIGHT COLUMN */}
        <View style={styles.column}>
          <Spec label="Alloy Grade" value={variant.grade} />
          <Spec
            label="Thickness"
            value={`${variant.attributes?.[0]?.thickness || ''}`}
          />
        </View>
      </View>

      <View
        style={[
          styles.divider,
          { marginTop: scale(3) },
        ]}
      />
    </View>
  );
};

const Spec = ({ label, value }) => {
  if (!value) return null;

  return (
    <View
      style={[
        styles.specBlock,
        { marginBottom: scale(16) },
      ]}
    >
      <Text
        style={[
          styles.label,
          {
            fontSize: scale(10),
            marginBottom: scale(2),
          },
        ]}
        allowFontScaling={false}
      >
        {label}
      </Text>
      <Text
        style={[
          styles.value,
          { fontSize: scale(12) },
        ]}
        allowFontScaling={false}
      >
        {value}
      </Text>
    </View>
  );
};

export default TopSpecsSection;

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {},

  title: {
    fontWeight: '500',
    color: '#707070',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  column: {
    flex: 1,
  },

  specBlock: {},

  label: {
    color: '#000000',
    fontWeight: '700',
  },

  value: {
    fontWeight: '400',
    color: '#707070',
  },

  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
});
