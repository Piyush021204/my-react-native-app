import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Dimensions,
} from 'react-native';

/* ================= RESPONSIVE HELPER ================= */
const { width } = Dimensions.get('window');
const scale = (v) => (width / 375) * v;

const WeightCapacitySelector = ({ capacities = [], selected, onSelect }) => {
  if (!capacities.length) return null;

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
      {/* ===== HEADING ===== */}
      <Text
        style={[
          styles.title,
          {
            fontSize: scale(13),
            marginBottom: scale(10),
          },
        ]}
        allowFontScaling={false}
      >
        Weight Capacity:{' '}
        <Text
          style={[
            styles.value,
            { fontSize: scale(10) },
          ]}
          allowFontScaling={false}
        >
          {selected}
        </Text>
      </Text>

      {/* ===== OPTIONS ===== */}
      <View
        style={[
          styles.optionsRow,
          { gap: scale(10) },
        ]}
      >
        {capacities.map((item) => {
          const isActive = item === selected;

          return (
            <Pressable
              key={item}
              onPress={() => onSelect(item)}
              style={[
                styles.option,
                {
                  width: scale(41.54),
                  height: scale(40),
                  borderRadius: scale(8),
                },
                isActive && styles.optionActive,
              ]}
            >
              <Text
                style={[
                  styles.optionText,
                  { fontSize: scale(14) },
                  isActive && styles.optionTextActive,
                ]}
                allowFontScaling={false}
              >
                {item}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* ===== DIVIDER ===== */}
      <View
        style={[
          styles.divider,
          {
            marginVertical: scale(10),
            marginTop: scale(6),
          },
        ]}
      />
    </View>
  );
};

export default WeightCapacitySelector;

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {},

  title: {
    color: '#555',
  },

  value: {
    color: '#111',
  },

  optionsRow: {
    flexDirection: 'row',
  },

  option: {
    borderWidth: 1,
    borderColor: '#DDD',
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  optionActive: {
    borderColor: '#111',
    backgroundColor: '#F3F3F3',
  },

  optionText: {
    color: '#555',
    fontWeight: '400',
  },

  optionTextActive: {
    color: '#111',
    fontWeight: '700',
  },

  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
});
