import logo from './logo.svg';
import './App.css';
import Hello from "./componects/Hello";
import Form from "./componects/form";
import Książka from "./componects/Książka";


function App() {
  return (
    <div className="App">
        <div className="container">
            <div className="header">
                <h1>Dobra strona</h1>
            </div>
            <Hello />
            <Form />
            <Książka author="Adam" tytul="Dobra ksiazka" strony="1920" />
        </div>

    </div>
  );
}

export default App;
