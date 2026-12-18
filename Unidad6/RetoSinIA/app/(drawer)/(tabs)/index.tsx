import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import { TarjetaProducto } from '../../../components/TarjetaProducto';

const productos = [
  {
    id: 'iphone',
    nombre: 'iPhone',
    precio: '999 €',
    imagen: require('../../../assets/images/iphone.jfif'),
  },
  {
    id: 'auriculares',
    nombre: 'Auriculares',
    precio: '149 €',
    imagen: require('../../../assets/images/auriculares.jfif'),
  },
  {
    id: 'smartwatch',
    nombre: 'Smartwatch',
    precio: '299 €',
    imagen: require('../../../assets/images/smartwatch.jpg'),
  },
  {
    id: 'portatil',
    nombre: 'Portátil',
    precio: '1.199 €',
    imagen: require('../../../assets/images/portatil.jpg'),
  },
];

export default function HomeScreen() {
  const [cartCount, setCartCount] = useState(0);
  const { width: windowWidth } = useWindowDimensions();
  const columns = windowWidth >= 1000 ? 4 : windowWidth >= 680 ? 3 : 2;

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>TIENDA DE TECNOLOGÍA</Text>
            <Text style={styles.title}>Nervión Tech</Text>
          </View>
          <Pressable
            accessibilityLabel={`Carrito: ${cartCount} productos`}
            accessibilityRole="button"
            onPress={() =>
              Alert.alert(
                'Carrito',
                `Tienes ${cartCount} ${cartCount === 1 ? 'producto' : 'productos'} en el carrito.`,
              )
            }
            style={styles.cartButton}
          >
            <Ionicons name="cart-outline" size={24} color="#17202c" />
            <View style={styles.cartBadge}>
              <Text style={styles.cartCount}>{cartCount}</Text>
            </View>
          </Pressable>
        </View>
        <FlatList
          key={columns}
          columnWrapperStyle={styles.productRow}
          contentContainerStyle={styles.listContent}
          data={productos}
          keyExtractor={(producto) => producto.id}
          numColumns={columns}
          renderItem={({ item }) => (
            <TarjetaProducto
              nombre={item.nombre}
              precio={item.precio}
              imagen={item.imagen}
              onAgregar={() => setCartCount((count) => count + 1)}
            />
          )}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f3f5',
  },
  content: {
    alignSelf: 'center',
    flex: 1,
    maxWidth: 1120,
    paddingHorizontal: 16,
    width: '100%',
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 16,
    paddingTop: 20,
  },
  eyebrow: {
    color: '#59616d',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 2,
  },
  title: {
    color: '#17202c',
    fontSize: 28,
    fontWeight: '700',
  },
  cartButton: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#dce1e8',
    borderRadius: 23,
    borderWidth: 1,
    height: 46,
    justifyContent: 'center',
    width: 46,
  },
  cartBadge: {
    alignItems: 'center',
    backgroundColor: '#ec3c3c',
    borderColor: '#edf0f3',
    borderRadius: 10,
    borderWidth: 1,
    height: 20,
    justifyContent: 'center',
    minWidth: 20,
    paddingHorizontal: 4,
    position: 'absolute',
    right: -4,
    top: -4,
  },
  cartCount: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
  },
  listContent: {
    gap: 14,
    paddingBottom: 28,
  },
  productRow: {
    gap: 14,
  },
});
