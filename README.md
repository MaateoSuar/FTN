# FTN App - Federación Tucumana de Natación

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

Plataforma web completa para la gestión de resultados, rankings y estadísticas de natación de la Federación Tucumana de Natación.

---

## 🎯 Características Principales

### Para Nadadores
- ✅ Perfil personal con estadísticas completas
- ✅ Historial de resultados y competencias
- ✅ Mejores marcas personales (PB) automáticas
- ✅ Gráficos de evolución de tiempos
- ✅ Comparación con records provinciales

### Para Entrenadores
- ✅ Vista de todos los nadadores del club
- ✅ Comparación de rendimiento entre nadadores
- ✅ Análisis de mejoras y tendencias
- ✅ Estadísticas del club

### Para Administradores
- ✅ Gestión completa de competencias (CRUD)
- ✅ Carga de resultados vía CSV o manual
- ✅ **Importación de PDFs de Meet Manager** (próximamente)
- ✅ Gestión de nadadores, clubes y categorías
- ✅ Actualización automática de records
- ✅ Generación de rankings por puntos
- ✅ Panel de administración completo

### Funcionalidades Generales
- ✅ Sistema de autenticación JWT
- ✅ Rankings dinámicos por categoría, género y prueba
- ✅ Records provinciales actualizados automáticamente
- ✅ Calendario de competencias
- ✅ Búsqueda y filtros avanzados
- ✅ Diseño responsive y moderno
- ✅ Interfaz intuitiva estilo SaaS

---

## 🏗️ Arquitectura del Proyecto

```
FTN/
├── client/                 # Frontend React
│   ├── public/
│   └── src/
│       ├── components/     # Componentes reutilizables
│       ├── context/        # Context API (Auth)
│       ├── pages/          # Páginas principales
│       ├── services/       # API calls
│       └── App.js
│
├── server/                 # Backend Node.js + Express
│   ├── config/            # Configuración DB
│   ├── controllers/       # Lógica de negocio
│   ├── middleware/        # Auth, error handling
│   ├── models/            # Modelos MongoDB
│   ├── routes/            # Rutas API
│   ├── seeds/             # Datos iniciales
│   ├── utils/             # Utilidades
│   └── server.js
│
└── DATABASE_SCHEMA.md     # Documentación completa del esquema
```

---

## 🚀 Instalación y Configuración

### Requisitos Previos

- **Node.js** v16 o superior
- **MongoDB** v5 o superior (local o MongoDB Atlas)
- **npm** o **yarn**

### 1. Clonar el Repositorio

```bash
cd C:/Users/Maateosuar/OneDrive/Desktop/FTN
```

### 2. Configurar el Backend

```bash
cd server
npm install
```

Crear archivo `.env` (ya existe, pero verifica):
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ftn-app
JWT_SECRET=ftn-secret-key-2026
```

### 3. Configurar el Frontend

```bash
cd ../client
npm install
```

Crear archivo `.env` (ya existe):
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Iniciar MongoDB

**Opción A: MongoDB Local**
```bash
mongod
```

**Opción B: MongoDB Atlas**
- Crear cuenta en [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Crear cluster gratuito
- Obtener connection string
- Actualizar `MONGODB_URI` en `server/.env`

### 5. Poblar la Base de Datos

```bash
cd server
npm run seed
```

Esto creará:
- ✅ 6 clubes de Tucumán (Mitre, SEOC, Azucena, Salesianos, Central Córdoba, TdG)
- ✅ 8 categorías (Infantil 1, Infantil 2, Menores A/B, Juvenil A/B, Mayores, Master)
- ✅ 21 eventos de natación (50m-1500m en todos los estilos)
- ✅ Usuario administrador: `admin@ftn.com` / `admin123`

### 6. Iniciar la Aplicación

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```
El servidor estará en: `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```
La aplicación estará en: `http://localhost:3000`

---

## 👤 Credenciales de Acceso

### Administrador
- **Email:** admin@ftn.com
- **Password:** admin123

---

## 📊 Esquema de Base de Datos

### Colecciones Principales

1. **users** - Usuarios del sistema (nadadores, entrenadores, admins)
2. **swimmers** - Perfiles de nadadores
3. **clubs** - Clubes afiliados
4. **competitions** - Torneos y competencias
5. **results** - Resultados individuales de carreras
6. **records** - Records provinciales
7. **rankings** - Rankings calculados
8. **categories** - Categorías por edad
9. **events** - Pruebas de natación
10. **meetManagerFiles** - PDFs importados de Meet Manager

