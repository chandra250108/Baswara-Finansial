import { useState, useEffect } from "react";

export default function Laporan() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect berjalan saat halaman pertama kali dibuka
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then((response) => response.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      });
  }, []); // Array kosong berarti hanya berjalan sekali

  return (
    <main className="container mx-auto px-6 py-10 flex-grow">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Laporan Aktivitas (API)</h2>
      
      {loading ? (
        <p className="text-blue-500 animate-pulse">Memuat data laporan...</p>
      ) : (
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <ul className="space-y-4">
            {data.map((item) => (
              <li key={item.id} className="border-b pb-2">
                <span className="font-semibold text-blue-600">Laporan #{item.id}:</span> {item.title}
              </li>
            ))}
          </ul>
        </div>
      )}
    </main>
  );
}