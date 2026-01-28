import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';

// ✅ STATIC dimensions (Fabric-safe)
const { width } = Dimensions.get('window');

// 🔹 Responsive scale helper
const scale = (size) => (width / 375) * size;

const AboutProductSection = ({ highlights = [], description }) => {
  if (
    (!Array.isArray(highlights) || highlights.length === 0) &&
    !description
  ) {
    return null;
  }

  return (
    <View style={[styles.container, { paddingHorizontal: scale(16) }]}>
      {/* ===== TITLE ===== */}
      <View style={styles.titleRow}>
        <Image
          source={require('../../assets/icons/info.png')}
          style={{
            width: scale(17),
            height: scale(17),
            marginRight: scale(5),
            resizeMode: 'contain',
          }}
        />
        <Text
          style={[styles.title, { fontSize: scale(12) }]}
          allowFontScaling={false}
        >
          About this product
        </Text>
      </View>

      {/* ===== HIGHLIGHTS ===== */}
      {Array.isArray(highlights) && highlights.length > 0 && (
        <View style={[styles.list, { gap: scale(3) }]}>
          {highlights.map((item, index) => (
            <View key={index} style={styles.listItem}>
              <Text
                style={[
                  styles.text,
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
      )}

      {/* ===== DESCRIPTION ===== */}
      {description && (
        <Text
          style={[
            styles.description,
            {
              fontSize: scale(10),
              lineHeight: scale(15),
              marginTop: scale(4),
            },
          ]}
          allowFontScaling={false}
        >
          {description}
        </Text>
      )}

      {/* ===== DIVIDER ===== */}
      <View style={[styles.divider, { marginTop: scale(8) }]} />
    </View>
  );
};

export default AboutProductSection;

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    paddingTop: 8,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },

  title: {
    fontWeight: '500',
    color: '#111',
  },

  list: {
    marginBottom: 12,
  },

  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  text: {
    flex: 1,
    color: '#707070B2',
  },

  description: {
    color: '#707070B2',
    marginBottom: 12,
  },

  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
});
