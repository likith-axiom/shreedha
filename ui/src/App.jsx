import ThemeToggle from './components/theme/theme'
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Welcome to Shreedha</h1>
        <ThemeToggle />
      </header>

      <p>Happy Coding ..</p>
    </div>
  );
}

export default App;
