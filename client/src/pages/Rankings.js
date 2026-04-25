import React, { useEffect, useState } from 'react';
import { rankingsAPI, categoriesAPI } from '../services/api';
import { Trophy, TrendingUp, TrendingDown, Minus } from 'lucide-react';

const Rankings = () => {
  const [rankings, setRankings] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedGender, setSelectedGender] = useState('all');
  const [selectedSeason, setSelectedSeason] = useState(new Date().getFullYear());

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadRankings();
  }, [selectedCategory, selectedGender, selectedSeason]);

  const loadCategories = async () => {
    try {
      const response = await categoriesAPI.getAll();
      setCategories(response.data);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const loadRankings = async () => {
    try {
      setLoading(true);
      const params = {
        season: selectedSeason,
        rankingType: 'overall'
      };
      if (selectedCategory !== 'all') params.category = selectedCategory;
      if (selectedGender !== 'all') params.gender = selectedGender;

      const response = await rankingsAPI.getAll(params);
      setRankings(response.data);
    } catch (error) {
      console.error('Error loading rankings:', error);
    } finally {
      setLoading(false);
    }
  };

  const getPositionChange = (change) => {
    if (!change || change === 0) return <Minus size={16} className="text-gray-400" />;
    if (change > 0) return <TrendingUp size={16} className="text-green-500" />;
    return <TrendingDown size={16} className="text-red-500" />;
  };

  const getMedalColor = (position) => {
    if (position === 1) return 'bg-gradient-to-r from-yellow-400 to-yellow-600';
    if (position === 2) return 'bg-gradient-to-r from-gray-300 to-gray-500';
    if (position === 3) return 'bg-gradient-to-r from-orange-400 to-orange-600';
    return 'bg-gray-200';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Ranking</h1>
          <p className="text-gray-600">Clasificación de nadadores por temporada</p>
        </div>

        <div className="card mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <select
              value={selectedSeason}
              onChange={(e) => setSelectedSeason(parseInt(e.target.value))}
              className="input"
            >
              {[2026, 2025, 2024, 2023].map(year => (
                <option key={year} value={year}>Temporada {year}</option>
              ))}
            </select>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input"
            >
              <option value="all">Todas las categorías</option>
              {categories.map(cat => (
                <option key={cat._id} value={cat.code}>{cat.name}</option>
              ))}
            </select>

            <select
              value={selectedGender}
              onChange={(e) => setSelectedGender(e.target.value)}
              className="input"
            >
              <option value="all">Todos los géneros</option>
              <option value="M">Masculino</option>
              <option value="F">Femenino</option>
            </select>

            <div className="flex items-center text-sm text-gray-600">
              <Trophy className="mr-2 text-primary-600" size={20} />
              <span className="font-medium">Sistema de puntos</span>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          </div>
        ) : rankings.length > 0 ? (
          <div className="space-y-6">
            {rankings.map((ranking) => (
              <div key={ranking._id} className="card">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold">
                    {ranking.category ? `${ranking.category} - ` : ''}
                    {ranking.gender === 'M' ? 'Masculino' : ranking.gender === 'F' ? 'Femenino' : 'General'}
                  </h2>
                  <p className="text-sm text-gray-600">
                    Última actualización: {new Date(ranking.lastCalculated).toLocaleDateString('es-AR')}
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Pos</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nadador</th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Club</th>
                        <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Puntos</th>
                        <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Eventos</th>
                        <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Medallas</th>
                        <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Cambio</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {ranking.rankings.map((entry, idx) => (
                        <tr key={idx} className="hover:bg-gray-50">
                          <td className="px-4 py-3">
                            <div className={`w-10 h-10 ${getMedalColor(entry.position)} rounded-full flex items-center justify-center text-white font-bold`}>
                              {entry.position}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="font-medium text-gray-900">{entry.swimmerName}</div>
                          </td>
                          <td className="px-4 py-3 text-gray-600">{entry.clubName}</td>
                          <td className="px-4 py-3 text-center">
                            <span className="font-bold text-primary-600">{entry.totalPoints}</span>
                          </td>
                          <td className="px-4 py-3 text-center text-gray-600">{entry.totalEvents}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center space-x-2">
                              {entry.medals.gold > 0 && (
                                <span className="text-yellow-600 font-semibold">{entry.medals.gold}🥇</span>
                              )}
                              {entry.medals.silver > 0 && (
                                <span className="text-gray-500 font-semibold">{entry.medals.silver}🥈</span>
                              )}
                              {entry.medals.bronze > 0 && (
                                <span className="text-orange-600 font-semibold">{entry.medals.bronze}🥉</span>
                              )}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center">
                              {getPositionChange(entry.positionChange)}
                              {entry.positionChange !== 0 && (
                                <span className="ml-1 text-sm text-gray-600">
                                  {Math.abs(entry.positionChange)}
                                </span>
                              )}
                            </div>
                          </td>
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
            <p className="text-gray-600 mb-2">No hay rankings disponibles</p>
            <p className="text-sm text-gray-500">Los rankings se generan automáticamente al finalizar cada competencia</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Rankings;
