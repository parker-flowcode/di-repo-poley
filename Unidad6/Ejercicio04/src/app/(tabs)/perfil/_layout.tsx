import { TopTabs } from 'expo-router/js-top-tabs';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PerfilLayout() {
  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <TopTabs
        screenOptions={{
          tabBarActiveTintColor: '#800080',
          tabBarInactiveTintColor: '#b388c2',
          tabBarIndicatorStyle: {
            backgroundColor: '#800080',
            height: 3,
          },
          tabBarLabelStyle: {
            fontWeight: 'bold',
            fontSize: 14,
            textTransform: 'none',
          },
          tabBarStyle: {
            backgroundColor: '#ffffff',
          },
        }}
      >
        <TopTabs.Screen
          name="index"
          options={{
            title: 'Posts',
          }}
        />
        <TopTabs.Screen
          name="galeria"
          options={{
            title: 'Galería',
          }}
        />
      </TopTabs>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
});
