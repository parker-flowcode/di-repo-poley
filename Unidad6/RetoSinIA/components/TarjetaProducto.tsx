import { Image, ImageSource } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { BotonPersonalizado } from './BotonPersonalizado';

type TarjetaProductoProps = {
  nombre: string;
  precio: string;
  imagen: ImageSource | number;
  onAgregar: () => void;
};

export function TarjetaProducto({
  nombre,
  precio,
  imagen,
  onAgregar,
}: TarjetaProductoProps) {
  return (
    <View style={styles.card}>
      <Image
        source={imagen}
        contentFit="contain"
        style={styles.image}
        accessibilityLabel={nombre}
      />
      <View style={styles.productInfo}>
        <Text numberOfLines={2} style={styles.name}>
          {nombre}
        </Text>
        <Text style={styles.price}>{precio}</Text>
      </View>
      <BotonPersonalizado
        label="Añadir al carrito"
        color="#3975d2"
        onPress={onAgregar}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderColor: '#dce1e8',
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    gap: 9,
    padding: 10,
    shadowColor: '#24344b',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3,
  },
  image: {
    backgroundColor: '#f6f7f8',
    borderRadius: 6,
    height: 150,
    width: '100%',
  },
  productInfo: {
    flex: 1,
    gap: 2,
  },
  name: {
    color: '#1e2732',
    fontSize: 15,
    fontWeight: '700',
    minHeight: 24,
  },
  price: {
    color: '#5d6672',
    fontSize: 13,
    fontWeight: '600',
  },
});
