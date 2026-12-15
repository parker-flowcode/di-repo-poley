import { useState } from 'react';
import {
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { router } from 'expo-router';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const { width } = useWindowDimensions();
  const isWide = width >= 700;

  const handleRegister = () => {
    Keyboard.dismiss();
    if (!name.trim() || !email.trim() || !password.trim() || !repeatPassword.trim()) {
      Alert.alert('Campos obligatorios', 'Completa todos los datos.');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('Email incorrecto', 'Introduce una dirección de correo válida.');
      return;
    }

    if (password !== repeatPassword) {
      Alert.alert('Contraseña diferente', 'Las contraseñas no coinciden.');
      return;
    }

    Alert.alert('Registro correcto', `Bienvenido, ${name}`, [
      { text: 'Ir al login', onPress: () => router.replace('/') },
    ]);
  };

  return (
    <Pressable style={styles.screen} onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={[styles.scroll, isWide && styles.scrollWide]}
          keyboardShouldPersistTaps="handled"
        >
          <View style={[styles.card, isWide && styles.cardWide]}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>◆</Text>
            </View>
            <Text style={styles.appName}>ERIK APP</Text>
            <Text style={styles.title}>Crear cuenta</Text>

            <View style={styles.form}>
              <Text style={styles.label}>Nombre</Text>
              <TextInput
                autoCapitalize="words"
                onChangeText={setName}
                placeholder="Tu nombre"
                placeholderTextColor="#a9b0ba"
                style={styles.input}
                value={name}
              />

              <Text style={styles.label}>Usuario / Email</Text>
              <TextInput
                autoCapitalize="none"
                autoComplete="email"
                keyboardType="email-address"
                onChangeText={setEmail}
                placeholder="tu@email.com"
                placeholderTextColor="#a9b0ba"
                style={styles.input}
                value={email}
              />

              <Text style={styles.label}>Contraseña</Text>
              <TextInput
                autoCapitalize="none"
                onChangeText={setPassword}
                placeholder="Mínimo 6 caracteres"
                placeholderTextColor="#a9b0ba"
                secureTextEntry
                style={styles.input}
                value={password}
              />

              <Text style={styles.label}>Repetir contraseña</Text>
              <TextInput
                autoCapitalize="none"
                onChangeText={setRepeatPassword}
                placeholder="Repite la contraseña"
                placeholderTextColor="#a9b0ba"
                secureTextEntry
                style={styles.input}
                value={repeatPassword}
              />

              <Pressable
                accessibilityRole="button"
                onPress={handleRegister}
                style={({ pressed }) => [styles.registerButton, pressed && styles.pressed]}
              >
                <Text style={styles.registerText}>Registrarme</Text>
              </Pressable>
            </View>

            <View style={styles.loginRow}>
              <Text style={styles.loginText}>¿Ya tienes cuenta? </Text>
              <Pressable accessibilityRole="button" onPress={() => router.replace('/')}>
                <Text style={styles.loginLink}>Iniciar sesión</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f4f5f7' },
  keyboardView: { flex: 1 },
  scroll: {
    alignItems: 'center',
    flexGrow: 1,
    justifyContent: 'center',
    minHeight: 680,
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  scrollWide: { minHeight: 560 },
  card: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#eef0f2',
    borderRadius: 12,
    borderWidth: 1,
    maxWidth: 390,
    paddingHorizontal: 24,
    paddingVertical: 24,
    width: '100%',
  },
  cardWide: { maxWidth: 470 },
  logo: {
    alignItems: 'center',
    backgroundColor: '#f69a45',
    borderRadius: 11,
    height: 54,
    justifyContent: 'center',
    width: 54,
  },
  logoText: { color: '#b94d21', fontSize: 26, transform: [{ rotate: '45deg' }] },
  appName: { color: '#ff6b1a', fontSize: 11, fontWeight: '800', marginTop: 6 },
  title: { color: '#303740', fontSize: 20, fontWeight: '800', marginBottom: 18, marginTop: 12 },
  form: { width: '100%' },
  label: { color: '#56606a', fontSize: 11, fontWeight: '700', marginBottom: 6, marginTop: 7 },
  input: {
    backgroundColor: '#f7f8fa',
    borderColor: '#edf0f3',
    borderRadius: 7,
    borderWidth: 1,
    color: '#20262e',
    fontSize: 14,
    height: 46,
    paddingHorizontal: 12,
  },
  registerButton: {
    alignItems: 'center',
    backgroundColor: '#ff7a1a',
    borderRadius: 7,
    height: 48,
    justifyContent: 'center',
    marginTop: 18,
  },
  pressed: { opacity: 0.82 },
  registerText: { color: '#ffffff', fontSize: 14, fontWeight: '800' },
  loginRow: { flexDirection: 'row', marginTop: 16 },
  loginText: { color: '#8b929b', fontSize: 12 },
  loginLink: { color: '#ff7a1a', fontSize: 12, fontWeight: '800' },
});
