import React, { useEffect, useCallback, useState } from 'react';
import { View, FlatList, StyleSheet, ActivityIndicator, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchProducts, setSearchQuery } from '../store/slices/productSlice';
import { ProductCard } from '../components/ProductCard';
import { SearchBar } from '../components/SearchBar';
import { HomeScreenNavigationProp } from '../navigation/types';

export const HomeScreen = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { items, loading, page, hasMore, searchQuery, error } = useAppSelector((state) => state.products);
  
  const [localSearch, setLocalSearch] = useState(searchQuery);

  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchProducts({ page: 0, query: searchQuery }));
    }
  }, [dispatch]);

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      dispatch(fetchProducts({ page: page + 1, query: searchQuery }));
    }
  };

  const handleSearch = () => {
    dispatch(setSearchQuery(localSearch));
    dispatch(fetchProducts({ page: 0, query: localSearch }));
  };

  const renderFooter = () => {
    if (!loading) return null;
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  };

  const navigateToDetails = useCallback((product: any) => {
    navigation.navigate('Details', { product });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <SearchBar 
        value={localSearch}
        onChangeText={setLocalSearch}
        onSubmit={handleSearch}
      />
      {error && <Text style={styles.errorText}>Error: {error}</Text>}
      <FlatList
        data={items}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard product={item} onPress={() => navigateToDetails(item)} />
        )}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  listContent: {
    paddingBottom: 20,
    paddingTop: 8,
  },
  loader: {
    marginVertical: 16,
    alignItems: 'center',
  },
  errorText: {
    color: 'red',
    padding: 12,
    textAlign: 'center',
  }
});
