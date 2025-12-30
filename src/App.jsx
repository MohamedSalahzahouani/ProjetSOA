import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import PersonList from './pages/PersonList';
import PersonForm from './pages/PersonForm';
import './styles/main.css';

function App() {
  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<PersonList />} />
          <Route path="/add" element={<PersonForm />} />
          <Route path="/edit/:id" element={<PersonForm />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;