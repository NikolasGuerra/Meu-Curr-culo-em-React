import "./App.css";
import Contato from "./components/Contato";
import Habilidades from "./components/Habilidades";
import Experiencia from "./components/Experiencia";

function App() {
  return (
    <div className="container">
      <header>
        <h1>Nikolas Ramos</h1>
        <h2>Enfermeiro</h2>
      </header>

      <Contato />
      <Habilidades />
      <Experiencia />
    </div>
  );
}

export default App;