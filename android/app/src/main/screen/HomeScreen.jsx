import React, {useMemo, useState} from 'react';
import {
  Alert,
  FlatList,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  ToastAndroid,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Fontisto from 'react-native-vector-icons/Fontisto';

import Header from '../../components/Header';
import Category from '../../components/category';
import ProductCard from '../../components/productCard';
import productsData from '../../data/data.json';
import {useCart} from '../../context/CartContext';

const categories = ['All', 'Trending Now', 'New', 'Mens', 'Womens'];

const HomeScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchText, setSearchText] = useState('');
  const [products, setProducts] = useState(
    productsData.products.map(item => ({...item, isLiked: false})),
  );
  const {addToCart} = useCart();

  const filteredProducts = useMemo(() => {
    return products.filter(item => {
      const categoryMatch =
        selectedCategory === 'All' ||
        item.category.toLowerCase() === selectedCategory.toLowerCase();
      const searchMatch = item.title
        .toLowerCase()
        .includes(searchText.toLowerCase().trim());
      return categoryMatch && searchMatch;
    });
  }, [products, searchText, selectedCategory]);

  const handleLiked = productId => {
    setProducts(prev =>
      prev.map(item =>
        item.id === productId ? {...item, isLiked: !item.isLiked} : item,
      ),
    );
  };

  const handleAddToCart = item => {
    addToCart({
      ...item,
      selectedSize: 'M',
      selectedColor: '#91A1B0',
    });
    if (Platform.OS === 'android') {
      ToastAndroid.show('Added to cart', ToastAndroid.SHORT);
    } else {
      Alert.alert('Success', 'Added to cart');
    }
  };

  return (
    <LinearGradient colors={['#FDF0F3', '#FFFBFC']} style={styles.linearGradient}>
      <SafeAreaView style={styles.container}>
        <Header />
        <Text style={styles.matchText}>Match your style</Text>

        <View style={styles.inputContainer}>
          <View style={styles.iconContainer}>
            <Fontisto name="search" size={20} color="#C0C0C0" />
          </View>
          <TextInput
            style={styles.textInput}
            placeholder="Search products"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        <FlatList
          data={categories}
          renderItem={({item}) => (
            <Category
              item={item}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
            />
          )}
          keyExtractor={item => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        />

        <FlatList
          data={filteredProducts}
          renderItem={({item}) => (
            <ProductCard item={item} handleLiked={handleLiked} handleAddToCart={handleAddToCart} />
          )}
          keyExtractor={item => item.id.toString()}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.productList}
        />
      </SafeAreaView>
    </LinearGradient>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  linearGradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  matchText: {
    fontSize: 28,
    color: '#000000',
    marginTop: 16,
    fontWeight: '700',
  },
  iconContainer: {
    marginHorizontal: 12,
  },
  inputContainer: {
    backgroundColor: '#FFFFFF',
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    marginVertical: 12,
  },
  textInput: {
    flex: 1,
  },
  categoryList: {
    paddingBottom: 8,
  },
  productList: {
    paddingBottom: 120,
  },
});