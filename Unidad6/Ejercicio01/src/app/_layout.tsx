import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Productos' }} />
      <Stack.Screen name="explore" options={{ title: 'Explorar' }} />
    </Stack>
  );
}
