import { Ionicons } from '@expo/vector-icons';
import { Drawer } from 'expo-router/drawer';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function DrawerLayout() {
  return (
    <GestureHandlerRootView style={styles.container}>
      <Drawer
        screenOptions={{
          drawerActiveTintColor: '#1a73e8',
          drawerActiveBackgroundColor: '#d2e3fc',
          drawerInactiveTintColor: '#555555',
          headerTitle: 'Navegación',
        }}
      >
        <Drawer.Screen
          name="(tabs)/index"
          options={{
            drawerLabel: 'Inicio',
            title: 'Inicio',
            drawerIcon: ({ color, size }) => (
              <Ionicons
                name="home-outline"
                size={size}
                color={typeof color === 'string' ? color : undefined}
              />
            ),
          }}
        />
        <Drawer.Screen
          name="(tabs)/settings"
          options={{
            drawerLabel: 'Configuración',
            title: 'Configuración',
            drawerIcon: ({ color, size }) => (
              <Ionicons
                name="settings-outline"
                size={size}
                color={typeof color === 'string' ? color : undefined}
              />
            ),
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
