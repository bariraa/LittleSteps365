import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { DevDateOverride } from './components/dev/DevDateOverride';
import { PracticeProvider } from './context/PracticeContext';
import { HomePage } from './pages/HomePage';
import { MonthPage } from './pages/MonthPage';

export default function App() {
  return (
    <PracticeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/month/:month" element={<MonthPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        {import.meta.env.DEV ? <DevDateOverride /> : null}
      </BrowserRouter>
    </PracticeProvider>
  );
}
