import React, { useState } from 'react';
import { View, Text, Button, FlatList, StyleSheet, TextInput } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'List'> & {
  items: { title: string; description: string; category: string }[];
};

export default function ListScreen({ navigation, items }: Props) {
  const [search, setSearch] = useState('');

  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kayıtlar</Text>

      <TextInput
        style={styles.input}
        placeholder="Ara..."
        value={search}
        onChangeText={setSearch}
        testID="search-input"
      />

     <FlatList
  data={filteredItems}
  keyExtractor={(_, index) => index.toString()}
  renderItem={({ item }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardDesc}>{item.description}</Text>
      <Text style={styles.cardCategory}>{item.category}</Text>
    </View>
  )}
  ListEmptyComponent={<Text>Kayıt yok</Text>}
/>

      <Button
        title="Yeni Ekle"
        onPress={() => navigation.navigate('Add')}
        testID="go-add-button"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, marginBottom: 16 },
  input: { borderWidth: 1, padding: 8, marginBottom: 16, borderRadius: 5 },

  card: {
    backgroundColor: '#fff',
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4
  },
  cardDesc: {
    fontSize: 14,
    color: '#555',
    marginBottom: 6
  },
  cardCategory: {
    fontSize: 12,
    fontStyle: 'italic',
    color: '#999'
  }
});

