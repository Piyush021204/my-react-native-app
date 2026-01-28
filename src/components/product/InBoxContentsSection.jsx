import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';

// ✅ Static dimensions (Fabric-safe)
const { width } = Dimensions.get('window');
const scale = (size) => (width / 375) * size;

const InBoxContentsSection = ({ items = [] }) => {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <View
      style={[
        styles.container,
        {
          paddingHorizontal: scale(16),
          marginTop: scale(8),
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
          source={require('../../assets/icons/box.png')}
          style={{
            width: scale(15),
            height: scale(15),
            marginRight: scale(8),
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
          In Box contents
        </Text>
      </View>

      {/* ===== CONTENT LIST ===== */}
      <View style={[styles.list, { marginBottom: scale(12) }]}>
        {items.map((item, index) => (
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

      {/* ===== DIVIDER ===== */}
      <View
        style={[
          styles.divider,
          { marginTop: scale(8) },
        ]}
      />
    </View>
  );
};

export default InBoxContentsSection;

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {},

  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  title: {
    fontWeight: '500',
    color: '#111',
  },

  list: {},

  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },

  text: {
    flex: 1,
    color: '#707070B2',
    fontWeight: '400',
  },

  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
});
