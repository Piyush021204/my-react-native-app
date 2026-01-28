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

const ColourSelector = ({ colours = [], selected, onSelect }) => {
  if (!Array.isArray(colours) || colours.length === 0) {
    return null;
  }

  return (
    <View style={[styles.container, { paddingHorizontal: scale(16) }]}>
      {/* ===== TITLE ===== */}
      <Text
        style={[styles.title, { fontSize: scale(10) }]}
        allowFontScaling={false}
      >
        Color:{' '}
        <Text style={styles.value}>
          {selected}
        </Text>
      </Text>

      {/* ===== PILL BACKGROUND ===== */}
      <View
        style={[
          styles.pill,
          {
            padding: scale(8),
            borderRadius: scale(30),
            gap: scale(9),
          },
        ]}
      >
        {colours.map((item) => {
          const isActive = item === selected;

          return (
            <Pressable
              key={item}
              onPress={() => onSelect(item)}
              style={[
                styles.colorWrapper,
                {
                  width: scale(28),
                  height: scale(28),
                  borderRadius: scale(12),
                },
                isActive && styles.activeWrapper,
              ]}
            >
              <View
                style={[
                  styles.colorDot,
                  {
                    width: scale(24),
                    height: scale(24),
                    borderRadius: scale(12),
                    backgroundColor: getColour(item),
                  },
                ]}
              />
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

export default ColourSelector;

/* ================= COLOR MAP ================= */
const getColour = (name = '') => {
  const map = {
    black: '#000000',
    grey: '#6B7280',
    gray: '#6B7280',
    brown: '#8B5A2B',
    white: '#FFFFFF',
    steel: '#9CA3AF',
  };

  return map[name.toLowerCase()] || '#9CA3AF';
};

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },

  title: {
    color: '#555',
    marginBottom: 10,
    fontWeight: '500',
  },

  value: {
    fontWeight: '500',
    color: '#555',
  },

  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EDF6F9',
    alignSelf: 'flex-start',
  },

  colorWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  activeWrapper: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
    elevation: 5,
  },

  colorDot: {},

  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
});
