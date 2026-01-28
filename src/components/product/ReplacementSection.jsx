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

const ReplacementSection = () => {
  return (
    <View
      style={[
        styles.container,
        {
          paddingHorizontal: scale(16),
          marginTop: scale(12),
        },
      ]}
    >
      {/* ===== HEADER ===== */}
      <View
        style={[
          styles.header,
          {
            gap: scale(8),
            marginBottom: scale(12),
          },
        ]}
      >
        <Image
          source={require('../../assets/icons/replace.png')}
          style={{
            width: scale(18),
            height: scale(18),
            resizeMode: 'contain',
          }}
        />
        <Text
          style={[
            styles.headerText,
            { fontSize: scale(12) },
          ]}
          allowFontScaling={false}
        >
          20 days replacement
        </Text>
      </View>

      {/* ===== TABLE HEADER ===== */}
      <View
        style={[
          styles.tableHeader,
          { marginBottom: scale(6) },
        ]}
      >
        <Text
          style={[
            styles.th,
            { fontSize: scale(10) },
          ]}
          allowFontScaling={false}
        >
          Replacement Reason
        </Text>
        <Text
          style={[
            styles.th,
            { fontSize: scale(10) },
          ]}
          allowFontScaling={false}
        >
          Replacement Period
        </Text>
        <Text
          style={[
            styles.th,
            { fontSize: scale(10) },
          ]}
          allowFontScaling={false}
        >
          Replacement Policy
        </Text>
      </View>

      <View
        style={[
          styles.divide,
          { marginTop: scale(3) },
        ]}
      />

      {/* ===== TABLE ROW ===== */}
      <View style={styles.tableRow}>
        <Text
          style={[
            styles.td,
            {
              fontSize: scale(10),
              lineHeight: scale(22),
            },
          ]}
          allowFontScaling={false}
        >
          Physical Damage,{'\n'}
          Defective, Wrong and{'\n'}
          Missing Item
        </Text>

        <Text
          style={[
            styles.td,
            {
              fontSize: scale(10),
              lineHeight: scale(22),
            },
          ]}
          allowFontScaling={false}
        >
          20 days from delivery
        </Text>

        <Text
          style={[
            styles.td,
            {
              fontSize: scale(10),
              lineHeight: scale(22),
            },
          ]}
          allowFontScaling={false}
        >
          Replacement
        </Text>
      </View>

      {/* ===== DIVIDER ===== */}
      <View
        style={[
          styles.divider,
          { marginTop: scale(12) },
        ]}
      />
    </View>
  );
};

export default ReplacementSection;

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {},

  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  headerText: {
    fontWeight: '500',
    color: '#000000',
  },

  /* Table */
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  th: {
    width: '33%',
    fontWeight: '500',
    color: '#000000',
  },

  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  td: {
    width: '33%',
    color: '#00000080',
  },

  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },

  divide: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
});
