import React from 'react';
import {Alert, FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {SafeAreaView} from 'react-native-safe-area-context';

import Header from '../../components/Header';
import CartCard from './cartcard';
import {useCart} from '../../context/CartContext';

const shippingCost = 100;

const CartScreen = () => {
  const {cartItems, removeFromCart, increaseCartItemQuantity, decreaseCartItemQuantity, clearCart} =
    useCart();
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
  const grandTotal = subtotal + (cartItems.length ? shippingCost : 0);
  const totalQuantity = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);

  const handleCheckout = () => {
    if (!cartItems.length) {
      return;
    }

    Alert.alert('Order placed', `Items: ${totalQuantity}\nTotal: Rs ${grandTotal}`, [
      {
        text: 'OK',
        onPress: clearCart,
      },
    ]);
  };

  return (
    <LinearGradient colors={['#FDF0F3', '#FFFBFC']} style={styles.container}>
      <SafeAreaView style={styles.container}>
        <View style={styles.headerWrap}>
          <Header isCart />
        </View>

        <FlatList
          data={cartItems}
          keyExtractor={item => item.cartId}
          renderItem={({item}) => (
            <CartCard
              item={item}
              onRemove={removeFromCart}
              onIncreaseQuantity={increaseCartItemQuantity}
              onDecreaseQuantity={decreaseCartItemQuantity}
            />
          )}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              Your cart is empty. Add products from Product Details screen.
            </Text>
          }
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />

        <View style={styles.priceContainer}>
          <View style={styles.priceAndTitle}>
            <Text style={styles.text}>Subtotal</Text>
            <Text style={styles.text}>Rs {subtotal}</Text>
          </View>
          <View style={styles.priceAndTitle}>
            <Text style={styles.text}>Shipping</Text>
            <Text style={styles.text}>Rs {cartItems.length ? shippingCost : 0}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.priceAndTitle}>
            <Text style={styles.grandTotalText}>Grand Total</Text>
            <Text style={styles.grandTotalText}>Rs {grandTotal}</Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.checkoutContainer, !cartItems.length && styles.checkoutDisabled]}
          disabled={!cartItems.length}
          onPress={handleCheckout}>
          <Text style={styles.checkoutText}>Checkout</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerWrap: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 8,
    flexGrow: 1,
  },
  emptyText: {
    textAlign: 'center',
    color: '#696969',
    marginTop: 20,
    fontSize: 15,
  },
  priceContainer: {
    marginTop: 6,
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
  },
  priceAndTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  divider: {
    borderWidth: 0.6,
    borderColor: '#C0C0C0',
    marginVertical: 10,
  },
  text: {
    fontSize: 16,
    color: '#555555',
  },
  grandTotalText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212121',
  },
  checkoutContainer: {
    backgroundColor: '#E96E6E',
    margin: 16,
    borderRadius: 12,
  },
  checkoutDisabled: {
    opacity: 0.45,
  },
  checkoutText: {
    color: '#FFFFFF',
    fontSize: 22,
    textAlign: 'center',
    paddingVertical: 10,
    fontWeight: '600',
  },
});