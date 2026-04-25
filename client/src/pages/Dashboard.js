import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { User, Users, Trophy, Calendar, Settings } from 'lucide-react';

const Dashboard = () => {
  const { user, isAdmin, isCoach, isSwimmer } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-gray-600">Bienvenido, {user?.firstName} {user?.lastName}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isAdmin && (
            <>
              <Link to="/admin/competitions" className="card hover:shadow-lg transition-shadow">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <Calendar className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Gestionar Torneos</h3>
                    <p className="text-sm text-gray-600">Crear y administrar competencias</p>
                  </div>
                </div>
              </Link>

              <Link to="/admin/swimmers" className="card hover:shadow-lg transition-shadow">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <Users className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Gestionar Nadadores</h3>
                    <p className="text-sm text-gray-600">Administrar perfiles de nadadores</p>
                  </div>
                </div>
              </Link>

              <Link to="/admin/results" className="card hover:shadow-lg transition-shadow">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <Trophy className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Cargar Resultados</h3>
                    <p className="text-sm text-gray-600">Subir PDFs de Meet Manager</p>
                  </div>
                </div>
              </Link>

              <Link to="/admin/settings" className="card hover:shadow-lg transition-shadow">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <Settings className="text-primary-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Configuración</h3>
                    <p className="text-sm text-gray-600">Categorías, eventos y clubes</p>
                  </div>
                </div>
              </Link>
            </>
          )}

          {isSwimmer && user?.swimmerId && (
            <Link to={`/nadadores/${user.swimmerId}`} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <User className="text-primary-600" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Mi Perfil</h3>
                  <p className="text-sm text-gray-600">Ver mis estadísticas y resultados</p>
                </div>
              </div>
            </Link>
          )}

          <Link to="/torneos" className="card hover:shadow-lg transition-shadow">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center">
                <Calendar className="text-secondary-600" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg">Ver Torneos</h3>
                <p className="text-sm text-gray-600">Explorar competencias</p>
              </div>
            </div>
          </Link>

          <Link to="/ranking" className="card hover:shadow-lg transition-shadow">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center">
                <Trophy className="text-secondary-600" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg">Ver Ranking</h3>
                <p className="text-sm text-gray-600">Consultar clasificaciones</p>
              </div>
            </div>
          </Link>
        </div>

        <div className="mt-8 card">
          <h2 className="text-2xl font-bold mb-4">Información de la Cuenta</h2>
          <div className="space-y-2">
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-gray-600">Email:</span>
              <span className="font-medium">{user?.email}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-gray-600">Rol:</span>
              <span className="font-medium capitalize">{user?.role}</span>
            </div>
            {user?.clubId && (
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-600">Club:</span>
                <span className="font-medium">{user.clubId.name}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
