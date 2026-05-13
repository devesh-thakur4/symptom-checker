import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Results from './pages/Results';
import History from './pages/History';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-on-background font-body-md selection:bg-primary-container selection:text-on-primary-container transition-colors duration-300">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/results" element={<Results />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="bg-slate-200 p-1.5 rounded-lg">
              <span className="material-icons-round text-slate-500 text-sm">health_and_safety</span>
            </div>
            <span className="font-display font-bold text-slate-700">SymptomAI</span>
          </div>
          <p className="text-sm text-slate-500 mb-8 max-w-lg mx-auto">
            Legal: This application does not provide professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider.
          </p>
          <div className="flex justify-center gap-6 text-sm font-medium text-slate-400">
            <a className="hover:text-primary-600 transition-colors" href="#">Terms of Service</a>
            <a className="hover:text-primary-600 transition-colors" href="#">Privacy Policy</a>
            <a className="hover:text-primary-600 transition-colors" href="#">Contact Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
