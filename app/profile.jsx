import { StyleSheet, Text, View } from 'react-native'
import { useTheme } from '../contexts/ThemeContext'

export default function profile() {

    const { theme } = useTheme()
    const styles = createStyles(theme)

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Pantalla de Perfil</Text>
      <Text style={styles.text}>El tema se mantiene en toda la app</Text>
    </View>
  )
}

const createStyles = (theme) => StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: "center",
        backgroundColor: theme === "light" ? "#fff" : "#000"
    },
    text: {
        fontSize:18,
        marginBottom: 10,
        textAlign: "center",
        color: theme === "light" ? "#000" : "#fff"
    }
})