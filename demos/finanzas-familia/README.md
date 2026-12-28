# Finanzas en pareja

Aplicación web para ordenar las finanzas de una pareja: clasifica los movimientos del banco, reparte los gastos y simula dónde ahorrar.

> **Todos los datos son ficticios.** Las personas, los comercios y los montos son inventados.

![Vista del año](../../capturas/finanzas-anio.png)

Es una versión reducida de una aplicación que uso en mi casa. La reescribí para mostrarla sin exponer información privada.

## Qué hace

- **Clasifica con reglas que aprenden.** Si corriges un movimiento, propone guardar la corrección y la aplica también a los anteriores.
- **Reparte los gastos de dos formas.** En proporción al ingreso de cada uno o como fondo común.
- **Simula recortes.** Muestra el ahorro mensual y anual al bajar cada categoría.

## Cómo está hecha

HTML, CSS y JavaScript, sin dependencias. Los cálculos están separados de la pantalla para poder probarlos.

| Archivo | Contenido |
|---|---|
| `datos.js` | Generador de datos ficticios, siempre con el mismo resultado |
| `calculo.js` | Clasificación, reparto y ahorro |
| `app.js` | Pantallas y eventos |
| `pruebas/` | Pruebas de los cálculos |

## Ejecutarla

Abre `index.html` en el navegador. Para correr las pruebas, con Node.js 20 o superior:

```bash
cd demos/finanzas-familia
node --test
```
