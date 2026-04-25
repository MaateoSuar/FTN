import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { competitionsAPI } from '../services/api';
import { Calendar, MapPin, Users, Trophy, ArrowLeft } from 'lucide-react';

const CompetitionDetail = () => {
  const { id } = useParams();
  const [competition, setCompetition] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState('all');

  useEffect(() => {
    loadCompetition();
  }, [id]);

  const loadCompetition = async () => {
    try {
      setLoading(true);
      const response = await competitionsAPI.getOne(id);
      setCompetition(response.data.competition);
      setResults(response.data.results);
    } catch (error) {
      console.error('Error loading competition:', error);
    } finally {
      setLoading(false);
    }
  };

  const groupResultsByEvent = () => {
    const grouped = {};
    results.forEach(result => {
      const key = `${result.eventName}-${result.category}-${result.gender}`;
      if (!grouped[key]) {
        grouped[key] = {
          eventName: result.eventName,
          category: result.category,
          gender: result.gender,
          results: []
        };
      }
      grouped[key].results.push(result);
    });

    Object.values(grouped).forEach(group => {
      group.results.sort((a, b) => (a.position || 999) - (b.position || 999));
    });

    return Object.values(grouped);
  };

  const getMedalColor = (position) => {
    if (position === 1) return 'text-yellow-500';
    if (position === 2) return 'text-gray-400';
    if (position === 3) return 'text-orange-600';
    return 'text-gray-600';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!competition) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Torneo no encontrado</p>
          <Link to="/torneos" className="btn-primary">Volver a Torneos</Link>
        </div>
      </div>
    );
  }

  const groupedResults = groupResultsByEvent();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/torneos" className="flex items-center text-primary-600 hover:text-primary-700 mb-6">
          <ArrowLeft size={20} className="mr-2" />
          <span>Volver a Torneos</span>
        </Link>

        <div className="card mb-6">
          <h1 className="text-3xl font-bold mb-4">{competition.name}</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-gray-600">
            <div className="flex items-center">
              <Calendar size={20} className="mr-2" />
              <span>
                {new Date(competition.startDate).toLocaleDateString('es-AR', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </span>
            </div>
            
            {competition.venue && (
              <div className="flex items-center">
                <MapPin size={20} className="mr-2" />
                <span>{competition.venue}</span>
              </div>
            )}
            
            {competition.totalParticipants > 0 && (
              <div className="flex items-center">
                <Users size={20} className="mr-2" />
                <span>{competition.totalParticipants} participantes</span>
              </div>
            )}
          </div>

          {competition.description && (
            <p className="mt-4 text-gray-700">{competition.description}</p>
          )}
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-4">Resultados</h2>
        </div>

        {groupedResults.length > 0 ? (
          <div className="space-y-6">
            {groupedResults.map((group, index) => (
              <div key={index} className="card">
                <h3 className="text-xl font-bold mb-4">
                  {group.eventName} - {group.category} - {group.gender === 'M' ? 'Masculino' : 'Femenino'}
                </h3>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Pos</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nadador</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Club</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tiempo</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Serie</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {group.results.map((result, idx) => (
                        <tr key={idx} className="hover:bg-gray-50">
                          <td className="px-4 py-3">
                            <div className={`flex items-center ${getMedalColor(result.position)}`}>
                              {result.position <= 3 && <Trophy size={16} className="mr-1" />}
                              <span className="font-semibold">{result.position}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <Link
                              to={`/nadadores/${result.swimmerId?._id || result.swimmerId}`}
                              className="text-primary-600 hover:text-primary-700 font-medium"
                            >
                              {result.swimmerName}
                            </Link>
                            {result.isPersonalBest && (
                              <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded">PB</span>
                            )}
                            {result.isRecord && (
                              <span className="ml-2 text-xs bg-red-100 text-red-800 px-2 py-1 rounded">RECORD</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-gray-600">{result.clubName}</td>
                          <td className="px-4 py-3 font-mono font-semibold">{result.timeFormatted}</td>
                          <td className="px-4 py-3 text-gray-600">{result.heat}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <Trophy className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600">No hay resultados disponibles aún</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompetitionDetail;
