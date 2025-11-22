/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
        colors: {
          //GLOBAL STYLES 
           "selection-color" : "#3ecf8e",
           "selection-text" : "#333333",




        // Card backgrounds
        'card-section': '#121212',         // rgb(18,18,18)
        'card-typeB': '#0f0f0f',           // rgb(15,15,15)
        'card-typeA': '#171717',           // rgb(23,23,23)
        'card-border-color' : 'rgb(46, 46, 46)',
        // Text colors
        'card-title': '#fafafa',           // rgb(250,250,250)
        'card-paragraph1': 'rgb(180 180 180)',       // rgb(180,180,180)
        "card-paragraph2" : 'rgb(137 137 137)',
        // Button Type A
        'buttonA-bg': '#242424',           // rgb(36,36,36)
        'buttonA-border': 'rgb(54 54 54)',  // semi-transparent
        'buttonA-hover-border': '#454545', // rgb(69,69,69)
        'buttonA-icon': '#898989',         // rgb(137,137,137)

        // Button Type B
        'buttonB-bg': '#fafafa',           // rgb(250,250,250)
        'buttonB-text': '#121212',         // rgb(18,18,18)
        'buttonB-border': '#898989',       // rgb(137,137,137)
      }
      
    },
  },
  plugins: [],
}