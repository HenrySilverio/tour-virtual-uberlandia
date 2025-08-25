import React from 'react';
import { GetStaticProps, GetStaticPaths } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Calendar, ArrowLeft, Play } from 'lucide-react';
import { TouristSpot } from '@/types';
import { touristSpots } from '@/data/touristSpots';

interface TouristSpotDetailProps {
  spot: TouristSpot;
}

const TouristSpotDetail: React.FC<TouristSpotDetailProps> = ({ spot }) => {
  return (
    <>
      <Head>
        <title>{spot.name} - Tour Virtual Uberlândia</title>
        <meta name="description" content={spot.description} />
      </Head>

      <div className="min-h-screen bg-gray-900">
        {/* Back Button */}
        <div className="bg-gray-800 py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/pontos-turisticos"
              className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar aos Pontos Turísticos
            </Link>
          </div>
        </div>

        {/* Hero Section */}
        <section className="relative h-96 md:h-[500px]">
          <Image
            src={spot.image}
            alt={spot.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                {spot.name}
              </h1>
              <div className="flex flex-wrap items-center gap-6 text-gray-200">
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  <span>{spot.location}</span>
                </div>
                {spot.yearBuilt && (
                  <div className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    <span>Construído em {spot.yearBuilt}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <h2 className="text-3xl font-bold text-white mb-6">Sobre o Local</h2>
                <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                  {spot.description}
                </p>

                <h3 className="text-2xl font-bold text-white mb-6">História e Importância Cultural</h3>
                <div className="prose prose-invert max-w-none">
                  <p className="text-gray-300 leading-relaxed">
                    {spot.historicalInfo}
                  </p>
                </div>

                {/* Video Section Placeholder */}
                <div className="mt-12">
                  <h3 className="text-2xl font-bold text-white mb-6">Tour Virtual</h3>
                  <div className="bg-gray-800 rounded-lg p-8 text-center">
                    <div className="bg-gray-700 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                      <Play className="w-8 h-8 text-blue-400" />
                    </div>
                    <h4 className="text-xl font-semibold text-white mb-2">Vídeo em Breve</h4>
                    <p className="text-gray-300">
                      Em breve disponibilizaremos um tour virtual em 360° deste local histórico.
                    </p>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="bg-gray-800 rounded-lg p-6 sticky top-8">
                  <h3 className="text-xl font-bold text-white mb-4">Informações</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-blue-400 mb-1">Localização</h4>
                      <p className="text-gray-300">{spot.location}</p>
                    </div>
                    {spot.yearBuilt && (
                      <div>
                        <h4 className="font-semibold text-blue-400 mb-1">Ano de Construção</h4>
                        <p className="text-gray-300">{spot.yearBuilt}</p>
                      </div>
                    )}
                    <div>
                      <h4 className="font-semibold text-blue-400 mb-1">Visitação</h4>
                      <p className="text-gray-300">Consulte horários específicos no site oficial da Prefeitura de Uberlândia</p>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-gray-700">
                    <h4 className="font-semibold text-white mb-3">Compartilhar</h4>
                    <p className="text-sm text-gray-400">
                      Compartilhe este ponto turístico com seus amigos e ajude a preservar nossa história.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Spots */}
        <section className="py-16 bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">
              Outros Pontos Turísticos
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {touristSpots
                .filter((s) => s.id !== spot.id)
                .slice(0, 2)
                .map((relatedSpot) => (
                  <Link
                    key={relatedSpot.id}
                    href={`/pontos-turisticos/${relatedSpot.id}`}
                    className="group block bg-gray-700 rounded-lg overflow-hidden hover:bg-gray-600 transition-colors"
                  >
                    <div className="flex">
                      <div className="relative w-32 h-24 flex-shrink-0">
                        <Image
                          src={relatedSpot.image}
                          alt={relatedSpot.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="p-4 flex-1">
                        <h3 className="font-semibold text-white group-hover:text-blue-400 transition-colors">
                          {relatedSpot.name}
                        </h3>
                        <p className="text-sm text-gray-300 mt-1 line-clamp-2">
                          {relatedSpot.description}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = touristSpots.map((spot) => ({
    params: { id: spot.id },
  }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const spot = touristSpots.find((s) => s.id === params?.id);

  if (!spot) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      spot,
    },
  };
};

export default TouristSpotDetail;

