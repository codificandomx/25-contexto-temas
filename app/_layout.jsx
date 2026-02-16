import { Stack } from "expo-router";
import { ThemeProvider } from "../contexts/ThemeContext";

export default function RootLayout() {
    return (
        <ThemeProvider>
            <Stack>
                <Stack.Screen name="index" options={{title: 'Inicio'}} />
                <Stack.Screen name='profile' options={{title: 'Perfil'}} />
            </Stack>
        </ThemeProvider>
    )
}