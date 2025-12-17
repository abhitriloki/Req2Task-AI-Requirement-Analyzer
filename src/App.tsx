/**
 * Main App component - Application entry point with routing
 * Requirements: 1.1 - Dashboard landing page
 * Requirements: 7.1 - Bottom navigation bar with tabs for Home, History, Settings
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { RootLayout } from './components/layout/RootLayout';
import { HomePage, HistoryPage, SettingsPage } from './pages';
import { ROUTES } from './router';

/**
 * App component wraps the application with:
 * - AppProvider for state management
 * - BrowserRouter for navigation
 * - RootLayout for consistent page structure
 */
function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<RootLayout />}>
            <Route index element={<HomePage />} />
            <Route path={ROUTES.HISTORY} element={<HistoryPage />} />
            <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
            <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
