import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Transaksi from "./pages/Transaksi";
import Laporan from "./pages/Laporan";
import Profil from "./pages/Profil";
import Pengaturan from "./pages/Pengaturan";
import Bantuan from "./pages/Bantuan";
import Kategori from "./pages/Kategori"; // Tambahan baru
import About from "./pages/About";       // Tambahan baru

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="transaksi" element={<Transaksi />} />
          <Route path="laporan" element={<Laporan />} />
          <Route path="profil" element={<Profil />} />
          <Route path="pengaturan" element={<Pengaturan />} />
          <Route path="bantuan" element={<Bantuan />} />
          <Route path="kategori" element={<Kategori />} />
          <Route path="about" element={<About />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;