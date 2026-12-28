# Conciliación bancaria

Une cada comprobante de pago con su movimiento en el banco y deja para revisión solo lo dudoso.

> **Todos los datos son ficticios.** Las empresas, las fechas y los montos son inventados.

![Vista de la conciliación](../../capturas/conciliacion.png)

Es una versión reducida, escrita de nuevo para este portafolio, de un [sistema que está en uso diario](../../proyectos/comprobantes-y-conciliacion.md). No contiene código ni datos de la empresa.

## Qué hace

1. **Calce directo:** coinciden el monto, la fecha (hasta 3 días de diferencia) y el proveedor.
2. **Pago dividido:** busca una combinación de transferencias que sume exactamente el comprobante.
3. **Por revisar:** coincide el monto, pero el banco no nombra al proveedor. Al confirmarlo, aprende la glosa y vuelve a conciliar.
4. **Posible duplicado:** hay otro comprobante con el mismo proveedor, monto y fecha.

## Ejecutarla

Abre `index.html` en el navegador. Para correr las pruebas, con Node.js 20 o superior:

```bash
cd demos/conciliacion
node --test
```
