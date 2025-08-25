import React from 'react';
import Head from 'next/head';
import TouristSpotCard from '@/components/TouristSpotCard';
import { touristSpots } from '@/data/touristSpots';
import { MapPin } from 'lucide-react';

const PontosTuristicos: React.FC = () => {
  return (
    <>
      <Head>
        <title>Pontos Turísticos - Tour Virtual Uberlândia</title>
        <meta name="description" content="Explore os principais pontos turísticos históricos de Uberlândia: Museu Municipal, Teatro Municipal e Mercado Municipal." />
      </Head>

      <div className="min-h-screen bg-gray-900">
        {/* Header Section */}
        <section className="bg-gradient-to-br from-blue-900 to-gray-900 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex items-center justify-center mb-6">
              <MapPin className="w-12 h-12 text-blue-400 mr-4" />
              <h1 className="text-4xl md:text-5xl font-bold text-white">
                Pontos Turísticos
              </h1>
            </div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Descubra os marcos históricos e culturais que contam a história de Uberlândia. 
              Cada local preserva memórias importantes da formação e desenvolvimento da nossa cidade.
            </p>
          </div>
        </section>

        {/* Tourist Spots Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {touristSpots.map((spot) => (
                <TouristSpotCard key={spot.id} spot={spot} />
              ))}
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="py-16 bg-gray-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              Patrimônio Histórico e Cultural
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Os pontos turísticos apresentados neste tour virtual representam marcos importantes da história de Uberlândia. 
              Cada um deles possui características arquitetônicas únicas e desempenhou papéis fundamentais no desenvolvimento 
              cultural, social e econômico da cidade.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-400 mb-2">1917</div>
                <div className="text-gray-300">Museu Municipal inaugurado</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-400 mb-2">1944</div>
                <div className="text-gray-300">Mercado Municipal construído</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-400 mb-2">2012</div>
                <div className="text-gray-300">Teatro Municipal inaugurado</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default PontosTuristicos;

