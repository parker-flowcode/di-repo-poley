import { StyleSheet, Text, View } from 'react-native';

export default function PostsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>2.1. Pestaña Anidada: POSTS</Text>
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
