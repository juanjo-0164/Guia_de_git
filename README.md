# guia1-backend-node-express

Proyecto backend construido con **Node.js** y **Express**, desarrollado como práctica de la guía de Git y control de versiones.

## Descripción

API sencilla que expone dos endpoints básicos para demostrar el flujo de trabajo con Git: inicialización de repositorio, commits, ramas, push/pull y publicación en GitHub.

## Endpoints

| Método | Ruta      | Descripción                          |
|--------|-----------|---------------------------------------|
| GET    | `/`       | Verifica que el servidor está activo |
| GET    | `/saludo` | Retorna un mensaje de bienvenida     |

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm start
```

El servidor corre en `http://localhost:3000`.

## Tecnologías

- Node.js
- Express
- Git / GitHub
