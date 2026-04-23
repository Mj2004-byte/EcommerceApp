import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {resolveProductImage} from '../data/productImages';

const ProductCard = ({item, handleLiked, handleAddToCart}) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate('PRODUCT_DETAILS', {item})}
      style={styles.container}>
      <Image source={resolveProductImage(item)} style={styles.coverImage} />

      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.price}>Rs {item.price}</Text>
        <TouchableOpacity style={styles.addButton} onPress={() => handleAddToCart(item)}>
          <Text style={styles.addButtonText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={() => handleLiked(item.id)}
        style={styles.likeContainer}>
        <AntDesign
          name={item.isLiked ? 'heart' : 'hearto'}
          size={20}
          color="#E55B58"
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  container: {
    width: '47%',
    marginTop: 10,
    marginHorizontal: '1.5%',
    position: 'relative',
  },
  coverImage: {
    height: 220,
    borderRadius: 16,
    width: '100%',
    marginBottom: 8,
  },
  content: {
    paddingLeft: 4,
  },
  title: {
    fontSize: 16,
    color: '#444444',
    fontWeight: '600',
  },
  price: {
    fontSize: 16,
    color: '#9C9C9C',
    fontWeight: '600',
    marginTop: 2,
  },
  likeContainer: {
    height: 34,
    width: 34,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 17,
    position: 'absolute',
    top: 10,
    right: 10,
  },
  addButton: {
    marginTop: 8,
    alignSelf: 'flex-start',
    backgroundColor: '#E96E6E',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});