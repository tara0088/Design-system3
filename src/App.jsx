import { Routes, Route } from 'react-router-dom';
import { Dashboard } from './pages/Dashboard';
import { SavedJobs } from './pages/SavedJobs';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/saved" element={<SavedJobs />} />
    </Routes>
  );
}

export default App;
