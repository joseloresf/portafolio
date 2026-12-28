# Inventario de bodega

Controla el stock de una bodega agrícola a partir de sus entradas y salidas.

> **Todos los datos son ficticios.** Los productos, las fechas y las cantidades son inventados.

![Vista del inventario](../../capturas/inventario.png)

Es una versión reducida, escrita de nuevo para este portafolio, de una [aplicación en producción hecha en AppSheet](../../proyectos/inventario.md).

## Qué hace

- Muestra los productos por categoría, con su stock.
- Registra entradas y salidas con fecha y hora.
- Rechaza una salida mayor que el stock disponible.
- Calcula el stock con el historial, sin guardarlo aparte, para que nunca se contradigan.

## Ejecutarla

Abre `index.html` en el navegador. Para correr las pruebas, con Node.js 20 o superior:

```bash
cd demos/inventario
node --test
```
