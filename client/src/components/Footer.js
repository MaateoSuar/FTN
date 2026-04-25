import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4">FTN</h3>
            <p className="text-sm">
              Federación Tucumana de Natación - Promoviendo el deporte acuático en Tucumán
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Navegación</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/torneos" className="hover:text-white transition-colors">Torneos</Link></li>
              <li><Link to="/ranking" className="hover:text-white transition-colors">Ranking</Link></li>
              <li><Link to="/records" className="hover:text-white transition-colors">Records</Link></li>
              <li><Link to="/nadadores" className="hover:text-white transition-colors">Nadadores</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Clubes</h4>
            <ul className="space-y-2 text-sm">
              <li>Asociación Mitre</li>
              <li>SEOC</li>
              <li>Azucena</li>
              <li>Salesianos</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contacto</h4>
            <div className="flex space-x-4 mb-4">
              <a href="#" className="hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="mailto:info@ftn.com" className="hover:text-white transition-colors">
                <Mail size={20} />
              </a>
            </div>
            <p className="text-sm">info@ftn.com</p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Federación Tucumana de Natación. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
