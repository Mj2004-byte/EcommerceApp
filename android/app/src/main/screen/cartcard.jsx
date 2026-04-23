import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {resolveProductImage} from '../../data/productImages';

const CartCard = ({item, onRemove, onIncreaseQuantity, onDecreaseQuantity}) => {
  const quantity = item.quantity || 1;
  const lineTotal = item.price * quantity;

  return (
    <View style={styles.container}>
      <Image source={resolveProductImage(item)} style={styles.coverImage} />

      <View style={styles.contentContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.price}>Rs {lineTotal}</Text>
        <View style={styles.circleSizeContainer}>
          <View style={[styles.circle, {backgroundColor: item.selectedColor || '#7049C1'}]} />
          <View style={styles.sizeCircle}>
            <Text style={styles.sizeText}>{item.selectedSize || 'M'}</Text>
          </View>
        </View>
        <View style={styles.quantityRow}>
          <TouchableOpacity style={styles.qtyButton} onPress={() => onDecreaseQuantity(item.cartId)}>
            <Text style={styles.qtyButtonText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.quantityText}>Qty {quantity}</Text>
          <TouchableOpacity style={styles.qtyButton} onPress={() => onIncreaseQuantity(item.cartId)}>
            <Text style={styles.qtyButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity onPress={() => onRemove(item.cartId)}>
        <FontAwesome name="trash" color="#F68CB5" size={24} />
      </TouchableOpacity>
    </View>
  );
};

export default CartCard;

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 10,
    alignItems: 'center',
  },
  coverImage: {
    height: 95,
    width: 75,
    borderRadius: 10,
  },
  contentContainer: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontSize: 18,
    color: '#444444',
    fontWeight: '500',
  },
  price: {
    fontSize: 16,
    color: '#797979',
    marginVertical: 8,
  },
  circle: {
    height: 24,
    width: 24,
    borderRadius: 12,
    backgroundColor: '#7049C1',
  },
  circleSizeContainer: {
    flexDirection: 'row',
    marginTop: 4,
    alignItems: 'center',
  },
  sizeCircle: {
    height: 24,
    width: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
    borderWidth: 1,
    borderColor: '#D8D8D8',
  },
  sizeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  quantityRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  qtyButton: {
    height: 26,
    width: 26,
    borderRadius: 6,
    backgroundColor: '#FFE3EC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyButtonText: {
    fontSize: 18,
    color: '#B54873',
    fontWeight: '700',
    marginTop: -2,
  },
  quantityText: {
    marginHorizontal: 10,
    fontSize: 14,
    color: '#444444',
    fontWeight: '600',
  },
});