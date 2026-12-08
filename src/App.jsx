import StatCard from "./components/StatCard";
import TransactionTable from "./components/TransactionTable";

function App() {
  return (
    <div className="bg-gray-50 text-gray-800 font-sans flex flex-col min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 text-white rounded-lg flex items-center justify-center font-bold text-xl">B</div>
            <span className="text-2xl font-bold text-blue-900 tracking-wide">Baswara<span className="text-blue-600">Fin</span></span>
          </div>
          <nav>
            <ul className="flex space-x-6 font-medium text-gray-600">
              <li><a href="#" className="text-blue-600 font-bold">Dashboard</a></li>
              <li><a href="#" className="hover:text-blue-600 transition">Transaksi</a></li>
              <li><a href="#" className="hover:text-blue-600 transition">Laporan</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Main Content (Dashboard) */}
      <main className="container mx-auto px-6 py-10 flex-grow">
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Ringkasan Bulan Ini</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard title="Total Saldo" amount="Rp 15.500.000" desc="↑ 12% dari bulan lalu" color="border-blue-500" />
            <StatCard title="Pemasukan" amount="Rp 5.000.000" desc="Gaji & Freelance" color="border-green-500" />
            <StatCard title="Pengeluaran" amount="Rp 2.200.000" desc="Makan, Transport, Belanja" color="border-red-500" />
          </div>
        </section>
        
        <TransactionTable />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-400 text-white rounded flex items-center justify-center font-bold text-sm">B</div>
            <span className="text-xl font-bold text-gray-700">BaswaraFin</span>
          </div>
          <div className="text-center text-gray-500 text-sm md:max-w-md">
            <p>Baswara Fin adalah sistem informasi manajemen keuangan pribadi yang membantu kamu mencatat pemasukan dan pengeluaran dengan mudah.</p>
          </div>
          <div className="text-right text-gray-500 text-sm">
            <p className="font-bold text-gray-700 mb-1">Informasi</p>
            <p>Tentang Kami</p>
            <p>&copy; 2026 Baswara Fin.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;