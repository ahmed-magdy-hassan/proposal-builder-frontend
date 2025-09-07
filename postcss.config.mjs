const config = {
  plugins: {
    '@tailwindcss/postcss': {
      // Disable lab colors for better compatibility
      future: {
        hoverOnlyWhenSupported: true,
      },
    },
  },
};

export default config;
