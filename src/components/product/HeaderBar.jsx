import React, { useState } from 'react';
import {
  View,
  Image,
  Pressable,
  StyleSheet,
  TextInput,
  Dimensions,
} from 'react-native';

// ✅ Static dimensions (Fabric-safe)
const { width } = Dimensions.get('window');
const scale = (size) => (width / 375) * size;

const HeaderBar = () => {
  const [search, setSearch] = useState('');

  return (
    <View
      style={[
        styles.header,
        {
          marginTop: scale(40),
          paddingHorizontal: scale(15),
        },
      ]}
    >
      {/* BACK BUTTON */}
      <Pressable
        style={[
          styles.iconButton,
          {
            width: scale(45),
            height: scale(45),
          },
        ]}
      >
        <Image
          source={require('../../assets/icons/back.png')}
          style={{
            width: scale(36),
            height: scale(36),
            resizeMode: 'contain',
          }}
        />
      </Pressable>

      {/* 🔍 SEARCH BAR (FLEX-BASED) */}
      <View
        style={[
          styles.searchBar,
          {
            height: scale(46),
            borderRadius: scale(9.83),
            marginHorizontal: scale(12),
            paddingHorizontal: scale(16),
            flex: 1, // ✅ KEY FIX
          },
        ]}
      >
        <TextInput
          value={search}
          onChangeText={setSearch}
          style={[
            styles.input,
            { fontSize: scale(14) },
          ]}
          placeholderTextColor="#999"
          allowFontScaling={false}
        />
        <Image
          source={require('../../assets/icons/search.png')}
          style={{
            width: scale(23.59),
            height: scale(23.59),
            tintColor: '#000',
          }}
        />
      </View>

      {/* CART BUTTON */}
      <Pressable
        style={[
          styles.iconButton,
          {
            width: scale(45),
            height: scale(45),
          },
        ]}
      >
        <View
          style={[
            styles.cartContainer,
            {
              width: scale(45),
              height: scale(45),
              borderRadius: scale(9.83),
            },
          ]}
        >
          <Image
            source={require('../../assets/icons/cart.png')}
            style={{
              width: scale(23.59),
              height: scale(23.59),
              tintColor: '#FFF',
            }}
          />
        </View>
      </Pressable>
    </View>
  );
};

export default HeaderBar;

/* ================= STYLES ================= */
const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },

  iconButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  searchBar: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
  },

  input: {
    flex: 1,
    color: '#000',
  },

  cartContainer: {
    backgroundColor: '#FF0448',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
});
