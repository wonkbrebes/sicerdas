import React, { useState } from 'react';
import './index.css'; // Use index.css for global styles
import Login from './components/Login';
import Register from './components/Register';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MainContent from './components/MainContent';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(true); // true for login, false for register
  const [currentPage, setCurrentPage] = useState('page-dashboard'); // State for current dashboard page
  const [pageTitle, setPageTitle] = useState('Dashboard'); // State for header title

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleRegister = () => {
    setShowLogin(true);
    alert('Registrasi berhasil! Silakan login.');
  };

  const toggleAuthForms = (e) => {
    e.preventDefault();
    setShowLogin(!showLogin);
  };

  const handleNavigate = (pageId) => {
    setCurrentPage(pageId);
    // Update page title based on pageId (this can be more sophisticated later)
    const titles = {
      'page-menu-utama': 'Menu Utama',
      'page-dashboard': 'Dashboard',
      'page-sigita': 'Formulir Data Balita (SiGita)',
      'page-sigirema': 'Formulir Data Remaja (SiGirema)',
      'page-sigilansa': 'Formulir Data Lansia (SiGilansa)',
      'page-saraga': 'Formulir Data Warga (Saraga)',
      'page-laporan': 'Laporan Data Kesehatan',
      'page-pusat-informasi': 'Tanya AI',
      'page-pengumuman': 'Buat Pengumuman',
      'page-profil': 'Profil Admin',
    };
    setPageTitle(titles[pageId] || 'SiCerdas');
  };

  const DashboardPage = () => (
    <div className="relative min-h-screen lg:flex bg-slate-100">
      <Sidebar onNavigate={handleNavigate} />
      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-64">
        <Header pageTitle={pageTitle} />
        <MainContent currentPage={currentPage} />
      </div>
      
      {/* AI Assistant Floating Action Button */}
      <button className="fixed bottom-6 right-6 bg-indigo-600 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:bg-indigo-700 transition-transform hover:scale-110">
          <i className="fas fa-robot text-2xl"></i>
      </button>
    </div>
  );

  return (
    <div className="bg-slate-100">
      {isLoggedIn ? (
        <DashboardPage />
      ) : (
        <div className="flex items-center justify-center min-h-screen bg-indigo-50 p-4">
          <div className="relative flex flex-col w-full max-w-4xl mx-auto bg-white shadow-2xl rounded-2xl md:flex-row">
            {/* Left side with information */}
            <div className="relative p-8 md:p-12 md:w-1/2 bg-indigo-600 text-white rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-3">
                  <img src="/logo.png" alt="SiCerdas Logo" className="w-12 h-12" />
                  <h1 className="text-3xl font-bold">SiCerdas</h1>
                </div>
                <p className="mt-4 text-indigo-200">
                  Program inovasi digital untuk meningkatkan akses dan penyebaran informasi kesehatan secara cepat, tepat, dan berkelanjutan.
                </p>
                <div className="mt-8 space-y-6 border-t border-indigo-500 pt-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-indigo-500 text-white p-3 rounded-full flex-shrink-0">
                      <i className="fas fa-bullhorn"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold">Edukasi Efisien</h3>
                      <p className="text-sm text-indigo-200">Mendukung penyampaian edukasi kesehatan kepada masyarakat.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-indigo-500 text-white p-3 rounded-full flex-shrink-0">
                      <i className="fas fa-database"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold">Data Terpusat</h3>
                      <p className="text-sm text-indigo-200">Menyediakan data kesehatan warga berbasis RT/RW untuk perencanaan.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-indigo-500 text-white p-3 rounded-full flex-shrink-0">
                      <i className="fas fa-users-cog"></i>
                    </div>
                    <div>
                      <h3 className="font-semibold">Kapasitas Kader</h3>
                      <p className="text-sm text-indigo-200">Meningkatkan kapasitas kader dalam pengelolaan data digital.</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Background decoration */}
              <div className="absolute top-0 right-0 -mt-12 -mr-12 w-48 h-48 bg-indigo-500 rounded-full opacity-30"></div>
              <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-32 h-32 bg-indigo-500 rounded-full opacity-30"></div>
            </div>

            {showLogin ? (
              <Login onLogin={handleLogin} onToggleForm={toggleAuthForms} />
            ) : (
              <Register onRegister={handleRegister} onToggleForm={toggleAuthForms} />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;