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

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { width } = useWindowDimensions();
  const isWide = width >= 700;

  const handleLogin = () => {
    Keyboard.dismiss();
    if (!email.trim() || !password.trim()) {
      Alert.alert('Campos obligatorios', 'Introduce tu usuario y contraseña.');
      return;
    }

    if (!email.includes('@')) {
      Alert.alert('Usuario incorrecto', 'Introduce una dirección de correo válida.');
      return;
    }

    Alert.alert('Acceso correcto', `Bienvenido, ${email}`);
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
          <View style={styles.headerOutside}>
            <Text style={styles.headerTitle}>Ejercicio 02</Text>
          </View>

          <View style={[styles.card, isWide && styles.cardWide]}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>◆</Text>
            </View>
            <Text style={styles.appName}>ERIK APP</Text>

            <View style={styles.form}>
              <Text style={styles.label}>Usuario</Text>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputIcon}>👤</Text>
                <TextInput
                  accessibilityLabel="Correo electrónico"
                  autoCapitalize="none"
                  autoComplete="email"
                  keyboardType="email-address"
                  onChangeText={setEmail}
                  placeholder="Tu email"
                  placeholderTextColor="#a9b0ba"
                  style={styles.input}
                  value={email}
                />
              </View>

              <Text style={[styles.label, styles.passwordLabel]}>Contraseña</Text>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputIcon}>🔒</Text>
                <TextInput
                  accessibilityLabel="Contraseña"
                  autoCapitalize="none"
                  autoComplete="password"
                  onChangeText={setPassword}
                  placeholder="Tu contraseña"
                  placeholderTextColor="#a9b0ba"
                  secureTextEntry={!showPassword}
                  style={styles.input}
                  value={password}
                />
                <Pressable
                  accessibilityLabel={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  accessibilityRole="button"
                  onPress={() => setShowPassword((visible) => !visible)}
                  style={styles.showButton}
                >
                  <Text style={styles.showText}>{showPassword ? 'Ocultar' : 'Ver'}</Text>
                </Pressable>
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={handleLogin}
                style={({ pressed }) => [styles.loginButton, pressed && styles.pressed]}
              >
                <Text style={styles.loginText}>Entrar</Text>
              </Pressable>
            </View>

            <Pressable
              accessibilityRole="button"
              onPress={() => Alert.alert('Recuperar contraseña', 'Introduce tu email para recibir las instrucciones.')}
              style={styles.forgotButton}
            >
              <Text style={styles.forgotText}>¿Has olvidado tu contraseña?</Text>
            </Pressable>

            <View style={styles.divider} />
            <View style={styles.registerRow}>
              <Text style={styles.registerText}>¿No tienes cuenta? </Text>
              <Pressable accessibilityRole="button" onPress={() => router.push('/registro')}>
                <Text style={styles.registerLink}>Regístrate</Text>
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
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 620,
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  scrollWide: { minHeight: 520, paddingHorizontal: 40 },
  headerOutside: { width: '100%', maxWidth: 470, marginBottom: 14 },
  headerTitle: { color: '#9aa0a9', fontSize: 12, textAlign: 'right' },
  card: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#eef0f2',
    paddingHorizontal: 24,
    paddingVertical: 28,
    width: '100%',
    maxWidth: 390,
    shadowColor: '#263238',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 18,
    elevation: 8,
  },
  cardWide: { maxWidth: 470 },
  logo: {
    alignItems: 'center',
    backgroundColor: '#f69a45',
    borderRadius: 13,
    height: 62,
    justifyContent: 'center',
    marginBottom: 8,
    width: 62,
  },
  logoText: { color: '#b94d21', fontSize: 30, transform: [{ rotate: '45deg' }] },
  appName: { color: '#ff6b1a', fontSize: 12, fontWeight: '800', marginBottom: 22, letterSpacing: 0.5 },
  form: { width: '100%' },
  label: { color: '#56606a', fontSize: 11, fontWeight: '700', marginBottom: 7 },
  passwordLabel: { marginTop: 14 },
  inputWrapper: {
    alignItems: 'center',
    backgroundColor: '#f7f8fa',
    borderColor: '#edf0f3',
    borderRadius: 7,
    borderWidth: 1,
    flexDirection: 'row',
    height: 48,
  },
  inputIcon: { fontSize: 14, marginHorizontal: 12, width: 18 },
  input: { color: '#20262e', flex: 1, fontSize: 14, height: '100%' },
  showButton: { paddingHorizontal: 10, paddingVertical: 12 },
  showText: { color: '#ff7a1a', fontSize: 11, fontWeight: '700' },
  loginButton: {
    alignItems: 'center',
    backgroundColor: '#ff7a1a',
    borderRadius: 7,
    height: 48,
    justifyContent: 'center',
    marginTop: 20,
  },
  pressed: { opacity: 0.82 },
  loginText: { color: '#ffffff', fontSize: 14, fontWeight: '800' },
  forgotButton: { marginTop: 15, padding: 4 },
  forgotText: { color: '#6a727d', fontSize: 11 },
  divider: { backgroundColor: '#edf0f3', height: 1, marginTop: 14, width: '100%' },
  registerRow: { flexDirection: 'row', marginTop: 14 },
  registerText: { color: '#8b929b', fontSize: 12 },
  registerLink: { color: '#ff7a1a', fontSize: 12, fontWeight: '800' },
});
