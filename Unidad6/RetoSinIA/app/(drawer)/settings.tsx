import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';

import { BotonPersonalizado } from '../../components/BotonPersonalizado';

export default function SettingsScreen() {
  const router = useRouter();
  const [notificaciones, setNotificaciones] = useState(true);
  const [modoOscuro, setModoOscuro] = useState(false);
  const [acercaDe, setAcercaDe] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Configuración</Text>

        <View style={styles.optionRow}>
          <Text style={styles.optionLabel}>Notificaciones</Text>
          <Switch value={notificaciones} onValueChange={setNotificaciones} />
        </View>

        <View style={styles.optionRow}>
          <Text style={styles.optionLabel}>Modo oscuro</Text>
          <Switch value={modoOscuro} onValueChange={setModoOscuro} />
        </View>

        <View style={styles.optionRow}>
          <Text style={styles.optionLabel}>Acerca de TechStore</Text>
          <Switch value={acercaDe} onValueChange={setAcercaDe} />
        </View>

        <View style={styles.buttonWrapper}>
          <BotonPersonalizado
            label="Volver a Inicio"
            color="#1a73e8"
            onPress={() => router.replace('/(drawer)/(tabs)')}
          />
        </View>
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
    backgroundColor: '#ffffff',
    borderColor: '#dce1e8',
    borderRadius: 12,
    borderWidth: 1,
    gap: 14,
    maxWidth: 420,
    padding: 24,
    width: '100%',
    shadowColor: '#24344b',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  title: {
    color: '#17202c',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  optionRow: {
    alignItems: 'center',
    borderBottomColor: '#edf0f3',
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  optionLabel: {
    color: '#1e2732',
    fontSize: 16,
    fontWeight: '500',
  },
  buttonWrapper: {
    marginTop: 8,
  },
});
