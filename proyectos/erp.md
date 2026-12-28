# ERP para varios rubros

Sistema de gestión de recursos de la empresa (ERP) que reúne pagos, facturas, contratos y documentos de 11 empresas de distintos rubros: agrícola, inversiones e inmobiliario.

**Estado:** operativo, con mejoras en curso. El código es privado.

## El problema

Cada empresa tiene sus propias cuentas, facturas, contratos y documentos. Registrar todo a mano y por separado hace lento saber qué se pagó, qué falta y dónde está cada respaldo.

## Módulos

| Área | Módulos |
|---|---|
| Bancos | Transferencias, pagos, cartolas y validación de cartolas |
| Compras y ventas | Facturas de venta, facturas de compra y liquidaciones de fruta |
| Contabilidad | Vouchers y balance |
| Personas | Contratos de trabajo y contratistas |
| Documentos | Contratos de compra y venta, y documentos de cada empresa |
| Administración | Control de acceso y selección de empresas visibles |

## Cómo fluye la información

```mermaid
flowchart LR
    T[Comprobantes de<br/>transferencia] --> L[Lectura automática<br/>Gemini API]
    C[Cartolas<br/>del banco] --> L
    L --> X[Cruce automático]
    X -->|calza| V[Pago validado]
    X -->|dudoso| R[Por validar]
    R --> V
```

- Las transferencias se registran automáticamente a partir de sus comprobantes.
- Al subir una cartola, el sistema la cruza con las transferencias registradas.
- Lo que no calza con seguridad queda por validar.

El cruce es el módulo con más lógica: tiene [su propia explicación](comprobantes-y-conciliacion.md) y una [demostración con datos ficticios](../demos/conciliacion).

## Acceso

Cada persona entra con su cuenta y ve lo que corresponde a su rol: administrador, editor o contador.

## Tecnologías

AppSheet, Google Apps Script, Google Sheets, Google Drive API y Gemini API.
