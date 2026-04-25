import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { competitionsAPI } from '../services/api';
import { Calendar, Trophy, Users, TrendingUp, ArrowRight } from 'lucide-react';

const Home = () => {
  const [upcomingCompetitions, setUpcomingCompetitions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUpcomingCompetitions();
  }, []);

  const loadUpcomingCompetitions = async () => {
    try {
      const response = await competitionsAPI.getAll({ status: 'upcoming' });
      setUpcomingCompetitions(response.data.slice(0, 3));
    } catch (error) {
      console.error('Error loading competitions:', error);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      icon: <Trophy className="w-8 h-8" />,
      title: 'Resultados en Tiempo Real',
      description: 'Accede a los resultados de todas las competencias provinciales',
      link: '/torneos'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Rankings Actualizados',
      description: 'Consulta los rankings por categoría, género y prueba',
      link: '/ranking'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Perfiles de Nadadores',
      description: 'Estadísticas detalladas y evolución de cada nadador',
      link: '/nadadores'
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: 'Calendario de Eventos',
      description: 'No te pierdas ninguna competencia importante',
      link: '/torneos'
    }
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-primary-700 to-primary-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Federación Tucumana de Natación
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 mb-8 max-w-3xl mx-auto">
              Plataforma oficial de resultados, rankings y estadísticas de natación en Tucumán
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/torneos"
                className="px-8 py-3 bg-white text-primary-800 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Ver Torneos
              </Link>
              <Link
                to="/ranking"
                className="px-8 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-500 transition-colors border-2 border-white"
              >
                Ver Ranking
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className="card hover:shadow-lg transition-shadow group"
              >
                <div className="text-primary-600 mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Próximos Torneos</h2>
            <Link
              to="/torneos"
              className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium"
            >
              <span>Ver todos</span>
              <ArrowRight size={20} />
            </Link>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            </div>
          ) : upcomingCompetitions.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {upcomingCompetitions.map((competition) => (
                <Link
                  key={competition._id}
                  to={`/torneos/${competition._id}`}
                  className="card hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                      Próximo
                    </span>
                    <Calendar className="text-gray-400" size={20} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{competition.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{competition.venue}</p>
                  <div className="text-sm text-gray-500">
                    {new Date(competition.startDate).toLocaleDateString('es-AR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="card text-center py-12">
              <Calendar className="mx-auto text-gray-400 mb-4" size={48} />
              <p className="text-gray-600">No hay torneos próximos programados</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Clubes Afiliados</h2>
            <p className="text-gray-600">Instituciones que forman parte de la FTN</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {['Asociación Mitre', 'SEOC', 'Azucena', 'Salesianos', 'Central Córdoba', 'Tucumán de Gimnasia'].map((club) => (
              <div key={club} className="bg-white rounded-lg p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                <div className="w-16 h-16 bg-primary-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <span className="text-primary-700 font-bold text-xl">{club.charAt(0)}</span>
                </div>
                <p className="font-medium text-sm">{club}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
