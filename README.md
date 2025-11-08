# Calculator

A modern, feature-rich calculator application built with HTML, CSS, and JavaScript (with React/Vue/Angular framework support). Perform basic arithmetic operations with ease, track your calculation history, and use memory functions for complex computations.

## Features

### Basic Operations
- **Addition (+)**: Add numbers together
- **Subtraction (-)**: Subtract one number from another
- **Multiplication (×)**: Multiply numbers
- **Division (÷)**: Divide one number by another
- **Clear (C)**: Reset the current calculation
- **All Clear (AC)**: Clear everything including memory

### Memory Functions
- **Memory Store (MS)**: Store the current display value in memory
- **Memory Recall (MR)**: Recall the value stored in memory
- **Memory Add (M+)**: Add the current display value to memory
- **Memory Subtract (M-)**: Subtract the current display value from memory
- **Memory Clear (MC)**: Clear the memory

### History/Log
- **Calculation History**: View a log of all previous calculations
- **History Navigation**: Scroll through past calculations
- **Copy from History**: Click on any history entry to reuse the result
- **Clear History**: Option to clear the calculation history

### Keyboard Support
- **Number Keys (0-9)**: Input numbers
- **Operators**: `+`, `-`, `*`, `/` for operations
- **Enter or =**: Calculate result
- **Escape or C**: Clear current input
- **Backspace**: Delete last entered digit
- **Memory Keys**: `Ctrl+M` (MS), `Ctrl+R` (MR), `Ctrl+A` (M+), `Ctrl+S` (M-), `Ctrl+C` (MC)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd calculator
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm start
# or
yarn start
```

4. Open your browser and navigate to `http://localhost:3000` (or the port shown in your terminal)

### Building for Production

```bash
npm run build
# or
yarn build
```

## Usage Guide

### For End Users

#### Basic Calculations
1. Click on number buttons to enter your first number
2. Click on an operator button (+, -, ×, ÷)
3. Enter your second number
4. Click the equals (=) button to see the result

#### Using Memory Functions
1. **Store a value**: Enter a number and click MS (Memory Store)
2. **Recall a value**: Click MR (Memory Recall) to display the stored value
3. **Add to memory**: Perform a calculation, then click M+ to add the result to memory
4. **Subtract from memory**: Perform a calculation, then click M- to subtract from memory
5. **Clear memory**: Click MC to clear the stored memory value

#### Viewing History
- The calculation history panel shows all your previous calculations
- Click on any history entry to copy its result to the current input
- Use the clear history button to remove all history entries

#### Keyboard Shortcuts
- Use your keyboard's number pad or number keys for faster input
- Press `Enter` or `=` to calculate
- Press `Escape` or `C` to clear
- Press `Backspace` to delete the last digit

### For Developers

#### Project Structure
```
calculator/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Calculator.jsx
│   │   ├── Display.jsx
│   │   ├── Button.jsx
│   │   ├── History.jsx
│   │   └── MemoryPanel.jsx
│   ├── hooks/
│   │   ├── useCalculator.js
│   │   ├── useMemory.js
│   │   └── useHistory.js
│   ├── utils/
│   │   └── calculator.js
│   ├── styles/
│   │   └── App.css
│   ├── App.jsx
│   └── index.js
├── package.json
└── README.md
```

#### Key Components

- **Calculator.jsx**: Main calculator component that orchestrates all features
- **Display.jsx**: Shows the current input and result
- **Button.jsx**: Reusable button component for calculator buttons
- **History.jsx**: Displays and manages calculation history
- **MemoryPanel.jsx**: Shows current memory status and controls

#### Custom Hooks

- **useCalculator**: Manages calculator state and operations
- **useMemory**: Handles memory functions (MS, MR, M+, M-, MC)
- **useHistory**: Manages calculation history and log

#### Adding New Features

1. Create new components in the `components/` directory
2. Add custom hooks in the `hooks/` directory for state management
3. Update the main Calculator component to integrate new features
4. Add corresponding styles in the styles directory

## Technology Stack

- **Frontend Framework**: React/Vue/Angular
- **Styling**: CSS3 (with CSS Modules or Styled Components)
- **Build Tool**: Create React App / Vite / Webpack
- **Package Manager**: npm / yarn

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style
- Add comments for complex logic
- Write meaningful commit messages
- Test your changes thoroughly
- Update documentation as needed

## Known Issues

- None at the moment. Please report any bugs via Issues.

## Future Enhancements

- [ ] Scientific calculator mode
- [ ] Theme switcher (light/dark mode)
- [ ] Export calculation history
- [ ] Unit conversions
- [ ] Percentage calculations

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

Created with ❤️ for learning and development.

## Acknowledgments

- Inspired by modern calculator applications
- Built with best practices in mind

