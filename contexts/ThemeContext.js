import { createContext, useContext, useState } from 'react'

//Creamos el contexto
const ThemeContext = createContext()

//Provider del contexto
export function ThemeProvider({children}) {
    const [theme, setTheme] = useState('light')

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light')
    }

    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

//Hook personalizado para usar el contexto
export function useTheme() {
    const context = useContext(ThemeContext)
    if (!context) {
        throw new Error("useTheme debe usarse dentro del provider ");
    }
    return context
}
