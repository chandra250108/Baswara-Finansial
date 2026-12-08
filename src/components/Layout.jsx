import { Link, Outlet, useNavigate } from "react-router-dom";

export default function Layout() {
    const navigate = useNavigate();
    const handleLogout = () => {
    localStorage.removeItem("token"); // Hapus token
    navigate("/login"); // Kembali ke login
    };
  return (
    <div className="bg-gray-50 text-gray-800 font-sans flex flex-col min-h-screen">
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold text-xl">B</div>
            <span className="text-2xl font-bold text-blue-900 tracking-wide">Baswara<span className="text-blue-600">Fin</span></span>
          </Link>
          <nav>
            <ul className="flex space-x-5 font-medium text-gray-600 text-sm">
                <li><Link to="/" className="hover:text-blue-600 transition">Dashboard</Link></li>
                <li><Link to="/transaksi" className="hover:text-blue-600 transition">Transaksi</Link></li>
                <li><Link to="/laporan" className="hover:text-blue-600 transition">Laporan</Link></li>
                <li><Link to="/kategori" className="hover:text-blue-600 transition">Kategori</Link></li>
                <li><Link to="/profil" className="hover:text-blue-600 transition">Profil</Link></li>
                <li><Link to="/pengaturan" className="hover:text-blue-600 transition">Pengaturan</Link></li>
                <li><Link to="/bantuan" className="hover:text-blue-600 transition">Bantuan</Link></li>
                <li>
                <button onClick={handleLogout} className="text-red-500 hover:text-red-700 font-semibold transition">
                    Logout
                </button>
                </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Outlet adalah tempat halaman (Dashboard/Transaksi/dll) akan dirender */}
      <Outlet />

      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-400 text-white rounded flex items-center justify-center font-bold text-sm">B</div>
            <span className="text-xl font-bold text-gray-700">BaswaraFin</span>
          </div>
          <div className="text-center text-gray-500 text-sm md:max-w-md">
            <p>Baswara Fin adalah sistem informasi manajemen keuangan pribadi.</p>
          </div>
          <div className="text-right text-gray-500 text-sm">
            <p className="font-bold text-gray-700 mb-1">Informasi</p>
            <p>&copy; 2026 Baswara Fin.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}