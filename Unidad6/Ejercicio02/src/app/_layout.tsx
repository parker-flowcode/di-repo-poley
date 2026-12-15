import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#f8f9fb' },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="registro" />
    </Stack>
  );
}
