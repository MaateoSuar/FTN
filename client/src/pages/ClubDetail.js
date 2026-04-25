import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { clubsAPI } from '../services/api';
import { ArrowLeft, Users, Trophy, Mail, Phone, Globe } from 'lucide-react';

const ClubDetail = () => {
  const { id } = useParams();
  const [club, setClub] = useState(null);
  const [swimmers, setSwimmers] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadClub();
  }, [id]);

  const loadClub = async () => {
    try {
      setLoading(true);
      const [clubRes, statsRes] = await Promise.all([
        clubsAPI.getOne(id),
        clubsAPI.getStats(id)
      ]);
      setClub(clubRes.data.club);
      setSwimmers(clubRes.data.swimmers);
      setStats(statsRes.data);
    } catch (error) {
      console.error('Error loading club:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!club) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Club no encontrado</p>
          <Link to="/clubes" className="btn-primary">Volver a Clubes</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/clubes" className="flex items-center text-primary-600 hover:text-primary-700 mb-6">
          <ArrowLeft size={20} className="mr-2" />
          <span>Volver a Clubes</span>
        </Link>

        <div className="card mb-6">
          <div className="flex items-start space-x-6">
            <div 
              className="w-24 h-24 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: club.colors?.primary || '#1e40af' }}
            >
              <span className="text-white font-bold text-4xl">
                {club.name.charAt(0)}
              </span>
            </div>
            
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">{club.name}</h1>
              {club.shortName && (
                <p className="text-xl text-gray-600 mb-4">{club.shortName}</p>
              )}
              
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                {club.email && (
                  <div className="flex items-center">
                    <Mail size={16} className="mr-2" />
                    <a href={`mailto:${club.email}`} className="hover:text-primary-600">
                      {club.email}
                    </a>
                  </div>
                )}
                {club.phone && (
                  <div className="flex items-center">
                    <Phone size={16} className="mr-2" />
                    <span>{club.phone}</span>
                  </div>
                )}
                {club.website && (
                  <div className="flex items-center">
                    <Globe size={16} className="mr-2" />
                    <a href={club.website} target="_blank" rel="noopener noreferrer" className="hover:text-primary-600">
                      Sitio web
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Nadadores</p>
                  <p className="text-3xl font-bold text-primary-600">{stats.totalSwimmers}</p>
                </div>
                <Users className="text-primary-600" size={32} />
              </div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Medallas de Oro</p>
                  <p className="text-3xl font-bold text-yellow-600">{stats.medals.gold}</p>
                </div>
                <Trophy className="text-yellow-600" size={32} />
              </div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Medallas de Plata</p>
                  <p className="text-3xl font-bold text-gray-400">{stats.medals.silver}</p>
                </div>
                <Trophy className="text-gray-400" size={32} />
              </div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Medallas de Bronce</p>
                  <p className="text-3xl font-bold text-orange-600">{stats.medals.bronze}</p>
                </div>
                <Trophy className="text-orange-600" size={32} />
              </div>
            </div>
          </div>
        )}

        <div className="card">
          <h2 className="text-2xl font-bold mb-4">Nadadores del Club</h2>
          {swimmers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {swimmers.map((swimmer) => (
                <Link
                  key={swimmer._id}
                  to={`/nadadores/${swimmer._id}`}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <h3 className="font-bold text-lg mb-1">
                    {swimmer.firstName} {swimmer.lastName}
                  </h3>
                  <div className="flex items-center space-x-2 text-xs">
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded">
                      {swimmer.currentCategory}
                    </span>
                    <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded">
                      {swimmer.gender === 'M' ? 'M' : 'F'}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-gray-600 text-center py-8">No hay nadadores registrados</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClubDetail;
