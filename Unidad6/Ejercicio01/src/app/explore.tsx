import { StyleSheet, Text, View } from 'react-native';

export default function ExploreScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Explorar</Text>
      <Text style={styles.description}>Descubre los productos disponibles en la tienda.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f7f4',
    gap: 12,
    padding: 24,
  },
  title: {
    color: '#17251c',
    fontSize: 26,
    fontWeight: '700',
  },
  description: {
    color: '#526358',
    fontSize: 16,
  },
});
