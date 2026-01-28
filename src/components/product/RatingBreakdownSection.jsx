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

const RatingBreakdownSection = ({ reviews }) => {
  if (!reviews) return null;

  const {
    avg_rating = 0,
    total_reviews = 0,
    five_star = 0,
    four_star = 0,
    three_star = 0,
    two_star = 0,
    one_star = 0,
  } = reviews;

  const getWidth = (count) => {
    if (!total_reviews) return '0%';
    return `${(count / total_reviews) * 100}%`;
  };

  const rows = [
    { label: '5', count: five_star },
    { label: '4', count: four_star },
    { label: '3', count: three_star },
    { label: '2', count: two_star },
    { label: '1', count: one_star },
  ];

  const renderStars = (rating) => {
    const filled = Math.round(rating);
    return '★★★★★'
      .split('')
      .map((_, i) => (i < filled ? '★' : '☆'))
      .join('');
  };

  return (
    <View
      style={[
        styles.wrapper,
        {
          paddingHorizontal: scale(16),
          marginTop: scale(17),
        },
      ]}
    >
      <View
        style={[
          styles.container,
          {
            paddingTop: scale(12),
            borderRadius: scale(8),
            gap: scale(16),
          },
        ]}
      >
        {/* LEFT: BREAKDOWN */}
        <View
          style={[
            styles.left,
            { gap: scale(8) },
          ]}
        >
          {rows.map((row) => (
            <View key={row.label} style={styles.row}>
              <View
                style={[
                  styles.starLabel,
                  { width: scale(32) },
                ]}
              >
                <Text
                  style={[
                    styles.starNumber,
                    {
                      fontSize: scale(14),
                      marginRight: scale(3),
                      marginLeft: scale(8),
                    },
                  ]}
                  allowFontScaling={false}
                >
                  {row.label}
                </Text>
                <Text
                  style={[
                    styles.starIcon,
                    { fontSize: scale(16) },
                  ]}
                  allowFontScaling={false}
                >
                  ★
                </Text>
              </View>

              <View
                style={[
                  styles.barBg,
                  {
                    height: scale(4),
                    borderRadius: scale(2),
                  },
                ]}
              >
                <View
                  style={[
                    styles.barFill,
                    {
                      width: getWidth(row.count),
                      height: scale(4),
                      borderRadius: scale(4),
                    },
                  ]}
                />
              </View>
            </View>
          ))}
        </View>

        {/* RIGHT: AVG */}
        <View
          style={[
            styles.right,
            { width: scale(80) },
          ]}
        >
          <Text
            style={[
              styles.avg,
              { fontSize: scale(40) },
            ]}
            allowFontScaling={false}
          >
            {avg_rating.toFixed(1)}
          </Text>

          <Text
            style={[
              styles.stars,
              {
                fontSize: scale(12),
                marginVertical: scale(2),
              },
            ]}
            allowFontScaling={false}
          >
            {renderStars(avg_rating)}
          </Text>

          <Text
            style={[
              styles.total,
              { fontSize: scale(14) },
            ]}
            allowFontScaling={false}
          >
            {total_reviews} Reviews
          </Text>
        </View>
      </View>
    </View>
  );
};

export default RatingBreakdownSection;

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  wrapper: {},

  container: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F8F8F8',
  },

  /* LEFT */
  left: {
    flex: 1,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  starLabel: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  starNumber: {
    color: '#333333',
  },

  starIcon: {
    color: '#E4A70A',
  },

  barBg: {
    flex: 1,
    backgroundColor: '#E5E7EB',
    overflow: 'hidden',
  },

  barFill: {
    backgroundColor: '#FF0448',
  },

  /* RIGHT */
  right: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  avg: {
    fontWeight: '700',
    color: '#333333',
  },

  stars: {
    color: '#FACC15',
  },

  total: {
    color: '#333333',
    fontWeight: '600',
  },
});
