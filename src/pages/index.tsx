import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { MapPin, Clock, Camera, Users } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <>
      <Head>
        <title>Tour Virtual Interativo da História de Uberlândia</title>
        <meta name="description" content="Explore a rica história e cultura de Uberlândia através de um tour virtual interativo pelos principais pontos turísticos da cidade." />
      </Head>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-gray-900 to-black py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Tour Virtual Interativo da
            <span className="block text-blue-400">História de Uberlândia</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Explore a rica história e cultura de Uberlândia através de um tour virtual pelos principais pontos turísticos da cidade.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/pontos-turisticos"
              className="inline-flex items-center px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200"
            >
              <MapPin className="w-5 h-5 mr-2" />
              Explorar Pontos Turísticos
            </Link>
            <Link
              href="/linha-do-tempo"
              className="inline-flex items-center px-8 py-3 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-lg transition-colors duration-200"
            >
              <Clock className="w-5 h-5 mr-2" />
              Ver Linha do Tempo
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Descubra Uberlândia
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Uma jornada interativa pela história, cultura e arquitetura da segunda maior cidade de Minas Gerais.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Pontos Turísticos</h3>
              <p className="text-gray-300">
                Explore os principais marcos históricos e culturais da cidade.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Linha do Tempo</h3>
              <p className="text-gray-300">
                Acompanhe a evolução histórica de Uberlândia através dos séculos.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Camera className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Experiência Visual</h3>
              <p className="text-gray-300">
                Imagens históricas e contemporâneas dos locais mais importantes.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-orange-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Acessibilidade</h3>
              <p className="text-gray-300">
                Conteúdo acessível para todos, promovendo a inclusão cultural.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Preservando Nossa História
              </h2>
              <p className="text-lg text-gray-300 mb-6">
                Uberlândia, fundada em 1888, é uma cidade rica em história e cultura. Localizada no Triângulo Mineiro, 
                a cidade cresceu de um pequeno povoado para se tornar a segunda maior cidade de Minas Gerais.
              </p>
              <p className="text-lg text-gray-300 mb-8">
                Este tour virtual foi criado como uma ferramenta cultural acessível para promover a preservação e 
                difusão da história de Uberlândia, permitindo que pessoas de todas as idades e localidades possam 
                conhecer e valorizar nosso patrimônio histórico e cultural.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">136</div>
                  <div className="text-gray-300">Anos de História</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">3</div>
                  <div className="text-gray-300">Pontos Turísticos</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg p-8 text-center">
                <h3 className="text-2xl font-bold text-white mb-4">Objetivo do Projeto</h3>
                <p className="text-white/90 mb-6">
                  Criar uma ferramenta cultural acessível que promova a preservação e difusão da história de Uberlândia, 
                  conectando as pessoas com seu patrimônio cultural.
                </p>
                <div className="flex justify-center space-x-4">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                  <div className="w-3 h-3 bg-white/70 rounded-full"></div>
                  <div className="w-3 h-3 bg-white/40 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Comece Sua Jornada Agora
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Explore os pontos turísticos históricos de Uberlândia e descubra as histórias que moldaram nossa cidade.
          </p>
          <Link
            href="/pontos-turisticos"
            className="inline-flex items-center px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition-colors duration-200 text-lg"
          >
            <MapPin className="w-6 h-6 mr-2" />
            Iniciar Tour Virtual
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;

