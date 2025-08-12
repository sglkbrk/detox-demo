import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Add'> & {
  setItems: React.Dispatch<
    React.SetStateAction<{ title: string; description: string; category: string }[]>
  >;
};

export default function AddScreen({ navigation, setItems }: Props) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [category, setCategory] = useState('Genel');

  const handleAdd = () => {
    if (title.trim() && desc.trim()) {
      setItems((prev) => [...prev, { title, description: desc, category }]);
      navigation.goBack();
    } else {
      Alert.alert('Hata', 'Başlık ve açıklama zorunlu');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Yeni Kayıt Ekle</Text>

      <TextInput
        style={styles.input}
        placeholder="Başlık"
        value={title}
        onChangeText={setTitle}
        testID="title-input"
      />

      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="Açıklama"
        value={desc}
        onChangeText={setDesc}
        multiline
        testID="description-input"
      />

      <Picker
        selectedValue={category}
        onValueChange={(itemValue) => setCategory(itemValue)}
        testID="category-picker"
      >
        <Picker.Item label="Genel" value="Genel" />
        <Picker.Item label="İş" value="İş" />
        <Picker.Item label="Kişisel" value="Kişisel" />
      </Picker>

      <Button title="Kaydet" onPress={handleAdd} testID="save-button" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, marginBottom: 16, textAlign: 'center' },
  input: { borderWidth: 1, padding: 8, marginBottom: 12, borderRadius: 5 }
});
