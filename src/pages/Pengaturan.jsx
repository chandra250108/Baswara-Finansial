export default function Pengaturan() {
  return (
    <main className="container mx-auto px-6 py-10 flex-grow">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Pengaturan Aplikasi</h2>
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <div className="flex justify-between items-center border-b pb-4 mb-4">
          <div>
            <p className="font-bold text-gray-800">Mode Gelap</p>
            <p className="text-sm text-gray-500">Ubah tema aplikasi menjadi gelap.</p>
          </div>
          <input type="checkbox" className="w-5 h-5" />
        </div>
        <div className="flex justify-between items-center">
          <div>
            <p className="font-bold text-gray-800">Notifikasi Email</p>
            <p className="text-sm text-gray-500">Terima laporan bulanan via email.</p>
          </div>
          <input type="checkbox" className="w-5 h-5" defaultChecked />
        </div>
      </div>
    </main>
  );
}