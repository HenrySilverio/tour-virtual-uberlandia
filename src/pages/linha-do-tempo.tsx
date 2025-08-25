import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Timeline from '@/components/Timeline';
import { timelineEvents } from '@/data/timeline';
import { Clock, Calendar, Building, Users, Landmark } from 'lucide-react';

const LinhaDoTempo: React.FC = () => {
  const categories = [
    { name: 'Fundação', icon: Users, color: 'bg-blue-500', count: timelineEvents.filter(e => e.category === 'foundation').length },
    { name: 'Cultura', icon: Calendar, color: 'bg-emerald-500', count: timelineEvents.filter(e => e.category === 'culture').length },
    { name: 'Arquitetura', icon: Building, color: 'bg-violet-500', count: timelineEvents.filter(e => e.category === 'architecture').length },
    { name: 'Desenvolvimento', icon: Landmark, color: 'bg-amber-500', count: timelineEvents.filter(e => e.category === 'development').length },
  ];

  return (
    <>
      <Head>
        <title>Linha do Tempo - Tour Virtual Uberlândia</title>
        <meta name="description" content="Acompanhe a evolução histórica de Uberlândia através dos séculos, desde a chegada dos bandeirantes até os dias atuais." />
      </Head>

      <div className="min-h-screen bg-gray-900">
        {/* Header Section */}
        <section className="bg-gradient-to-br from-blue-900 to-gray-900 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex items-center justify-center mb-6">
              <Clock className="w-12 h-12 text-blue-400 mr-4" />
              <h1 className="text-4xl md:text-5xl font-bold text-white">
                Linha do Tempo
              </h1>
            </div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Acompanhe a evolução histórica de Uberlândia através dos séculos, desde a chegada dos bandeirantes 
              em 1632 até os marcos culturais e arquitetônicos dos dias atuais.
            </p>
          </div>
        </section>

        {/* Categories Legend */}
        <section className="py-12 bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-white text-center mb-8">Categorias dos Eventos</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <div key={category.name} className="text-center">
                    <div className={`${category.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-white font-semibold mb-1">{category.name}</h3>
                    <p className="text-gray-400 text-sm">{category.count} eventos</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">
                História de Uberlândia
              </h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                Explore os momentos mais importantes que moldaram a identidade cultural e histórica da nossa cidade.
              </p>
            </div>
            
            <div className="bg-gray-800 rounded-lg p-8 text-center">
              <h3 className="text-2xl font-bold text-white mb-4">Linha do Tempo Interativa</h3>
              <p className="text-gray-300 mb-6">
                Em breve disponibilizaremos uma linha do tempo interativa completa com todos os marcos históricos de Uberlândia.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">1632</div>
                  <div className="text-gray-300">Chegada dos Bandeirantes</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">1888</div>
                  <div className="text-gray-300">Fundação de Uberlândia</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">1917</div>
                  <div className="text-gray-300">Palácio dos Leões</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">2012</div>
                  <div className="text-gray-300">Teatro Municipal</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-16 bg-gray-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-12">
              Marcos Históricos
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-blue-400 mb-2">
                  {new Date().getFullYear() - 1632}
                </div>
                <div className="text-gray-300">Anos desde a chegada dos bandeirantes</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-blue-400 mb-2">
                  {new Date().getFullYear() - 1888}
                </div>
                <div className="text-gray-300">Anos desde a fundação</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-blue-400 mb-2">
                  {timelineEvents.length}
                </div>
                <div className="text-gray-300">Eventos históricos documentados</div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              Explore os Locais Históricos
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Agora que você conhece a história, visite os pontos turísticos que preservam essas memórias.
            </p>
            <Link
              href="/pontos-turisticos"
              className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition-colors duration-200 text-lg"
            >
              <Building className="w-6 h-6 mr-2" />
              Ver Pontos Turísticos
            </Link>
          </div>
        </section>
      </div>
    </>
  );
};

export default LinhaDoTempo;

