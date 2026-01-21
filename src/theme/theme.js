// Modern theme configuration inspired by Aceternity design
export const theme = {
  colors: {
    // Primary colors - dark theme with modern accents
    primary: '#6366f1', // Indigo
    primaryLight: '#818cf8',
    primaryDark: '#4f46e5',
    
    // Background colors
    background: '#0a0a0b', // Very dark background
    surface: '#1a1a1b', // Card background
    surfaceLight: '#2a2a2b', // Lighter surface
    
    // Text colors
    text: '#ffffff',
    textSecondary: '#a1a1aa', // Gray-400
    textMuted: '#71717a', // Gray-500
    
    // Accent colors
    accent: '#10b981', // Emerald
    warning: '#f59e0b', // Amber
    error: '#ef4444', // Red
    success: '#10b981', // Emerald
    
    // Border colors
    border: '#27272a', // Gray-800
    borderLight: '#3f3f46', // Gray-700
    
    // Input colors
    input: '#18181b', // Gray-900
    inputBorder: '#3f3f46',
    inputFocus: '#6366f1',
  },
  
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  
  borderRadius: {
    sm: 6,
    md: 12,
    lg: 16,
    xl: 20,
  },
  
  typography: {
    h1: {
      fontSize: 32,
      fontWeight: '700',
      lineHeight: 40,
    },
    h2: {
      fontSize: 24,
      fontWeight: '600',
      lineHeight: 32,
    },
    h3: {
      fontSize: 20,
      fontWeight: '600',
      lineHeight: 28,
    },
    body: {
      fontSize: 16,
      fontWeight: '400',
      lineHeight: 24,
    },
    caption: {
      fontSize: 14,
      fontWeight: '400',
      lineHeight: 20,
    },
    button: {
      fontSize: 16,
      fontWeight: '600',
      lineHeight: 24,
    },
  },
  
  gradients: {
    primary: ['#6366f1', '#4f46e5'],
    secondary: ['#10b981', '#059669'],
    background: ['#0a0a0b', '#1a1a1b'], // Dark consistent background
    profileHeader: ['#1a1a1b', '#2a2a2b', '#1f2937'], // Dark gradient matching theme
    modernHeader: ['#0f172a', '#1e293b', '#334155'], // Slate gradient
    card: ['rgba(255, 255, 255, 0.08)', 'rgba(255, 255, 255, 0.03)'], // Subtle glass cards
    glass: ['rgba(255, 255, 255, 0.08)', 'rgba(255, 255, 255, 0.03)'], // Glass morphism
    success: ['#10b981', '#059669'],
    warning: ['#f59e0b', '#d97706'],
    error: ['#ef4444', '#dc2626'],
  },
  
  // Add animation timings for smooth transitions
  animations: {
    fast: 200,
    medium: 300,
    slow: 500,
    bounce: 'spring',
  },
  
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.22,
      shadowRadius: 2.22,
      elevation: 3,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.30,
      shadowRadius: 4.65,
      elevation: 8,
    },
  },
};