Ver documentación completa en: `DATABASE_SCHEMA.md`

---

## 🎨 Stack Tecnológico

### Frontend
- **React** 18.2 - Framework UI
- **React Router** 6.17 - Navegación
- **TailwindCSS** 3.3 - Estilos
- **Lucide React** - Iconos
- **Chart.js** - Gráficos
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime
- **Express** 4.18 - Framework web
- **MongoDB** - Base de datos
- **Mongoose** 7.6 - ODM
- **JWT** - Autenticación
- **bcryptjs** - Hash de contraseñas

---

## 📁 Estructura de Rutas

### Frontend Routes

```
/                          → Home
/login                     → Login
/torneos                   → Lista de torneos
/torneos/:id               → Detalle de torneo
/ranking                   → Rankings
/records                   → Records provinciales
/nadadores                 → Lista de nadadores
/nadadores/:id             → Perfil de nadador
/clubes                    → Lista de clubes
/clubes/:id                → Detalle de club
/dashboard                 → Dashboard (requiere auth)
/admin/*                   → Panel admin (requiere rol admin)
```

### API Endpoints

#### Autenticación
```
POST   /api/auth/register       → Registrar usuario
POST   /api/auth/login          → Login
GET    /api/auth/me             → Obtener usuario actual
```

#### Nadadores
```
GET    /api/swimmers            → Listar nadadores
GET    /api/swimmers/:id        → Obtener nadador
GET    /api/swimmers/:id/stats  → Estadísticas de nadador
POST   /api/swimmers            → Crear nadador (admin/coach)
PUT    /api/swimmers/:id        → Actualizar nadador (admin/coach)
DELETE /api/swimmers/:id        → Eliminar nadador (admin)
```

#### Clubes
```
GET    /api/clubs               → Listar clubes
GET    /api/clubs/:id           → Obtener club
GET    /api/clubs/:id/stats     → Estadísticas de club
POST   /api/clubs               → Crear club (admin)
PUT    /api/clubs/:id           → Actualizar club (admin)
DELETE /api/clubs/:id           → Eliminar club (admin)
```

#### Competencias
```
GET    /api/competitions        → Listar competencias
GET    /api/competitions/:id    → Obtener competencia
POST   /api/competitions        → Crear competencia (admin)
PUT    /api/competitions/:id    → Actualizar competencia (admin)
DELETE /api/competitions/:id    → Eliminar competencia (admin)
```

#### Resultados
```
GET    /api/results             → Listar resultados
POST   /api/results             → Crear resultado (admin)
PUT    /api/results/:id         → Actualizar resultado (admin)
DELETE /api/results/:id         → Eliminar resultado (admin)
```

#### Records
```
GET    /api/records             → Listar records
GET    /api/records/grouped     → Records agrupados
GET    /api/records/category/:category → Records por categoría
```

#### Rankings
```
GET    /api/rankings            → Listar rankings
GET    /api/rankings/:id        → Obtener ranking
POST   /api/rankings/generate   → Generar ranking (admin)
```

#### Categorías y Eventos
```
GET    /api/categories          → Listar categorías
GET    /api/events              → Listar eventos
```

---

## 🏊 Sistema de Puntos para Rankings

El sistema calcula rankings basándose en:

### Puntos por Posición
- 🥇 1er lugar: **10 puntos**
- 🥈 2do lugar: **8 puntos**
- 🥉 3er lugar: **6 puntos**
- 4to lugar: **5 puntos**
- 5to lugar: **4 puntos**
- 6to-8vo lugar: **3 puntos**
- Participación: **1 punto**

### Bonificaciones
- ⭐ Mejor marca personal (PB): **+2 puntos**
- 🏆 Record provincial: **+5 puntos**

---

## 🔄 Flujo de Trabajo Típico

### 1. Crear una Competencia
1. Login como admin
2. Ir a Dashboard → Gestionar Torneos
3. Crear nueva competencia con fechas, lugar, eventos

### 2. Cargar Resultados
**Opción A: Manual**
1. Ir a Admin → Cargar Resultados
2. Seleccionar competencia, evento, nadador
3. Ingresar tiempo, posición, serie

