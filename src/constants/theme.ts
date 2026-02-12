export const colors = {
  gradient: {
    start: '#7FFFD4',
    end: '#87CEEB',
  },
  glass: {
    background: 'rgba(12, 18, 32, 0.82)',
    border: 'rgba(127, 255, 212, 0.1)',
    surface: 'rgba(30, 41, 59, 0.5)',
    shadow: 'rgba(0, 0, 0, 0.4)',
  },
  text: {
    primary: '#f0f4f8',
    secondary: '#94a3b8',
    muted: '#64748b',
  },
  bg: {
    deep: '#060b18',
    dark: '#0c1220',
    surface: '#141c2e',
  },
};

export const gradientStyle = {
  background: `linear-gradient(135deg, ${colors.gradient.start} 0%, ${colors.gradient.end} 100%)`,
};
