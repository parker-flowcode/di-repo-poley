import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          source={require('../../../assets/images/avatar.png')}
          contentFit="cover"
          style={styles.avatar}
          accessibilityLabel="Avatar de usuario"
        />
        <Text style={styles.name}>Pedro Poley</Text>
        <Text style={styles.email}>pedro.poley@iesnervion.es</Text>
        <Text style={styles.welcome}>Bienvenido a tu perfil</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#f2f3f5',
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#dce1e8',
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
    maxWidth: 360,
    padding: 28,
    width: '100%',
    shadowColor: '#24344b',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  avatar: {
    borderRadius: 56,
    height: 112,
    marginBottom: 8,
    width: 112,
  },
  name: {
    color: '#17202c',
    fontSize: 22,
    fontWeight: '700',
  },
  email: {
    color: '#59616d',
    fontSize: 14,
  },
  welcome: {
    color: '#1a73e8',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 8,
  },
});