**Opción B: CSV (próximamente)**
1. Preparar CSV con formato específico
2. Subir archivo
3. Sistema procesa y crea resultados

**Opción C: PDF Meet Manager (próximamente)**
1. Subir PDF generado por Meet Manager
2. Sistema parsea automáticamente
3. Revisar y confirmar importación

### 3. Actualización Automática
El sistema automáticamente:
- ✅ Detecta mejores marcas personales
- ✅ Actualiza records si se rompen
- ✅ Recalcula estadísticas de nadadores
- ✅ Actualiza contadores de clubes

### 4. Generar Rankings
1. Ir a Admin → Generar Ranking
2. Seleccionar temporada, categoría, género
3. Sistema calcula puntos y posiciones
4. Ranking disponible públicamente

---

## 🎯 Clubes de Tucumán Incluidos

1. **Asociación Mitre** - Color: Azul
2. **SEOC** (Sociedad Española de Obreros Cerrajeros) - Color: Rojo
3. **Azucena** - Color: Verde
4. **Salesianos** - Color: Púrpura
5. **Central Córdoba** - Color: Naranja
6. **Tucumán de Gimnasia** - Color: Cian

---

## 📈 Próximas Funcionalidades

### En Desarrollo
- [ ] Parser de PDFs de Meet Manager
- [ ] Importación masiva vía CSV
- [ ] Gráficos de evolución de tiempos
- [ ] Comparación entre nadadores
- [ ] Notificaciones por email
- [ ] Exportación de resultados a PDF
- [ ] Sistema de inscripciones online
- [ ] App móvil (React Native)

### Futuras Mejoras
- [ ] Integración con redes sociales
- [ ] Sistema de mensajería interna
- [ ] Galería de fotos de competencias
- [ ] Transmisión en vivo de resultados
- [ ] API pública para terceros
- [ ] Análisis predictivo con IA

---

## 🛠️ Scripts Disponibles

### Backend
```bash
npm start          # Iniciar servidor en producción
npm run dev        # Iniciar servidor en desarrollo (nodemon)
npm run seed       # Poblar base de datos con datos iniciales
```

### Frontend
```bash
npm start          # Iniciar app en desarrollo
npm run build      # Compilar para producción
npm test           # Ejecutar tests
```

---

## 🐛 Troubleshooting

### Error: MongoDB connection failed
```bash
# Verificar que MongoDB esté corriendo
mongod --version

# Iniciar MongoDB
mongod
```

### Error: Port 5000 already in use
```bash
# Cambiar puerto en server/.env
PORT=5001
```

### Error: Cannot find module
```bash
# Reinstalar dependencias
cd server && npm install
cd client && npm install
```

### Error: CORS issues
- Verificar que `REACT_APP_API_URL` en `client/.env` apunte a `http://localhost:5000/api`
- Verificar que el backend tenga CORS habilitado (ya configurado)

---

## 📝 Notas Importantes

### Datos de Prueba
- El comando `npm run seed` borra todos los datos existentes
- Ejecutar solo en desarrollo, nunca en producción
- Crea un usuario admin con credenciales conocidas

### Seguridad
- Cambiar `JWT_SECRET` en producción
- Usar variables de entorno seguras
- Implementar rate limiting en producción
- Usar HTTPS en producción

### Performance
- Los rankings se calculan bajo demanda
- Considerar caché para rankings frecuentes
- Indexar campos de búsqueda frecuente
- Paginar resultados en listas grandes

---

## 🤝 Contribuir

1. Fork el proyecto
2. Crear branch de feature (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo LICENSE para detalles.

---

## 👥 Contacto

**Federación Tucumana de Natación**
- Email: info@ftn.com
- Web: www.ftn.com
- Facebook: /FTNTucuman
- Instagram: @ftntucuman

---

## 🙏 Agradecimientos

- Clubes afiliados de Tucumán
- Nadadores y entrenadores
- Federación Argentina de Natación
- Comunidad open source

---

**Desarrollado con ❤️ para la natación tucumana**

---

## 📚 Documentación Adicional

- [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) - Esquema completo de la base de datos
- [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - Documentación detallada de la API (próximamente)
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Guía de deployment (próximamente)

---

**Versión:** 1.0.0  
**Última actualización:** Abril 2026
