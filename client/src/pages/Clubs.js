import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { clubsAPI } from '../services/api';
import { Users, Trophy } from 'lucide-react';

const Clubs = () => {
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadClubs();
  }, []);

  const loadClubs = async () => {
    try {
      const response = await clubsAPI.getAll();
      setClubs(response.data);
    } catch (error) {
      console.error('Error loading clubs:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Clubes</h1>
          <p className="text-gray-600">Instituciones afiliadas a la FTN</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clubs.map((club) => (
              <Link
                key={club._id}
                to={`/clubes/${club._id}`}
                className="card hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start space-x-4">
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: club.colors?.primary || '#1e40af' }}
                  >
                    <span className="text-white font-bold text-2xl">
                      {club.name.charAt(0)}
                    </span>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{club.name}</h3>
                    {club.shortName && (
                      <p className="text-sm text-gray-600 mb-3">{club.shortName}</p>
                    )}
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Users size={16} className="mr-1" />
                        <span>{club.totalSwimmers || 0} nadadores</span>
                      </div>
                      <div className="flex items-center">
                        <Trophy size={16} className="mr-1" />
                        <span>
                          {(club.totalMedals?.gold || 0) + 
                           (club.totalMedals?.silver || 0) + 
                           (club.totalMedals?.bronze || 0)} medallas
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Clubs;
