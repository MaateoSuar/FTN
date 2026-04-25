# Instalar MongoDB en Windows

## Opción 1: Instalación Local (Recomendado)

### Paso 1: Descargar MongoDB
1. Ve a: https://www.mongodb.com/try/download/community
2. Selecciona:
   - Version: 7.0.x (Current)
   - Platform: Windows
   - Package: MSI
3. Descarga el instalador

### Paso 2: Instalar
1. Ejecuta el archivo .msi descargado
2. Selecciona "Complete" installation
3. **IMPORTANTE**: Marca la opción "Install MongoDB as a Service"
4. Deja las opciones por defecto
5. Completa la instalación

### Paso 3: Verificar Instalación
Abre PowerShell y ejecuta:
```powershell
mongod --version
```

Si funciona, MongoDB está instalado correctamente.

### Paso 4: Iniciar MongoDB
MongoDB debería iniciarse automáticamente como servicio. Para verificar:
```powershell
# Ver estado del servicio
Get-Service MongoDB

# Si no está corriendo, iniciarlo:
Start-Service MongoDB
```

---

## Opción 2: Usar MongoDB Atlas (Cloud - MÁS FÁCIL)

### Paso 1: Crear Cuenta
1. Ve a: https://www.mongodb.com/cloud/atlas/register
2. Crea una cuenta gratuita

### Paso 2: Crear Cluster
1. Selecciona "Create a FREE cluster"
2. Elige región más cercana (São Paulo, Brazil)
3. Nombre del cluster: "FTN"
4. Click "Create Cluster" (tarda 3-5 minutos)

### Paso 3: Configurar Acceso
1. En "Security" → "Database Access":
   - Click "Add New Database User"
   - Username: `ftn_admin`
   - Password: `ftn123456` (guarda esto)
   - Role: "Atlas admin"
   - Click "Add User"

2. En "Security" → "Network Access":
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Click "Confirm"

### Paso 4: Obtener Connection String
1. Click en "Connect" en tu cluster
2. Selecciona "Connect your application"
3. Copia el connection string, se ve así:
   ```
   mongodb+srv://ftn_admin:<password>@ftn.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
4. Reemplaza `<password>` con `ftn123456`

### Paso 5: Actualizar .env
Edita `server/.env`:
```env
MONGODB_URI=mongodb+srv://ftn_admin:ftn123456@ftn.xxxxx.mongodb.net/ftn-app?retryWrites=true&w=majority
```

---

## ¿Cuál elegir?

**MongoDB Atlas (Cloud):**
- ✅ No requiere instalación
- ✅ Funciona inmediatamente
- ✅ Accesible desde cualquier lugar
- ✅ **RECOMENDADO PARA EMPEZAR RÁPIDO**

**MongoDB Local:**
- ✅ Más rápido (sin latencia de red)
- ✅ Funciona sin internet
- ❌ Requiere instalación y configuración
