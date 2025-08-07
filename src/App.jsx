import './App.css';
import CardFront from './components/CardFront';
import CardBack from './components/CardBack';
import CardForm from './components/CardForm';

function App() {
  return (
    <div className="app-container">
      <div className="left-panel">
        <CardFront />
        <CardBack />
      </div>
      <div className="right-panel">
        <CardForm />
      </div>
    </div>
  );
}

export default App;
