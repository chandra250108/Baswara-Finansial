import { useState } from "react";
import { Button } from "../components/ui/button";

export default function Profil() {
  const [isEdit, setIsEdit] = useState(false);
  const [profil, setProfil] = useState({
    nama: "Chandra",
    email: "chandra@example.com",
    telepon: "+62 812 3456 7890",
  });

  const handleChange = (e) => {
    setProfil({ ...profil, [e.target.name]: e.target.value });
  };

  return (
    <main className="container mx-auto px-6 py-10 flex-grow">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Profil Pengguna</h2>
      <div className="bg-white p-8 rounded-xl shadow-sm max-w-2xl relative">
        
        {/* Tombol Edit / Simpan */}
        <div className="absolute top-6 right-6">
          {isEdit ? (
            <Button onClick={() => setIsEdit(false)} className="bg-green-600 hover:bg-green-700">
              Simpan
            </Button>
          ) : (
            <Button onClick={() => setIsEdit(true)} variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
              Edit Profil
            </Button>
          )}
        </div>

        <div className="flex items-center gap-6 mb-6 border-b pb-6">
          <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl font-bold">
            {profil.nama.charAt(0)}
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">{profil.nama}</h3>
            <p className="text-gray-500">Mahasiswa Ilkom 2026</p>
          </div>
        </div>

        <div className="space-y-4 text-gray-700">
          <div>
            <p className="text-sm text-gray-400">Nama Lengkap</p>
            {isEdit ? (
              <input type="text" name="nama" value={profil.nama} onChange={handleChange} className="w-full border p-2 rounded mt-1" />
            ) : (
              <p className="font-medium">{profil.nama}</p>
            )}
          </div>
          <div>
            <p className="text-sm text-gray-400">Email</p>
            {isEdit ? (
              <input type="email" name="email" value={profil.email} onChange={handleChange} className="w-full border p-2 rounded mt-1" />
            ) : (
              <p className="font-medium">{profil.email}</p>
            )}
          </div>
          <div>
            <p className="text-sm text-gray-400">No. Telepon</p>
            {isEdit ? (
              <input type="text" name="telepon" value={profil.telepon} onChange={handleChange} className="w-full border p-2 rounded mt-1" />
            ) : (
              <p className="font-medium">{profil.telepon}</p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}