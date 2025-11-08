import React from 'react';
import Calculator from './components/Calculator';
import './styles/App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Calculator</h1>
        <p>A modern calculator with memory functions and history</p>
      </header>
      <main className="App-main">
        <Calculator />
      </main>
    </div>
  );
}

export default App;

