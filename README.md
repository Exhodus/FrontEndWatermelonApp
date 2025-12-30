# FrontEndWaterMelonApp

Este repositorio contiene el **frontend** de la aplicación WaterMelonApp, encargado de la interfaz de usuario y el consumo del backend expuesto por el proyecto `BackEndWaterMelonApp`.[web:27]  

> ⚠️ **Importante:**  
> Este proyecto (frontend y backend) está pensado **solo para ejecución en local** durante su fase actual de desarrollo. No hay conexión a ningún servidor remoto ni entorno de producción configurado.[conversation_history:1]

## Alcance actual del proyecto

- El backend `BackEndWaterMelonApp` se ejecuta en tu máquina (por ejemplo, en `http://localhost:8080`) y solo es accesible desde tu entorno local.[conversation_history:1]  
- El frontend se conecta únicamente a ese backend local mediante la URL configurada (por ejemplo, `http://localhost:8080`), sin emplear dominios públicos ni servicios en la nube.[conversation_history:1]  

## Uso exclusivo en local

- Las variables de entorno y ejemplos de configuración (`API_BASE_URL`, `REACT_APP_API_URL`, etc.) deben apuntar a `localhost` mientras el proyecto esté en esta fase.[conversation_history:1]  
- Cualquier despliegue en producción o conexión a un servidor externo se considerará una fase futura y requerirá cambios adicionales en la configuración y la seguridad del proyecto.[conversation_history:1]  


## Descripción

- Aplicación web/móvil desarrollada en JavaScript/TypeScript que muestra y gestiona los datos de WaterMelonApp.[web:6][web:27]  
- Consume la API REST del backend para autenticación, operaciones CRUD y, opcionalmente, sincronización offline-first (por ejemplo, usando WatermelonDB u otra base de datos local).[web:6][web:27]  

## Requisitos previos

- **Node.js** (versión LTS recomendada, por ejemplo 18.x o superior).[web:6]  
- **npm** o **yarn** para la instalación de dependencias del proyecto.[web:6]  
- Backend `BackEndWaterMelonApp` en ejecución o una URL de API válida para configurar la conexión.[web:27][web:28]  

## Instalación y ejecución en desarrollo

1. Clonar el repositorio frontend:  
git clone https://github.com/Exhodus/FrontEndWaterMelonApp.git

2. Entrar en el directorio del proyecto:  
cd FrontEndWaterMelonApp

3. Instalar dependencias:  
npm install
o
yarn install

4. Definir la URL del backend en las variables de entorno (ejemplo con Create React App):[web:28][web:31]  
.env.development
REACT_APP_API_URL=http://localhost:8080

5. Ejecutar el servidor de desarrollo:  
npm start

o
yarn start

La aplicación se abrirá en `http://localhost:3000` (o el puerto configurado).[web:28]  

## Relación con el backend

- El frontend se comunica con el backend `BackEndWaterMelonApp` usando la URL definida en `REACT_APP_API_URL` para todas las peticiones HTTP (por ejemplo, con `fetch` o `axios`).[web:28][web:31]  
- Para escenarios offline-first con WatermelonDB, el frontend sincroniza con endpoints especiales del backend (`/sync`, etc.), siguiendo el protocolo de sincronización descrito en la documentación de WatermelonDB.[web:6][web:27]  

## Scripts habituales

Los scripts pueden variar según la configuración, pero normalmente se incluyen:[web:28]  

- `npm start` / `yarn start`: Arranca el servidor de desarrollo.  
- `npm test` / `yarn test`: Ejecuta los tests de la aplicación.  
- `npm run build` / `yarn build`: Genera el build optimizado para producción.  
- `npm run lint` / `yarn lint`: Lanza el linter
