import { StyleSheet, Text, View } from 'react-native';

export default function GaleriaScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>2.2. Pestaña Anidada: GALERÍA</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e3f2fd',
  },
  text: {
    fontSize: 18,
    color: '#222222',
  },
});
