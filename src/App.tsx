import { Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { TimerWatcher } from './components/Timers';
import { useApplySettings } from './lib/useApplySettings';
import { UpdatePrompt } from './pwa/UpdatePrompt';
import BakingMode from './pages/BakingMode';
import CakeDetail from './pages/CakeDetail';
import Catalog from './pages/Catalog';
import Explore from './pages/Explore';
import ExploreDetail from './pages/ExploreDetail';
import Favorites from './pages/Favorites';
import NotFound from './pages/NotFound';
import Settings from './pages/Settings';
import Shopping from './pages/Shopping';
import Tools from './pages/Tools';

export default function App() {
  useApplySettings();
  return (
    <>
      <TimerWatcher />
      <Routes>
        {/* Baking Mode is full-screen, without the tab bar. */}
        <Route path="/cake/:id/bake" element={<BakingMode />} />
        <Route element={<Layout />}>
          <Route index element={<Catalog />} />
          <Route path="cake/:id" element={<CakeDetail />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="shopping" element={<Shopping />} />
          <Route path="tools" element={<Tools />} />
          <Route path="explore" element={<Explore />} />
          <Route path="explore/:id" element={<ExploreDetail />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <UpdatePrompt />
    </>
  );
}
