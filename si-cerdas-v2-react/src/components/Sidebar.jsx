import React from 'react';

const Sidebar = ({ onNavigate }) => {
  return (
    <aside className="fixed inset-y-0 left-0 bg-slate-800 text-slate-300 w-64 transform -translate-x-full lg:translate-x-0 transition-transform duration-300 ease-in-out z-30 flex flex-col">
      {/* Sidebar Header */}
      <div className="flex items-center justify-center h-20 border-b border-slate-700 flex-shrink-0">
        <i className="fas fa-heart-pulse text-3xl text-indigo-400"></i>
        <h1 className="text-2xl font-bold ml-3 text-white">SiCerdas</h1>
      </div>
      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        
        <a href="#" onClick={() => onNavigate('page-dashboard')} className="sidebar-link flex items-center px-4 py-2.5 rounded-lg transition duration-200 hover:bg-slate-700"><i className="fas fa-chart-pie w-6 text-center"></i><span className="ml-4">Dashboard</span></a>
        <p className="px-4 pt-4 pb-2 text-xs font-semibold text-slate-500 uppercase">Input Data</p>
        <a href="#" onClick={() => onNavigate('page-sigita')} className="sidebar-link flex items-center px-4 py-2.5 rounded-lg transition duration-200 hover:bg-slate-700"><i className="fas fa-baby w-6 text-center"></i><span className="ml-4">Data Balita (SiGita)</span></a>
        <a href="#" onClick={() => onNavigate('page-sigirema')} className="sidebar-link flex items-center px-4 py-2.5 rounded-lg transition duration-200 hover:bg-slate-700"><i className="fas fa-child-reaching w-6 text-center"></i><span className="ml-4">Data Remaja (SiGirema)</span></a>
        <a href="#" onClick={() => onNavigate('page-sigilansa')} className="sidebar-link flex items-center px-4 py-2.5 rounded-lg transition duration-200 hover:bg-slate-700"><i className="fas fa-person-cane w-6 text-center"></i><span className="ml-4">Data Lansia (SiGilansa)</span></a>
        <a href="#" onClick={() => onNavigate('page-saraga')} className="sidebar-link flex items-center px-4 py-2.5 rounded-lg transition duration-200 hover:bg-slate-700"><i className="fas fa-users w-6 text-center"></i><span className="ml-4">Data Warga (Saraga)</span></a>
        <p className="px-4 pt-4 pb-2 text-xs font-semibold text-slate-500 uppercase">Lainnya</p>
        <a href="#" onClick={() => onNavigate('page-laporan')} className="sidebar-link flex items-center px-4 py-2.5 rounded-lg transition duration-200 hover:bg-slate-700"><i className="fas fa-file-alt w-6 text-center"></i><span className="ml-4">Laporan</span></a>
        <a href="#" onClick={() => onNavigate('page-pusat-informasi')} className="sidebar-link flex items-center px-4 py-2.5 rounded-lg transition duration-200 hover:bg-slate-700"><i className="fas fa-comments w-6 text-center"></i><span className="ml-4">Tanya AI</span></a>
        <a href="#" onClick={() => onNavigate('page-pengumuman')} className="sidebar-link flex items-center px-4 py-2.5 rounded-lg transition duration-200 hover:bg-slate-700"><i className="fas fa-bullhorn w-6 text-center"></i><span className="ml-4">Buat Pengumuman</span></a>
        <a href="#" onClick={() => onNavigate('page-profil')} className="sidebar-link flex items-center px-4 py-2.5 rounded-lg transition duration-200 hover:bg-slate-700"><i className="fas fa-user-cog w-6 text-center"></i><span className="ml-4">Profil Admin</span></a>
      </nav>
    </aside>
  );
};

export default Sidebar;
