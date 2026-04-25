import React, { useEffect, useState } from 'react';
import { recordsAPI, categoriesAPI } from '../services/api';
import { Award, Calendar, User } from 'lucide-react';

const Records = () => {
  const [records, setRecords] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedGender, setSelectedGender] = useState('all');

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadRecords();
  }, [selectedCategory, selectedGender]);

  const loadCategories = async () => {
    try {
      const response = await categoriesAPI.getAll();
      setCategories(response.data);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const loadRecords = async () => {
    try {
      setLoading(true);
      const params = {};
      if (selectedCategory !== 'all') params.category = selectedCategory;
      if (selectedGender !== 'all') params.gender = selectedGender;

      const response = await recordsAPI.getAll(params);
      setRecords(response.data);
    } catch (error) {
      console.error('Error loading records:', error);
    } finally {
      setLoading(false);
    }
  };

  const groupRecordsByCategory = () => {
    const grouped = {};
    records.forEach(record => {
      const key = `${record.category}-${record.gender}`;
      if (!grouped[key]) {
        grouped[key] = {
          category: record.category,
          gender: record.gender,
          records: []
        };
      }
      grouped[key].records.push(record);
    });
    return Object.values(grouped);
  };

  const groupedRecords = groupRecordsByCategory();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Records Provinciales</h1>
          <p className="text-gray-600">Mejores marcas de Tucumán por categoría y prueba</p>
        </div>

        <div className="card mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
              <Award className="mr-2 text-primary-600" size={20} />
              <span className="font-medium">{records.length} records</span>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          </div>
        ) : groupedRecords.length > 0 ? (
          <div className="space-y-6">
            {groupedRecords.map((group, index) => (
              <div key={index} className="card">
                <h2 className="text-2xl font-bold mb-6">
                  {group.category} - {group.gender === 'M' ? 'Masculino' : 'Femenino'}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {group.records.map((record, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-bold text-lg">{record.eventName}</h3>
                        <Award className="text-yellow-500" size={24} />
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Tiempo:</span>
                          <span className="font-mono font-bold text-2xl text-primary-600">
                            {record.timeFormatted}
                          </span>
                        </div>

                        <div className="flex items-center text-sm">
                          <User size={16} className="mr-2 text-gray-400" />
                          <span className="font-medium">{record.swimmerName}</span>
                        </div>

                        <div className="flex items-center text-sm text-gray-600">
                          <span>{record.clubName}</span>
                        </div>

                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar size={16} className="mr-2" />
                          <span>
                            {new Date(record.date).toLocaleDateString('es-AR', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric'
                            })}
                          </span>
                        </div>

                        {record.competitionName && (
                          <div className="text-xs text-gray-500 italic">
                            {record.competitionName}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <Award className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600">No hay records disponibles con los filtros seleccionados</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Records;
