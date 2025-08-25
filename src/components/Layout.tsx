import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Home, MapPin, Clock, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'Início', href: '/', icon: Home },
    { name: 'Pontos Turísticos', href: '/pontos-turisticos', icon: MapPin },
    { name: 'Linha do Tempo', href: '/linha-do-tempo', icon: Clock },
  ];

  const isActive = (href: string) => router.pathname === href;

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-blue-400 hover:text-blue-300 transition-colors">
                Tour Virtual Uberlândia
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive(item.href)
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-300 hover:text-white p-2"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden pb-4">
              <nav className="flex flex-col space-y-2">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        isActive(item.href)
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-blue-400 mb-4">Contato</h3>
              <div className="space-y-2 text-gray-300">
                <p>Email: cultura@uberlandia.mg.gov.br</p>
                <p>Telefone: (34) 3239-2000</p>
                <p>Endereço: Av. João Naves de Ávila, 1121</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-blue-400 mb-4">Horários</h3>
              <div className="space-y-2 text-gray-300">
                <p>Segunda a Sexta: 8h às 17h30</p>
                <p>Sábados: 8h às 12h</p>
                <p>Domingos: Fechado</p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-blue-400 mb-4">Sobre o Projeto</h3>
              <p className="text-gray-300">
                Uma ferramenta cultural acessível para promover a preservação e difusão da história de Uberlândia.
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-400">
            <p>&copy; 2025 Tour Virtual Uberlândia. Desenvolvido para preservar nossa história cultural.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

