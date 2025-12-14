import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './layout/Layout';
import Home from './pages/Home';

import Rivers from './pages/Rivers';
import RiverDetail from './pages/RiverDetail';

import Initiatives from './pages/Initiatives';
import Pollution from './pages/Pollution';
import About from './pages/About';

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="rivers" element={<Rivers />} />
          <Route path="rivers/:id" element={<RiverDetail />} />
          <Route path="pollution" element={<Pollution />} />
          <Route path="initiatives" element={<Initiatives />} />
          <Route path="about" element={<About />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
