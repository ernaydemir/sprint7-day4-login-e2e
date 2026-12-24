import { Route, Routes } from 'react-router-dom';
import Login from './components/Login';
import Success from './components/Success';
import './styles.css';

export default function App() {
  return (
    <main className="page">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </main>
  );
}
