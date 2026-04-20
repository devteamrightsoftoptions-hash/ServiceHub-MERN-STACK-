module.exports = {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(210, 14%, 89%)",
        input: "hsl(210, 14%, 89%)",
        ring: "hsl(188, 72%, 30%)",
        background: "hsl(0, 0%, 100%)",
        foreground: "hsl(200, 10%, 12%)",
        primary: {
          DEFAULT: "hsl(188, 72%, 30%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        secondary: {
          DEFAULT: "hsl(188, 48%, 83%)",
          foreground: "hsl(200, 50%, 18%)",
        },
        tertiary: {
          DEFAULT: "hsl(22, 78%, 54%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        neutral: {
          DEFAULT: "hsl(210, 20%, 98%)",
          foreground: "hsl(200, 10%, 12%)",
        },
        destructive: {
          DEFAULT: "hsl(4, 73%, 47%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        success: {
          DEFAULT: "hsl(155, 58%, 38%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        warning: {
          DEFAULT: "hsl(39, 86%, 52%)",
          foreground: "hsl(0, 0%, 100%)",
        },
        muted: {
          DEFAULT: "hsl(210, 20%, 98%)",
          foreground: "hsl(210, 10%, 47%)",
        },
        accent: {
          DEFAULT: "hsl(188, 48%, 83%)",
          foreground: "hsl(200, 50%, 18%)",
        },
        popover: {
          DEFAULT: "hsl(0, 0%, 100%)",
          foreground: "hsl(200, 10%, 12%)",
        },
        card: {
          DEFAULT: "hsl(0, 0%, 100%)",
          foreground: "hsl(200, 10%, 12%)",
        },
        gray: {
          50: "hsl(210, 20%, 98%)",
          100: "hsl(210, 16%, 94%)",
          200: "hsl(210, 14%, 89%)",
          300: "hsl(210, 11%, 75%)",
          400: "hsl(210, 10%, 60%)",
          500: "hsl(210, 9%, 47%)",
          600: "hsl(210, 10%, 35%)",
          700: "hsl(210, 12%, 25%)",
          800: "hsl(210, 14%, 15%)",
          900: "hsl(210, 18%, 9%)",
        },
      },
      borderRadius: {
        lg: "12px",
        md: "10px",
        sm: "8px",
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      spacing: {
        '4': '1rem',
        '8': '2rem',
        '12': '3rem',
        '16': '4rem',
        '24': '6rem',
        '32': '8rem',
        '48': '12rem',
        '64': '16rem',
      },
      backgroundImage: {
        'gradient-1': 'linear-gradient(135deg, hsl(188, 72%, 30%) 0%, hsl(188, 48%, 83%) 100%)',
        'gradient-2': 'linear-gradient(160deg, hsl(22, 78%, 54%), hsl(39, 86%, 52%))',
        'button-border-gradient': 'linear-gradient(90deg, hsl(188, 72%, 30%), hsl(22, 78%, 54%))',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
