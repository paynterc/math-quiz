import logo from './logo.svg';
import './App.css';
import MathQuizApp from './components/MathQuizApp';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        MATH<img src={logo} className="App-logo" alt="logo" />QUIZ
      </header>
      <MathQuizApp />
    </div>
  );
}

export default App;
