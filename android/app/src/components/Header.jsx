import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';

const Header = ({isCart = false}) => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => navigation.navigate('Home')}
        style={styles.iconContainer}>
        {isCart ? (
          <Icon name="chevron-back" color="#E96E6E" size={24} />
        ) : (
          <Image
            source={require('../Assests/icon.png')}
            style={styles.appIcon}
            resizeMode="contain"
          />
        )}
      </TouchableOpacity>

      {isCart ? <Text style={styles.myCart}>My Cart</Text> : <View />}

      <Image source={require('../Assests/am.png')} style={styles.avatar} />
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconContainer: {
    height: 44,
    width: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  appIcon: {
    height: 28,
    width: 28,
  },
  avatar: {
    height: 44,
    width: 44,
    borderRadius: 22,
  },
  myCart: {
    fontSize: 24,
    color: '#000000',
    fontWeight: '600',
  },
});