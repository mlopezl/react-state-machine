# Book a Fly

[![Read in English](https://img.shields.io/badge/Read_in-English-3156C7?style=for-the-badge)](README.md)

Una pequeña demostración de reserva de vuelos creada con React y XState. Elige un país de destino, agrega pasajeros y consulta el resumen del boleto. La interfaz está en español. Este proyecto no busca vuelos reales ni procesa pagos.

**Demostración en línea:** https://mlopezl.github.io/react-state-machine/

## Cómo funciona

1. Comienza en la pantalla de bienvenida.
2. Selecciona un país como destino. Los nombres de los países se obtienen de [countries.dev](https://countries.dev/).
3. Agrega al menos un pasajero.
4. Consulta el resumen del boleto y finaliza el proceso. La pantalla del boleto también regresa a la pantalla de bienvenida después de cinco segundos.

XState gestiona los pasos de la reserva, el país seleccionado, la lista de pasajeros y el estado de carga de los países.

## Ejecutar en local

Necesitas Node.js y pnpm. El flujo de despliegue usa Node.js 22 y pnpm 11.

```bash
pnpm install
pnpm start
```

Abre http://localhost:3000 en el navegador. La lista de destinos requiere conexión a Internet porque se obtiene al ejecutar la aplicación.

Para generar una versión de producción en local:

```bash
pnpm run build
```

## Tecnologías utilizadas

- React
- XState y `@xstate/react`
- Create React App
- [countries.dev](https://countries.dev/) para los nombres de los países
