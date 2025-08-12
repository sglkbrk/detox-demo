import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Switch, Alert ,TouchableWithoutFeedback,Keyboard,ScrollView} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);

  const handleLogin = () => {
    if (username.trim() && password.trim()) {
      navigation.replace('List');
    } else {
      Alert.alert('Hata', 'Kullanıcı adı ve şifre giriniz');
    }
  };

  return (
    <View style={styles.container}>
         <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
  
 <ScrollView testID="welcome" contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
        <Text  testID='login-title' style={styles.title}>Giriş Yap</Text>
      <TextInput
        style={styles.input}
        placeholder="Kullanıcı Adı"
        value={username}
        onChangeText={setUsername}
        testID="username-input"
      />
      <TextInput
        style={styles.input}
        placeholder="Şifre"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        testID="password-input"
      />

      <View style={styles.switchContainer}>
        <Text>Beni hatırla</Text>
        <Switch
          value={remember}
          onValueChange={setRemember}
          testID="remember-switch"
        />
      </View>

      <Button title="Giriş" onPress={handleLogin} testID="login-button" />
        </ScrollView>
      </TouchableWithoutFeedback>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 16 },
  title: { fontSize: 24, marginBottom: 16, textAlign: 'center' },
  input: { borderWidth: 1, padding: 8, marginBottom: 12, borderRadius: 5 },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16
  }
});
