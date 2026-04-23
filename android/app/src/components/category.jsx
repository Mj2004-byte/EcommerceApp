import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';

const Category = ({item, selectedCategory, setSelectedCategory}) => {
  const isSelected = selectedCategory === item;

  return (
    <TouchableOpacity onPress={() => setSelectedCategory(item)}>
      <Text style={[styles.categoryText, isSelected && styles.selectedCategoryText]}>
        {item}
      </Text>
    </TouchableOpacity>
  );
};

export default Category;

const styles = StyleSheet.create({
  categoryText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#938f8f',
    backgroundColor: '#DFDCDC',
    textAlign: 'center',
    borderRadius: 20,
    marginHorizontal: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  selectedCategoryText: {
    color: '#FFFFFF',
    backgroundColor: '#E96E6E',
  },
});