import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { competitionsAPI } from '../services/api';
import { Calendar, MapPin, Users, Search } from 'lucide-react';

const Competitions = () => {
  const [competitions, setCompetitions] = useState([]);
  const [filteredCompetitions, setFilteredCompetitions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [yearFilter, setYearFilter] = useState(new Date().getFullYear());
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadCompetitions();
  }, [yearFilter]);

  useEffect(() => {
    filterCompetitions();
  }, [competitions, statusFilter, searchTerm]);

  const loadCompetitions = async () => {
    try {
      setLoading(true);
      const response = await competitionsAPI.getAll({ year: yearFilter });
      setCompetitions(response.data);
    } catch (error) {
      console.error('Error loading competitions:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterCompetitions = () => {
    let filtered = competitions;

    if (statusFilter !== 'all') {
      filtered = filtered.filter(comp => comp.status === statusFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(comp =>
        comp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        comp.venue?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredCompetitions(filtered);
  };

  const getStatusBadge = (status) => {
    const badges = {
      upcoming: { color: 'bg-green-100 text-green-800', text: 'Próximo' },
      ongoing: { color: 'bg-blue-100 text-blue-800', text: 'En Curso' },
      completed: { color: 'bg-gray-100 text-gray-800', text: 'Finalizado' },
      cancelled: { color: 'bg-red-100 text-red-800', text: 'Cancelado' }
    };
    const badge = badges[status] || badges.upcoming;
    return (
      <span className={`px-3 py-1 ${badge.color} text-xs font-semibold rounded-full`}>
        {badge.text}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Torneos</h1>
          <p className="text-gray-600">Competencias de natación en Tucumán</p>
        </div>

        <div className="card mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar torneo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input"
            >
              <option value="all">Todos los estados</option>
              <option value="upcoming">Próximos</option>
              <option value="ongoing">En curso</option>
              <option value="completed">Finalizados</option>
            </select>

            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(parseInt(e.target.value))}
              className="input"
            >
              {[2026, 2025, 2024, 2023].map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>

            <div className="text-sm text-gray-600 flex items-center">
              <span className="font-medium">{filteredCompetitions.length}</span>
              <span className="ml-1">torneos encontrados</span>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          </div>
        ) : filteredCompetitions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCompetitions.map((competition) => (
              <Link
                key={competition._id}
                to={`/torneos/${competition._id}`}
                className="card hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  {getStatusBadge(competition.status)}
                  <Calendar className="text-gray-400" size={20} />
                </div>

                <h3 className="text-xl font-bold mb-3 line-clamp-2">{competition.name}</h3>

                {competition.venue && (
                  <div className="flex items-center text-gray-600 text-sm mb-2">
                    <MapPin size={16} className="mr-2" />
                    <span>{competition.venue}</span>
                  </div>
                )}

                <div className="flex items-center text-gray-600 text-sm mb-4">
                  <Calendar size={16} className="mr-2" />
                  <span>
                    {new Date(competition.startDate).toLocaleDateString('es-AR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </span>
                </div>

                {competition.totalParticipants > 0 && (
                  <div className="flex items-center text-gray-600 text-sm">
                    <Users size={16} className="mr-2" />
                    <span>{competition.totalParticipants} participantes</span>
                  </div>
                )}

                {competition.description && (
                  <p className="text-gray-600 text-sm mt-3 line-clamp-2">
                    {competition.description}
                  </p>
                )}
              </Link>
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <Calendar className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600">No se encontraron torneos</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Competitions;
