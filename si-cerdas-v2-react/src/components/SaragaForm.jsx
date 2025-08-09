import React, { useState } from 'react';
import { callGemini } from '../api/gemini';

const Modal = ({ title, content, onClose }) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
    <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-2xl">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold">{title}</h3>
        <button onClick={onClose} className="text-2xl">&times;</button>
      </div>
      <div>{content}</div>
    </div>
  </div>
);

const SaragaForm = () => {
  const initialFormState = {
    id: null,
    nama: '',
    nik: '',
    kk: '',
    rt: '',
  };

  const [formData, setFormData] = useState(initialFormState);
  const [wargaList, setWargaList] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [view, setView] = useState('list'); // 'list' or 'form'
  const [pasteData, setPasteData] = useState('');

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id.replace('saraga-', '')]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId !== null) {
      setWargaList(wargaList.map(item => item.id === editingId ? { ...formData, id: editingId } : item));
      setEditingId(null);
    } else {
      setWargaList([...wargaList, { ...formData, id: Date.now() }]);
    }
    setFormData(initialFormState);
    setView('list');
  };

  const handleEdit = (id) => {
    const itemToEdit = wargaList.find(item => item.id === id);
    if (itemToEdit) {
      setFormData(itemToEdit);
      setEditingId(id);
      setView('form');
    }
  };

  const handleDelete = (id) => {
    setWargaList(wargaList.filter(item => item.id !== id));
  };

  const handleAddNew = () => {
    setFormData(initialFormState);
    setEditingId(null);
    setView('form');
  };

  const autofillSaragaForm = async () => {
    if (!pasteData.trim()) {
        alert("Harap tempelkan data warga di dalam kotak teks.");
        return;
    }
    const schema = {
        type: "OBJECT",
        properties: {
            nama: { type: "STRING" },
            nik: { type: "STRING" },
            kk: { type: "STRING" },
            rt_rw: { type: "STRING" }
        },
        required: ["nama", "nik", "kk", "rt_rw"]
    };
    const prompt = `Ekstrak informasi berikut dari teks dan kembalikan sebagai JSON yang valid. Abaikan informasi lain. Teks: "${pasteData}"`;
    const result = await callGemini(prompt, null, schema);
    if (result) {
        setFormData(prev => ({
            ...prev,
            nama: result.nama || prev.nama,
            nik: result.nik || prev.nik,
            kk: result.kk || prev.kk,
            rt: result.rt_rw || prev.rt,
        }));
    } else {
        alert("Gagal mengekstrak data. Pastikan format teks benar.");
    }
  };

  if (view === 'list') {
    return (
      <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-slate-800">Data Warga Tersimpan</h2>
          <button onClick={handleAddNew} className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition duration-200">Tambah Data</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3 text-sm font-semibold">Nama</th>
                <th className="p-3 text-sm font-semibold">NIK</th>
                <th className="p-3 text-sm font-semibold">No. KK</th>
                <th className="p-3 text-sm font-semibold">RT/RW</th>
                <th className="p-3 text-sm font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {wargaList.map(item => (
                <tr key={item.id} className="border-b">
                  <td className="p-3">{item.nama}</td>
                  <td className="p-3">{item.nik}</td>
                  <td className="p-3">{item.kk}</td>
                  <td className="p-3">{item.rt}</td>
                  <td className="p-3 flex gap-2">
                    <button onClick={() => handleEdit(item.id)} className="text-blue-500 hover:text-blue-700"><i className="fas fa-edit"></i></button>
                    <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-700"><i className="fas fa-trash"></i></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-800">{editingId ? 'Edit Data Warga' : 'Tambah Data Warga'}</h2>
            <button type="button" onClick={() => setView('list')} className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-300 transition duration-200">Kembali</button>
        </div>
        <div className="mb-6">
          <label htmlFor="saraga-paste-box" className="block text-sm font-medium text-gray-700">Tempel Data Warga di Sini</label>
          <textarea id="saraga-paste-box" rows="4" value={pasteData} onChange={(e) => setPasteData(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" placeholder="Contoh: Nama: Budi Santoso, NIK: 3374..., No KK: 3374..., RT/RW: 001/005"></textarea>
          <button id="autofill-btn" onClick={autofillSaragaForm} className="mt-2 w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition duration-200 flex items-center justify-center gap-2"> <i className="fas fa-magic-wand-sparkles"></i> ✨ Isi Otomatis dari Teks </button>
        </div>
        <hr className="my-6" />
        <form id="form-saraga" className="space-y-6" onSubmit={handleSubmit}>
          <div><label htmlFor="saraga-nama" className="block text-sm font-medium text-gray-700">Nama Lengkap</label><div className="relative mt-1"><span className="absolute inset-y-0 left-0 flex items-center pl-3"><i className="fas fa-user text-gray-400"></i></span><input type="text" id="saraga-nama" onChange={handleChange} value={formData.nama} className="pl-10 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" /></div></div>
          <div><label htmlFor="saraga-nik" className="block text-sm font-medium text-gray-700">Nomor Induk Kependudukan (NIK)</label><div className="relative mt-1"><span className="absolute inset-y-0 left-0 flex items-center pl-3"><i className="fas fa-id-card text-gray-400"></i></span><input type="text" id="saraga-nik" onChange={handleChange} value={formData.nik} className="pl-10 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" /></div></div>
          <div><label htmlFor="saraga-kk" className="block text-sm font-medium text-gray-700">Nomor Kartu Keluarga (KK)</label><div className="relative mt-1"><span className="absolute inset-y-0 left-0 flex items-center pl-3"><i className="fas fa-users text-gray-400"></i></span><input type="text" id="saraga-kk" onChange={handleChange} value={formData.kk} className="pl-10 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" /></div></div>
          <div><label htmlFor="saraga-rt" className="block text-sm font-medium text-gray-700">RT/RW</label><div className="relative mt-1"><span className="absolute inset-y-0 left-0 flex items-center pl-3"><i className="fas fa-map-marker-alt text-gray-400"></i></span><input type="text" id="saraga-rt" placeholder="001/002" onChange={handleChange} value={formData.rt} className="pl-10 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm" /></div></div>
          <div className="flex justify-end pt-4">
            <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition duration-200">{editingId ? 'Update Data' : 'Simpan Data'}</button>
          </div>
        </form>
    </div>
  );
};

export default SaragaForm;