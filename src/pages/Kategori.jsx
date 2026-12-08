export default function Kategori() {
  return (
    <main className="container mx-auto px-6 py-10 flex-grow">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Kategori Transaksi</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {['Makanan', 'Transport', 'Gaji', 'Belanja', 'Hiburan', 'Kesehatan', 'Pendidikan', 'Lainnya'].map((kat) => (
          <div key={kat} className="bg-white p-4 text-center rounded-lg shadow-sm border border-gray-100 hover:border-blue-500 cursor-pointer transition">
            <p className="font-medium text-gray-700">{kat}</p>
          </div>
        ))}
      </div>
    </main>
  );
}