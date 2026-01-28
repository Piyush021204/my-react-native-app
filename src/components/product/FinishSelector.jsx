import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Dimensions,
} from 'react-native';

// ✅ Static dimensions (Fabric-safe)
const { width } = Dimensions.get('window');
const scale = (size) => (width / 375) * size;

const FinishSelector = ({ finishes = [], selected, onSelect }) => {
  if (!Array.isArray(finishes) || finishes.length === 0) {
    return null;
  }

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
      {/* ===== TITLE ===== */}
      <Text
        style={[
          styles.title,
          { fontSize: scale(10), marginBottom: scale(10) },
        ]}
        allowFontScaling={false}
      >
        Finish:{' '}
        <Text style={styles.value}>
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
        {finishes.map((item) => {
          const isActive = item === selected;

          return (
            <Pressable
              key={item}
              onPress={() => onSelect(item)}
              style={[
                styles.option,
                {
                  paddingHorizontal: scale(16),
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
          { marginTop: scale(16) },
        ]}
      />
    </View>
  );
};

export default FinishSelector;

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {},

  title: {
    color: '#555',
  },

  value: {
    fontWeight: '500',
    color: '#555',
  },

  optionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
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
  },

  optionTextActive: {
    color: '#111',
    fontWeight: '600',
  },

  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
});
