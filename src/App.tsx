import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Landing } from './pages/Landing';
import { GoogleLogin } from './pages/GoogleLogin';
import { Onboarding } from './pages/Onboarding';
import { ProfessionRevealPage } from './pages/ProfessionRevealPage';
import { Roadmap } from './pages/Roadmap';
import './App.css';
import Header from './components/header';

function App() {
  return (
    <BrowserRouter>
    <Header />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<GoogleLogin />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/profession-reveal" element={<ProfessionRevealPage />} />
        <Route path="/roadmap" element={<Roadmap />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

