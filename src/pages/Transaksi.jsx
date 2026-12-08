import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "../components/ui/button";
import { dataTransaksi } from "../data/dummyData";

// 1. Skema Validasi menggunakan Zod (Sesuai PDF)
const transaksiSchema = z.object({
  keterangan: z.string().min(3, { message: "Keterangan minimal 3 karakter" }),
  nominal: z.string().min(1, { message: "Nominal wajib diisi" }),
  kategori: z.string().min(1, { message: "Pilih kategori" }),
});

export default function Transaksi() {
  // 2. State untuk menyimpan daftar transaksi (useState)
  const [transaksi, setTransaksi] = useState(dataTransaksi);

  // 3. Setup React Hook Form + Zod
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(transaksiSchema),
  });

  // 4. Fungsi ketika form disubmit
  const onSubmit = (data) => {
    // Tambahkan data baru ke state
    const newData = {
      id: Date.now(),
      tanggal: new Date().toLocaleDateString("id-ID", { day: '2-digit', month: 'short', year: 'numeric' }),
      keterangan: data.keterangan,
      kategori: data.kategori,
      nominal: `- Rp ${Number(data.nominal).toLocaleString('id-ID')}`, // Format ke Rupiah
      tipe: data.kategori === "Pemasukan" ? "masuk" : "keluar",
    };

    setTransaksi([newData, ...transaksi]);
    reset(); // Kosongkan form setelah submit
    alert("Transaksi berhasil ditambahkan!");
  };

  return (
    <main className="container mx-auto px-6 py-10 flex-grow">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Kolom Kiri: Form Tambah Transaksi */}
        <div className="bg-white p-6 rounded-xl shadow-sm h-fit">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Tambah Transaksi</h2>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Input Keterangan */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Keterangan</label>
              <input
                type="text"
                {...register("keterangan")}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Beli buku, Gaji, dll"
              />
              {errors.keterangan && <p className="text-red-500 text-xs mt-1">{errors.keterangan.message}</p>}
            </div>

            {/* Input Nominal */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nominal (Angka)</label>
              <input
                type="number"
                {...register("nominal")}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="50000"
              />
              {errors.nominal && <p className="text-red-500 text-xs mt-1">{errors.nominal.message}</p>}
            </div>

            {/* Select Kategori */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
              <select
                {...register("kategori")}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">-- Pilih Kategori --</option>
                <option value="Pemasukan">Pemasukan</option>
                <option value="Belanja">Belanja</option>
                <option value="Makanan">Makanan</option>
              </select>
              {errors.kategori && <p className="text-red-500 text-xs mt-1">{errors.kategori.message}</p>}
            </div>

            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 mt-2">
              Simpan Transaksi
            </Button>
          </form>
        </div>

        {/* Kolom Kanan: Tabel Transaksi */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Daftar Transaksi</h2>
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
                {transaksi.map((trx) => (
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

      </div>
    </main>
  );
}