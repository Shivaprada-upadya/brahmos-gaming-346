import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import Home from '@/pages/Home';
import Videos from '@/pages/Videos';
import VideoDetail from '@/pages/VideoDetail';
import Shorts from '@/pages/Shorts';
import Live from '@/pages/Live';
import Playlists from '@/pages/Playlists';
import About from '@/pages/About';
import Privacy from '@/pages/Privacy';
import NotFound from '@/pages/NotFound';
import Layout from '@/components/layout/Layout';

export default function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/videos/:videoId" element={<VideoDetail />} />
            <Route path="/shorts" element={<Shorts />} />
            <Route path="/live" element={<Live />} />
            <Route path="/playlists" element={<Playlists />} />
            <Route path="/about" element={<About />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </ErrorBoundary>
    </BrowserRouter>
  );
}