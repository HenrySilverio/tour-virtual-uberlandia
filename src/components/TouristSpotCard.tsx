import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Calendar, ExternalLink } from 'lucide-react';
import { TouristSpot } from '@/types';

interface TouristSpotCardProps {
  spot: TouristSpot;
}

const TouristSpotCard: React.FC<TouristSpotCardProps> = ({ spot }) => {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
      <div className="relative h-64 w-full">
        <Image
          src={spot.image}
          alt={spot.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-xl font-bold text-white mb-2">{spot.name}</h3>
          <div className="flex items-center text-gray-200 text-sm">
            <MapPin className="w-4 h-4 mr-1" />
            <span>{spot.location}</span>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <p className="text-gray-300 mb-4 line-clamp-3">{spot.description}</p>
        
        <div className="flex items-center justify-between mb-4">
          {spot.yearBuilt && (
            <div className="flex items-center text-blue-400 text-sm">
              <Calendar className="w-4 h-4 mr-1" />
              <span>Construído em {spot.yearBuilt}</span>
            </div>
          )}
        </div>
        
        <Link
          href={`/pontos-turisticos/${spot.id}`}
          className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors duration-200"
        >
          <span>Explorar</span>
          <ExternalLink className="w-4 h-4 ml-2" />
        </Link>
      </div>
    </div>
  );
};

export default TouristSpotCard;

