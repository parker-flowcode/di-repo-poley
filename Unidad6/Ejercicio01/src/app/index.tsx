import { useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { TarjetaProducto } from '../components/TarjetaProducto';

const productos = [
  {
    id: 'air-force-1-07-white',
    nombre: "Nike Air Force 1 '07",
    precio: 'Precio por confirmar',
    imagen: {
      uri: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,c_scale,w_300,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/e6da41fa-1be4-4ce5-b89c-22be4f1f02d4/AIR+FORCE+1+%2707.png',
    },
  },
  {
    id: 'air-force-1-07-alt',
    nombre: "Nike Air Force 1 '07 · otra variante",
    precio: 'Precio por confirmar',
    imagen: {
      uri: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco,c_scale,w_300,u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/5daa00d9-afae-4125-a95c-fc71923b81c3/AIR+FORCE+1+%2707.png',
    },
  },
  {
    id: 'zoom-skylon-11',
    nombre: 'Nike Zoom Skylon 11',
    precio: 'Precio por confirmar',
    imagen: {
      uri: 'https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/u_9ddf04c7-2a9a-4d76-add1-d15af8f0263d,c_scale,fl_relative,w_1.0,h_1.0,fl_layer_apply/2a531bb5-4eff-4afb-8e0b-0222de2de580/NIKE+ZOOM+SKYLON+11.png',
    },
  },
  {
    id: 'court-vision-low',
    nombre: 'Nike Court Vision Low',
    precio: 'Precio por confirmar',
    imagen: {
      uri: 'https://www.yellowshop.es/cdn/shop/files/895_184763_237_1.jpg?v=1794389142&width=1200',
    },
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
            <Text style={styles.eyebrow}>SELECCIÓN DE TEMPORADA</Text>
            <Text style={styles.title}>Botines</Text>
          </View>
          <Pressable
            accessibilityLabel={`Carrito: ${cartCount} productos`}
            accessibilityRole="button"
            onPress={() =>
              Alert.alert(
                'Carrito',
                `Tienes ${cartCount} ${cartCount === 1 ? 'par' : 'pares'} en el carrito.`,
              )
            }
            style={styles.cartButton}
          >
            <Text style={styles.cartIcon}>🛒</Text>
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
    paddingHorizontal: 20,
    width: '100%',
  },
  header: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 18,
    paddingTop: 26,
  },
  eyebrow: {
    color: '#59616d',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 4,
  },
  title: {
    color: '#17202c',
    fontSize: 30,
    fontWeight: '700',
  },
  cartButton: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 23,
    height: 46,
    justifyContent: 'center',
    width: 46,
  },
  cartIcon: {
    fontSize: 22,
    lineHeight: 28,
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
    position: 'absolute',
    right: -3,
    top: -3,
  },
  cartCount: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
  },
  listContent: {
    gap: 16,
    paddingBottom: 32,
  },
  productRow: {
    gap: 16,
  },
});
