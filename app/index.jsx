import { Link } from 'expo-router'
import { Button, StyleSheet, Text, View } from 'react-native'
import { useTheme } from '../contexts/ThemeContext'

export default function Home() {

    const { theme, toggleTheme} = useTheme()
    const styles = createStyles(theme)

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Tema Actual: {theme}</Text>

      <Button 
        title='Cambiar Tema'
        onPress={toggleTheme}
      />

      <Link href='/profile' style={styles.link}>
        Ir al Perfil
      </Link>

    </View>
  )
}

const createStyles = (theme) => StyleSheet.create({
    container: {
        flex:1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: theme === 'light' ? "#fff": "#000",
        gap: 20
    },
    text: {
        fontSize: 20,
        color: theme === "light" ? "#000" : "#fff"
    },
    link: {
        fontSize: 16,
        color: theme === "light" ? "blue" : "lightblue"
    }
})