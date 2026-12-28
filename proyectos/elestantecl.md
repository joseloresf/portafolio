# ElEstanteCL

Sincronización de una tienda entre un proveedor, Shopify y Mercado Libre. [Código](https://github.com/joseloresf/shopify).

**Estado:** los flujos programados están en pausa desde abril de 2026.

## El problema

Vender el mismo producto en dos canales, con stock de un tercero, obliga a revisar a mano existencias, precios y pedidos. Un dato atrasado termina en una venta sin stock o bajo el costo.

## La solución

```mermaid
flowchart LR
    D[Dropi<br/>stock y costo] --> S[Sincronizador<br/>Node.js]
    S <--> W[Shopify]
    S <--> M[Mercado Libre]
    S <--> C[Claude API]
    S --> G[Google Sheets<br/>registro y costos]
    S --> T[Telegram y WhatsApp<br/>avisos]
```

- Actualiza el stock de Shopify con el del proveedor.
- Calcula un precio mínimo con el costo, el margen y la comisión, y lo compara con la competencia.
- Usa Claude para elegir la categoría de Mercado Libre y completar los atributos obligatorios.
- Lleva los pedidos de Mercado Libre a Shopify sin duplicarlos.

## Decisiones

- **La inteligencia artificial es opcional.** Si falla la elección de categoría o la investigación de precio, el proceso sigue con reglas fijas.
- **Modo de simulación.** Varios scripts permiten revisar los cambios antes de aplicarlos.
- **Consumo a la vista.** Cada llamada a la inteligencia artificial queda registrada en una planilla.
