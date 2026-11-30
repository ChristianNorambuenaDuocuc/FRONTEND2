
# Explora Travel - Agencia de Viajes

## Descripción del proyecto

Explora Travel es una aplicación web desarrollada en React que permite explorar destinos turísticos, consultar vuelos y hoteles, administrar servicios y gestionar reservas.

En esta evaluación se incorporaron pruebas unitarias y de integración utilizando Jest, React Testing Library y Mock Service Worker (MSW), con el objetivo de verificar el correcto funcionamiento de la aplicación y alcanzar una cobertura de código superior al 50%.

## Tecnologías utilizadas

- React
- Vite
- JavaScript
- React Router
- Context API
- API REST
- GraphQL
- Apollo Client
- Jest
- React Testing Library
- Mock Service Worker (MSW)
- Babel

## Funcionalidades principales

- Visualización de destinos turísticos.
- Consulta de vuelos y hoteles.
- Filtrado de servicios por categoría.
- Registro de nuevos servicios.
- Validación de formularios.
- Gestión de reservas.
- Control de disponibilidad y stock.
- Integración con API REST y GraphQL simuladas.

## Instalación del proyecto

Instalar las dependencias:

```bash
npm install
```

Iniciar la aplicación:

```bash
npm run dev
```

Abrir en el navegador la dirección indicada por Vite.

## Configuración de pruebas

Para la implementación de las pruebas se utilizaron las siguientes herramientas:

- Jest: ejecución de pruebas y generación de reportes de cobertura.
- React Testing Library: renderización de componentes y simulación de interacciones del usuario.
- MSW: simulación de respuestas del backend.
- Babel: transformación de código JavaScript y JSX.
- jest-fixed-jsdom: compatibilidad entre el entorno de pruebas y MSW.

La configuración se realizó mediante los archivos:

- jest.config.cjs
- babel.config.cjs
- src/test/setup.js

## Pruebas implementadas

Se desarrollaron 24 pruebas distribuidas en cuatro archivos.

| Archivo | Pruebas |
|---|---:|
| validarServicio.test.js | 8 |
| Inventario.test.jsx | 4 |
| Destinos.test.jsx | 4 |
| InventarioProvider.test.jsx | 8 |
| Total | 24 |

### Validación de servicios

- Validación de servicios correctos.
- Validación de nombres y proveedores.
- Validación del tipo de servicio.
- Validación de stock y precios.
- Validación de fechas y destinos.

### Inventario

- Renderización del catálogo.
- Obtención de categorías mediante REST.
- Filtrado de servicios.
- Manejo de errores del backend.

### Destinos

- Visualización del estado de carga.
- Obtención de destinos mediante REST.
- Consulta de vuelos y hoteles mediante GraphQL.
- Manejo de errores del backend.

### Gestión de inventario y reservas

- Carga de servicios iniciales.
- Registro de nuevos servicios.
- Creación de reservas.
- Actualización de cantidades.
- Descuento y recuperación de stock.
- Eliminación de reservas.
- Validación de servicios y reservas inexistentes.

## Simulación del backend con MSW

Se reutilizaron los handlers de MSW de la aplicación original para simular las integraciones con el backend.

| Tipo | Integración |
|---|---|
| REST | GET /api/categorias |
| REST | GET /api/destinos |
| GraphQL | ObtenerServicios |

La configuración permite simular respuestas exitosas y errores del servidor, sin depender de un backend externo.

## Ejecución de pruebas

Ejecutar todas las pruebas:

```bash
npm test
```

Ejecutar las pruebas en modo observación:

```bash
npm run test:watch
```

Generar el informe de cobertura:

```bash
npm run test:coverage
```

## Resultados de las pruebas

- Suites aprobadas: 4 de 4.
- Pruebas aprobadas: 24 de 24.
- Pruebas fallidas: 0.

## Cobertura de código

| Indicador | Mínimo requerido | Resultado | Estado |
|---|---:|---:|---|
| Statements (Stmts) | 50% | 64.21% | Cumplido |
| Functions (Funcs) | 50% | 59.03% | Cumplido |
| Lines (Lines) | 50% | 63.87% | Cumplido |
| Branches (Branch) | No requerido | 63.79% | Adicional |

Los resultados superan el porcentaje mínimo de cobertura establecido en las instrucciones de la evaluación.

Además, se configuraron umbrales mínimos de cobertura en Jest para garantizar el cumplimiento de estos requisitos en futuras ejecuciones.

## Informe de cobertura

El informe detallado de cobertura se genera automáticamente al ejecutar:

```bash
npm run test:coverage
```

El reporte HTML se encuentra en:

```
coverage/lcov-report/index.html
```

Este informe permite visualizar los porcentajes de cobertura y las líneas de código ejecutadas y no ejecutadas durante las pruebas.

## Conclusión

La implementación de pruebas unitarias y de integración permitió verificar las principales funcionalidades de Explora Travel, incluyendo la validación de datos, la administración de servicios, la gestión de reservas y las integraciones REST y GraphQL.

Las 24 pruebas implementadas se ejecutaron exitosamente y se alcanzó una cobertura superior al 50% en sentencias, funciones y líneas de código, cumpliendo con los requisitos establecidos para esta evaluación.
