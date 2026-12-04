import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext({ isDark: true })

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  return (
    <ThemeContext.Provider value={{ isDark, toggle: () => setIsDark((d) => !d) }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}

// Chart chrome + series colours. Each mode is its own validated step, not an automatic flip:
// series pass the dataviz six-checks (all-pairs) against the card surface of that mode.
export function useChartColors() {
  const { isDark } = useTheme()
  return isDark
    ? {
        surface: '#16171C', grid: '#26272D', baseline: '#3A3936', cursor: 'rgba(214,182,112,0.08)',
        tooltipBg: '#1C1D23', tooltipBorder: '#33343A', axisText: '#8A867E',
        ink: '#F3EFE6', inkSecondary: '#9C978C',
        series: ['#BC9540', '#5B86E0', '#D45D8C'],
        accent: '#D6B670', track: '#24252A',
      }
    : {
        surface: '#FFFDF8', grid: '#EEE9DE', baseline: '#CFC8B9', cursor: 'rgba(156,116,32,0.06)',
        tooltipBg: '#FFFDF8', tooltipBorder: '#E6E0D3', axisText: '#75716A',
        ink: '#16171C', inkSecondary: '#75716A',
        series: ['#9C7420', '#2F62C9', '#C23C74'],
        accent: '#9C7420', track: '#F3EFE6',
      }
}
