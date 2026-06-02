# Asistente Inteligente para el Monitoreo Remoto de Pacientes

Proyecto base (MERN) para Ingeniería de Software II — UNAB.
Stack: **React** (frontend) + **Node.js/Express** (backend, API REST) + **MongoDB** (base de datos), con autenticación **JWT** y control de acceso por **roles** (paciente / profesional / administrador).

---

## ✅ Qué trae ya funcionando

| HU | Funcionalidad | Encargado |
|----|---------------|-----------|
| HU001 | Login seguro con roles | Andrés |
| HU002 | Registro de paciente | Sebastián |
| HU003 | Registro de signos vitales | Bruno |
| HU004 | Profesional visualiza signos de sus pacientes | Vicente |
| HU005 | Alerta automática cuando un valor sale de rango | Andrés |
| HU008 | Admin crea/gestiona usuarios | Vicente |
| HU010 | Admin asigna pacientes a profesionales | Sebastián |
| HU012 | Paciente ve su propio historial | Vicente |

**Para extender con Claude Code** (base ya preparada): HU006 (búsqueda — ya hay endpoint `/api/pacientes?q=`), HU007 (observaciones — modelo `Observacion` listo), HU009 (gráficos), HU011 (rangos configurables — el motor está en `backend/utils/rangos.js`).

---

## 🚀 Cómo correrlo (paso a paso)

Necesitas tener instalado **Node.js** y una cuenta de **MongoDB Atlas**.

### 1) Configurar la base de datos
1. Entra a la carpeta `backend`.
2. Copia el archivo `.env.example` y renómbralo a `.env`.
3. Abre `.env` y pega tu **connection string** de MongoDB Atlas en `MONGO_URI`.
   - Reemplaza `<password>` por tu contraseña real.
   - Agrega el nombre de la base antes del `?`, por ejemplo: `.../monitoreo?retryWrites...`

### 2) Levantar el backend
Abre una terminal en la carpeta `backend` y ejecuta:

```bash
npm install        # instala las dependencias (solo la primera vez)
npm run seed       # llena la base con datos de prueba (solo la primera vez)
npm run dev        # arranca el servidor en http://localhost:5000
```

Deja esta terminal abierta.

### 3) Levantar el frontend
Abre **otra** terminal en la carpeta `frontend` y ejecuta:

```bash
npm install        # instala las dependencias (solo la primera vez)
npm run dev        # arranca la app en http://localhost:5173
```

Abre tu navegador en **http://localhost:5173**

---

## 🔑 Cuentas de prueba (creadas por el seed)

| Rol | Correo | Contraseña |
|-----|--------|-----------|
| Administrador | admin@demo.cl | admin123 |
| Profesional | dr.garcia@demo.cl | demo123 |
| Profesional | dra.lopez@demo.cl | demo123 |
| Paciente | maria@demo.cl | demo123 *(tiene una alerta de ejemplo)* |
| Paciente | pedro@demo.cl | demo123 |
| Paciente | carla@demo.cl | demo123 |

---

## 🎬 Guion sugerido para la defensa (20 min)

1. **Login (HU001)** — entra como `maria@demo.cl` (paciente).
2. **Registrar signos (HU003)** — ingresa valores normales y luego unos altos (ej. presión 170/100).
3. **Ver historial propio (HU012)** — muestra la tabla con el estado normal/alerta.
4. Cierra sesión y entra como `dr.garcia@demo.cl` (profesional).
5. **Visualizar paciente (HU004)** — abre a María y muestra sus signos.
6. **Alerta automática (HU005)** — muestra la alerta que se generó.
7. Entra como `admin@demo.cl` (admin).
8. **Gestión de usuarios (HU008)** y **asignación (HU010)**.

---

## 📁 Estructura

```
monitoreo-pacientes/
├── backend/          # API REST en Node.js + Express
│   ├── config/       # conexión a MongoDB
│   ├── models/       # esquemas Mongoose (Usuario, SignoVital, Alerta, etc.)
│   ├── middleware/   # verificación de token JWT y control de roles
│   ├── routes/       # endpoints de la API
│   ├── utils/        # motor de alertas (rangos de normalidad)
│   ├── seed.js       # datos de prueba
│   └── server.js     # punto de entrada
└── frontend/         # App React (Vite)
    └── src/
        ├── pages/    # pantallas (Login, dashboards, etc.)
        ├── components/
        └── context/  # manejo de sesión
```

## 🌿 Git (para el equipo)
El proyecto ya viene con Git inicializado. Para conectarlo al repo del equipo en GitHub:

```bash
git remote add origin https://github.com/USUARIO/REPO.git
git branch -M main
git push -u origin main
```

Regla de oro: **`git pull` antes de `git push`** para no pisar el trabajo de los demás.
