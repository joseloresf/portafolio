# Inventario de bodega agrícola

Aplicación para controlar los fitosanitarios y fertilizantes de la bodega de una empresa agrícola, desde el teléfono o el computador.

**Estado:** en producción, con movimientos registrados desde 2025. La aplicación es privada. Hay una [demostración con datos ficticios](../demos/inventario).

## El problema

En una bodega agrícola conviven decenas de productos, en litros y en kilos, que entran y salen todo el año. Sin un registro de cada movimiento no se sabe cuánto queda ni cuándo se usó.

## La solución

- **Productos por categoría:** acaricidas, bactericidas y fertilizantes, entre otras, con su stock a la vista.
- **Ficha de cada producto:** foto del envase, etiqueta, unidad de medida y stock disponible.
- **Movimientos:** cada entrada suma y cada salida resta, con fecha y hora.
- **Historial:** la ficha muestra todos los cambios del producto, del más reciente al más antiguo.

```mermaid
flowchart LR
    E[Entrada<br/>+ cantidad] --> M[(Movimientos)]
    S[Salida<br/>− cantidad] --> M
    M --> K[Stock disponible]
    M --> H[Historial<br/>por producto]
```

## Decisiones de diseño

- **Un solo registro para entradas y salidas.** Una cantidad positiva agrega y una negativa quita, así el formulario es corto y se llena en la bodega.
- **La etiqueta va en la ficha.** Quien retira un producto puede consultarla sin buscar el envase.

## Tecnología

AppSheet.
