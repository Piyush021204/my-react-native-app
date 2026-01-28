import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';

/* ================= RESPONSIVE HELPER ================= */
const { width } = Dimensions.get('window');
const scale = (v) => (width / 375) * v;

const UsabilitySection = ({ items = [] }) => {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <View
      style={[
        styles.container,
        {
          paddingHorizontal: scale(16),
          marginBottom: scale(16),
        },
      ]}
    >
      {/* ===== HEADER ===== */}
      <View
        style={[
          styles.header,
          {
            marginBottom: scale(5),
            marginTop: scale(7),
          },
        ]}
      >
        <Image
          source={require('../../assets/icons/userlogo.png')}
          style={{
            width: scale(14),
            height: scale(14),
            marginRight: scale(6),
            resizeMode: 'contain',
          }}
        />
        <Text
          style={[
            styles.title,
            { fontSize: scale(12) },
          ]}
          allowFontScaling={false}
        >
          Usability
        </Text>
      </View>

      {/* ===== CHIPS ===== */}
      <View
        style={[
          styles.chipsRow,
          { gap: scale(5) },
        ]}
      >
        {items.map((item, index) => (
          <View key={index} style={styles.chip}>
            <Text
              style={[
                styles.chipText,
                {
                  fontSize: scale(10),
                  lineHeight: scale(15),
                },
              ]}
              allowFontScaling={false}
            >
              {item}
            </Text>
          </View>
        ))}
      </View>

      {/* ===== DIVIDER ===== */}
      <View
        style={[
          styles.divider,
          { marginTop: scale(16) },
        ]}
      />
    </View>
  );
};

export default UsabilitySection;

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {},

  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  title: {
    color: '#000000',
    fontWeight: '500',
  },

  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  chip: {},

  chipText: {
    color: '#707070B2',
    fontWeight: '400',
  },

  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
});
