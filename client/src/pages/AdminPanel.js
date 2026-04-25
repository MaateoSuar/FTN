import React from 'react';
import { Link } from 'react-router-dom';
import { Settings, Users, Calendar, Trophy, Award, Tag } from 'lucide-react';

const AdminPanel = () => {
  const adminSections = [
    {
      title: 'Competencias',
      icon: <Calendar size={32} />,
      description: 'Crear y gestionar torneos',
      link: '/admin/competitions',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'Nadadores',
      icon: <Users size={32} />,
      description: 'Administrar perfiles de nadadores',
      link: '/admin/swimmers',
      color: 'bg-green-100 text-green-600'
    },
    {
      title: 'Resultados',
      icon: <Trophy size={32} />,
      description: 'Cargar y editar resultados',
      link: '/admin/results',
      color: 'bg-yellow-100 text-yellow-600'
    },
    {
      title: 'Records',
      icon: <Award size={32} />,
      description: 'Gestionar records provinciales',
      link: '/admin/records',
      color: 'bg-red-100 text-red-600'
    },
    {
      title: 'Categorías',
      icon: <Tag size={32} />,
      description: 'Configurar categorías de edad',
      link: '/admin/categories',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      title: 'Configuración',
      icon: <Settings size={32} />,
      description: 'Ajustes generales del sistema',
      link: '/admin/settings',
      color: 'bg-gray-100 text-gray-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Panel de Administración</h1>
          <p className="text-gray-600">Gestión completa de la plataforma FTN</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {adminSections.map((section, index) => (
            <Link
              key={index}
              to={section.link}
              className="card hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start space-x-4">
                <div className={`w-16 h-16 ${section.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                  {section.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">{section.title}</h3>
                  <p className="text-sm text-gray-600">{section.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 card bg-primary-50 border-primary-200">
          <h2 className="text-xl font-bold mb-4 text-primary-900">Acceso Rápido</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/admin/upload-results" className="btn-primary text-center">
              Subir Resultados PDF
            </Link>
            <Link to="/admin/generate-ranking" className="btn-primary text-center">
              Generar Ranking
            </Link>
            <Link to="/admin/new-competition" className="btn-primary text-center">
              Nueva Competencia
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
