import { dataTransaksi } from "../data/dummyData";
import { Button } from "./ui/button"; 
import { useNavigate } from "react-router-dom"; // Tambahan untuk navigasi

export default function TransactionTable() {
  const navigate = useNavigate(); // Inisialisasi fungsi navigasi

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mt-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Riwayat Transaksi Terakhir</h2>
        
        {/* Tombol ini sekarang sudah diberi onClick untuk pindah ke halaman /transaksi */}
        <Button 
          onClick={() => navigate("/transaksi")} 
          className="bg-blue-600 hover:bg-blue-700"
        >
          + Tambah Transaksi
        </Button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider border-b-2 border-gray-200">
              <th className="py-3 px-4 font-semibold">Tanggal</th>
              <th className="py-3 px-4 font-semibold">Keterangan</th>
              <th className="py-3 px-4 font-semibold">Kategori</th>
              <th className="py-3 px-4 font-semibold">Nominal</th>
            </tr>
          </thead>
          <tbody className="text-gray-700 text-sm">
            {dataTransaksi.map((trx) => (
              <tr key={trx.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-4 px-4">{trx.tanggal}</td>
                <td className="py-4 px-4 font-medium">{trx.keterangan}</td>
                <td className="py-4 px-4">
                  <span className={`py-1 px-3 rounded-full text-xs font-semibold ${trx.tipe === 'masuk' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                    {trx.kategori}
                  </span>
                </td>
                <td className={`py-4 px-4 font-semibold ${trx.tipe === 'masuk' ? 'text-green-500' : 'text-red-500'}`}>
                  {trx.nominal}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}