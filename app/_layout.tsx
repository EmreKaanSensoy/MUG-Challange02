import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
    return (
        <>
            <StatusBar style="dark" />
            <Stack>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen name="panas" options={{ presentation: 'card', title: 'PANAS Testi' }} />
                <Stack.Screen name="feeding" options={{ presentation: 'modal', title: 'Besleme Takibi' }} />
            </Stack>
        </>
    );
}
