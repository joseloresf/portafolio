# Comprobantes y conciliación bancaria

Sistema que lee comprobantes de pago con inteligencia artificial y los concilia con la cartola del banco, para varias empresas de un mismo grupo.

**Estado:** en producción, con uso diario. El código es privado. Hay una [demostración con datos ficticios](../demos/conciliacion).

## El problema

Los comprobantes se registraban a mano y después había que buscar cada uno en la cartola. Los pagos grandes salen en varias transferencias, un mismo PDF puede traer pagos a varios destinatarios y el banco no siempre nombra al proveedor.

## La solución

```mermaid
flowchart LR
    P[Comprobantes<br/>PDF o foto] --> A[Google Apps Script]
    B[Cartola<br/>del banco] --> A
    A <--> G[Gemini API<br/>lectura]
    A --> H[(Google Sheets)]
    H --> C[Conciliación<br/>automática]
    C --> H
    H <--> U[AppSheet<br/>pantallas]
    H --> V[Vouchers]
```

- **Lee** comprobantes y cartolas con inteligencia artificial y registra cada pago.
- **Separa** los PDF con varios destinatarios: queda un registro y un archivo por pago.
- **Concilia** pagos completos o divididos en varias transferencias.
- **Aprende** cómo nombra el banco a cada proveedor y reconoce pagos recurrentes.
- **Avisa** de posibles duplicados.
- **Genera** los vouchers y convierte dólares a pesos con el dólar observado del día.

La misma aplicación lleva las facturas de venta y sus pagos en pesos y dólares, con permisos según el rol: administrador, editor o contador.

## Decisiones técnicas

- **Varios modelos con reintentos.** Si un modelo de inteligencia artificial falla, el proceso reintenta y pasa al siguiente.
- **Bloqueos.** Evitan que dos ejecuciones escriban en la planilla al mismo tiempo.
- **Respaldo mensual** automático de la planilla.

## Tecnologías

Google Apps Script, Google Sheets, Google Drive API, Gemini API, pdf-lib, AppSheet y clasp.
