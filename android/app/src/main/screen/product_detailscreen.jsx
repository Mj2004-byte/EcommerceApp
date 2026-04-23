import React, {useState} from 'react';
import {
  Alert,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {SafeAreaView} from 'react-native-safe-area-context';

import Header from '../../components/Header';
import {resolveProductImage} from '../../data/productImages';
import {useCart} from '../../context/CartContext';

const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
const colorArray = ['#91A1B0', '#B11D1D', '#1F44A3', '#9F632A', '#1D752B', '#000000'];

const ProductDetailScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const {item} = route.params;
  const [selectedColor, setSelectedColor] = useState(colorArray[0]);
  const [selectedSize, setSelectedSize] = useState(sizes[1]);
  const {addToCart} = useCart();

  return (
    <LinearGradient colors={['#FDF0F3', '#FFFBFC']} style={styles.container}>
      <SafeAreaView style={styles.container}>
        <View style={styles.contentWrapper}>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollBody}>
            <View style={styles.headerContainer}>
              <Header />
            </View>

            <Image source={resolveProductImage(item)} style={styles.coverImage} />

            <View style={styles.contentContainer}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.price}>Rs {item.price}</Text>
            </View>

            <Text style={[styles.title, styles.sectionText]}>Size</Text>
            <View style={styles.sizeContainer}>
              {sizes.map(size => (
                <TouchableOpacity
                  key={size}
                  style={styles.sizeValueContainer}
                  onPress={() => setSelectedSize(size)}>
                  <Text style={[styles.sizeValue, selectedSize === size && styles.activeText]}>
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={[styles.title, styles.sectionText]}>Color</Text>
            <View style={styles.colorContainer}>
              {colorArray.map(color => (
                <TouchableOpacity
                  key={color}
                  onPress={() => setSelectedColor(color)}
                  style={[
                    styles.circleBorder,
                    selectedColor === color && {borderColor: color, borderWidth: 2},
                  ]}>
                  <View style={[styles.circle, {backgroundColor: color}]} />
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              addToCart({
                ...item,
                selectedColor,
                selectedSize,
              });
              if (Platform.OS === 'android') {
                ToastAndroid.show('Added to cart', ToastAndroid.SHORT);
              } else {
                Alert.alert('Success', 'Added to cart');
              }
              navigation.getParent()?.navigate('Cart');
            }}>
            <Text style={styles.buttonText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default ProductDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentWrapper: {
    flex: 1,
    justifyContent: 'space-between',
  },
  scrollBody: {
    paddingBottom: 16,
  },
  headerContainer: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  coverImage: {
    height: 360,
    marginHorizontal: 16,
    borderRadius: 20,
    marginTop: 12,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginTop: 18,
  },
  title: {
    fontSize: 20,
    color: '#444444',
    fontWeight: '500',
  },
  price: {
    color: '#4D4C4C',
    fontSize: 20,
    fontWeight: '600',
  },
  sectionText: {
    marginHorizontal: 20,
    marginTop: 18,
  },
  sizeContainer: {
    flexDirection: 'row',
    marginHorizontal: 15,
    marginTop: 6,
  },
  sizeValueContainer: {
    height: 36,
    width: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
  },
  sizeValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#444444',
  },
  activeText: {
    color: '#E55B58',
  },
  colorContainer: {
    flexDirection: 'row',
    marginHorizontal: 15,
    alignItems: 'center',
    marginTop: 8,
  },
  circle: {
    height: 30,
    width: 30,
    borderRadius: 15,
  },
  circleBorder: {
    height: 42,
    borderRadius: 21,
    marginHorizontal: 5,
    width: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: '#E96E6E',
    padding: 12,
    marginHorizontal: 20,
    marginTop: 12,
    marginBottom: 14,
    borderRadius: 20,
  },
  buttonText: {
    fontSize: 22,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
  },
});