import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Splash } from './components/Splash';
import { ToastProvider } from './components/Toast';
import { Home } from './features/Home';
import { TitleGenerator } from './features/TitleGenerator';
import { AlphabetHelper } from './features/AlphabetHelper';
import { GamesLibrary } from './features/GamesLibrary';
import { GameDetail } from './features/GameDetail';
import { SceneBuilder } from './features/SceneBuilder';
import { Favorites } from './features/Favorites';
import { About } from './features/About';

export default function App() {
  // Intro splash on every cold launch; the dashboard renders underneath so
  // the curtain-opening exit reveals it.
  const [showSplash, setShowSplash] = useState(true);

  return (
    <ToastProvider>
      {showSplash && <Splash onDone={() => setShowSplash(false)} />}
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="titles" element={<TitleGenerator />} />
          <Route path="alphabet" element={<AlphabetHelper />} />
          <Route path="games" element={<GamesLibrary />} />
          <Route path="games/:id" element={<GameDetail />} />
          <Route path="scene" element={<SceneBuilder />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </ToastProvider>
  );
}
