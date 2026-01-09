import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import RegionPage from './pages/RegionPage';
import CommitteePage from './pages/CommitteePage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/region/:id" element={<RegionPage />} />
        <Route path="/committee" element={<CommitteePage />} />
      </Routes>
    </Router>
  );
}

export default App;
