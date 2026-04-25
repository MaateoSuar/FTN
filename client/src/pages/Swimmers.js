import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { swimmersAPI, clubsAPI, categoriesAPI } from '../services/api';
import { Search, Users } from 'lucide-react';

const Swimmers = () => {
  const [swimmers, setSwimmers] = useState([]);
  const [clubs, setClubs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [clubFilter, setClubFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [genderFilter, setGenderFilter] = useState('all');

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    loadSwimmers();
  }, [clubFilter, categoryFilter, genderFilter, searchTerm]);

  const loadData = async () => {
    try {
      const [clubsRes, categoriesRes] = await Promise.all([
        clubsAPI.getAll(),
        categoriesAPI.getAll()
      ]);
      setClubs(clubsRes.data);
      setCategories(categoriesRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const loadSwimmers = async () => {
    try {
      setLoading(true);
      const params = {};
      if (clubFilter !== 'all') params.clubId = clubFilter;
      if (categoryFilter !== 'all') params.category = categoryFilter;
      if (genderFilter !== 'all') params.gender = genderFilter;
      if (searchTerm) params.search = searchTerm;

      const response = await swimmersAPI.getAll(params);
      setSwimmers(response.data);
    } catch (error) {
      console.error('Error loading swimmers:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Nadadores</h1>
          <p className="text-gray-600">Directorio de nadadores federados</p>
        </div>

        <div className="card mb-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar nadador..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10"
              />
            </div>

            <select
              value={clubFilter}
              onChange={(e) => setClubFilter(e.target.value)}
              className="input"
            >
              <option value="all">Todos los clubes</option>
              {clubs.map(club => (
                <option key={club._id} value={club._id}>{club.name}</option>
              ))}
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="input"
            >
              <option value="all">Todas las categorías</option>
              {categories.map(cat => (
                <option key={cat._id} value={cat.code}>{cat.name}</option>
              ))}
            </select>

            <select
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value)}
              className="input"
            >
              <option value="all">Todos los géneros</option>
              <option value="M">Masculino</option>
              <option value="F">Femenino</option>
            </select>

            <div className="text-sm text-gray-600 flex items-center">
              <span className="font-medium">{swimmers.length}</span>
              <span className="ml-1">nadadores</span>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          </div>
        ) : swimmers.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {swimmers.map((swimmer) => (
              <Link
                key={swimmer._id}
                to={`/nadadores/${swimmer._id}`}
                className="card hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-700 font-bold text-xl">
                      {swimmer.firstName.charAt(0)}{swimmer.lastName.charAt(0)}
                    </span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold truncate">
                      {swimmer.firstName} {swimmer.lastName}
                    </h3>
                    
                    <p className="text-sm text-gray-600 mb-2">
                      {swimmer.clubId?.name || 'Sin club'}
                    </p>
                    
                    <div className="flex items-center space-x-2 text-xs">
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded">
                        {swimmer.currentCategory || 'Sin categoría'}
                      </span>
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded">
                        {swimmer.gender === 'M' ? 'Masculino' : 'Femenino'}
                      </span>
                      {swimmer.age && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded">
                          {swimmer.age} años
                        </span>
                      )}
                    </div>

                    {swimmer.totalEvents > 0 && (
                      <div className="mt-3 text-xs text-gray-500">
                        {swimmer.totalEvents} eventos • {swimmer.totalCompetitions} competencias
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <Users className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600">No se encontraron nadadores</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Swimmers;
