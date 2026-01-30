export const colors = {
  gradient: {
    start: '#7FFFD4',
    end: '#87CEEB',
  },
  glass: {
    background: 'rgba(255, 255, 255, 0.7)',
    border: 'rgba(255, 255, 255, 0.5)',
    shadow: 'rgba(0, 0, 0, 0.1)',
  },
  text: {
    primary: '#1a1a1a',
    secondary: '#666666',
    muted: '#999999',
  },
};

export const gradientStyle = {
  background: `linear-gradient(135deg, ${colors.gradient.start} 0%, ${colors.gradient.end} 100%)`,
};
