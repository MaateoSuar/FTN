import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { swimmersAPI } from '../services/api';
import { ArrowLeft, Calendar, Trophy, TrendingUp, Award } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const SwimmerDetail = () => {
  const { id } = useParams();
  const [swimmer, setSwimmer] = useState(null);
  const [results, setResults] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSwimmer();
  }, [id]);

  const loadSwimmer = async () => {
    try {
      setLoading(true);
      const [swimmerRes, statsRes] = await Promise.all([
        swimmersAPI.getOne(id),
        swimmersAPI.getStats(id)
      ]);
      setSwimmer(swimmerRes.data.swimmer);
      setResults(swimmerRes.data.results);
      setStats(statsRes.data);
    } catch (error) {
      console.error('Error loading swimmer:', error);
    } finally {
      setLoading(false);
    }
  };

  const getProgressChartData = (eventName) => {
    const eventResults = results
      .filter(r => r.eventId?.name === eventName)
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    return {
      labels: eventResults.map(r => new Date(r.date).toLocaleDateString('es-AR')),
      datasets: [{
        label: 'Tiempo (segundos)',
        data: eventResults.map(r => r.time),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4
      }]
    };
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!swimmer) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Nadador no encontrado</p>
          <Link to="/nadadores" className="btn-primary">Volver a Nadadores</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/nadadores" className="flex items-center text-primary-600 hover:text-primary-700 mb-6">
          <ArrowLeft size={20} className="mr-2" />
          <span>Volver a Nadadores</span>
        </Link>

        <div className="card mb-6">
          <div className="flex items-start space-x-6">
            <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-primary-700 font-bold text-3xl">
                {swimmer.firstName.charAt(0)}{swimmer.lastName.charAt(0)}
              </span>
            </div>
            
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-2">
                {swimmer.firstName} {swimmer.lastName}
              </h1>
              
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm font-medium">
                  {swimmer.clubId?.name}
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                  {swimmer.currentCategory}
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                  {swimmer.gender === 'M' ? 'Masculino' : 'Femenino'}
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                  {swimmer.age} años
                </span>
              </div>

              {swimmer.bio && (
                <p className="text-gray-600">{swimmer.bio}</p>
              )}
            </div>
          </div>
        </div>

        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Competencias</p>
                  <p className="text-3xl font-bold text-primary-600">{stats.totalCompetitions}</p>
                </div>
                <Calendar className="text-primary-600" size={32} />
              </div>
            </div>

            <div className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">Eventos</p>
                  <p className="text-3xl font-bold text-primary-600">{stats.totalResults}</p>
                </div>
                <TrendingUp className="text-primary-600" size={32} />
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
                  <p className="text-gray-600 text-sm">Total Medallas</p>
                  <p className="text-3xl font-bold text-gray-700">
                    {stats.medals.gold + stats.medals.silver + stats.medals.bronze}
                  </p>
                </div>
                <Award className="text-gray-700" size={32} />
              </div>
            </div>
          </div>
        )}

        {swimmer.personalBests && swimmer.personalBests.length > 0 && (
          <div className="card mb-6">
            <h2 className="text-2xl font-bold mb-4">Mejores Marcas Personales</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {swimmer.personalBests.map((pb, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-bold mb-2">{pb.eventName}</h3>
                  <p className="text-2xl font-mono font-bold text-primary-600 mb-2">
                    {typeof pb.time === 'number' ? pb.time.toFixed(2) : pb.time}
                  </p>
                  <p className="text-sm text-gray-600">{pb.competitionName}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(pb.date).toLocaleDateString('es-AR')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="card">
          <h2 className="text-2xl font-bold mb-4">Historial de Resultados</h2>
          {results.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Competencia</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Evento</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tiempo</th>
                    <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Posición</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {results.map((result, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-gray-600">
                        {new Date(result.date).toLocaleDateString('es-AR')}
                      </td>
                      <td className="px-4 py-3">
                        <Link
                          to={`/torneos/${result.competitionId?._id || result.competitionId}`}
                          className="text-primary-600 hover:text-primary-700 text-sm"
                        >
                          {result.competitionName}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-sm">{result.eventName}</td>
                      <td className="px-4 py-3">
                        <span className="font-mono font-semibold">{result.timeFormatted}</span>
                        {result.isPersonalBest && (
                          <span className="ml-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded">PB</span>
                        )}
                        {result.isRecord && (
                          <span className="ml-2 text-xs bg-red-100 text-red-800 px-2 py-1 rounded">RECORD</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="font-semibold">{result.position}°</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-600 text-center py-8">No hay resultados disponibles</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SwimmerDetail;
