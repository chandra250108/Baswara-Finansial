export default function Bantuan() {
  return (
    <main className="container mx-auto px-6 py-10 flex-grow">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Pusat Bantuan (FAQ)</h2>
      <div className="space-y-4">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-bold text-gray-800 mb-2">Bagaimana cara menambah transaksi?</h3>
          <p className="text-gray-600">Buka menu Transaksi, isi form, lalu klik tombol Simpan Transaksi.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-bold text-gray-800 mb-2">Apakah data saya aman?</h3>
          <p className="text-gray-600">Data Anda disimpan secara lokal di perangkat Anda.</p>
        </div>
        {/* Tambahan Kontak */}
        <div className="bg-blue-50 border border-blue-200 p-6 rounded-xl shadow-sm mt-8">
          <h3 className="font-bold text-blue-900 mb-2 text-lg">Butuh Bantuan Lain?</h3>
          <p className="text-blue-700 mb-4">Hubungi tim support kami melalui:</p>
          <div className="flex flex-col gap-2 text-blue-800 font-medium">
            <p>📞 Telepon / WhatsApp: +62 812-3456-7890</p>
            <p>✉️ Email: support@baswarafin.com</p>
            <p>🕒 Jam Operasional: Senin - Jumat (08.00 - 17.00 WIB)</p>
          </div>
        </div>
      </div>
    </main>
  );
}