# Grilla de tarifas de envío

Valores actuales configurados en [`shipping.js`](./shipping.js). Precios en EUR.

## Correos

Precio por paquete del envío. El cálculo selecciona una caja que admita las piezas y su peso combinado.

| Embalaje | Dimensiones (cm) | Peso máximo | España | Europa | Resto del mundo |
|---|---:|---:|---:|---:|---:|
| Sobre plano | 44.5 × 29 × 0.2 | 1 kg | €14.60 | €20 | €60 |
| Caja pequeña | 35 × 28 × 10 | 5 kg | €17.65 | €30 | €90 |
| Caja mediana | 39 × 28 × 19 | 10 kg | €19.65 | €40 | €130 |
| Caja grande | 50 × 30 × 30 | 20 kg | €28 | €50 | €180 |

Las tarifas del sobre plano para Europa y el resto del mundo están marcadas como provisionales en el código.

Equivalencias de zonas para Correos:

- España → España
- Portugal, Francia, Bélgica, Luxemburgo, Países Bajos, Alemania, Italia, Polonia y resto de Europa → Europa
- Resto del mundo → Resto del mundo

## InPost Punto Pack

Precio final por paquete, incluido el cargo de €4 por materiales de embalaje que agrega el cálculo.

| Destino | Hasta 1 kg | Hasta 2 kg | Hasta 4 kg | Hasta 10 kg | Hasta 30 kg* | Peso máximo |
|---|---:|---:|---:|---:|---:|---:|
| España | €9 | €9 | €11 | €18 | €32 | 30 kg |
| Portugal | €10 | €10 | €13 | €21 | €38 | 30 kg |
| Francia | €13 | €13 | €16 | €27 | €50 | 30 kg |
| Bélgica | €13 | €14 | €16 | €27 | €50 | 30 kg |
| Luxemburgo | €12 | €13 | €16 | €26 | €48 | 30 kg |
| Países Bajos | €13 | €14 | €16 | €27 | €50 | 30 kg |
| Alemania | €17 | €18 | €19 | €39 | €74 | 30 kg |
| Italia | €16 | €16 | €17 | €26 | €48 | 25 kg |
| Polonia | €16 | €17 | €20 | €30 | €56 | 25 kg |

* El tramo de hasta 30 kg está limitado a 25 kg en Italia y Polonia. El peso usado para elegir el tramo incluye 2 kg de embalaje. Un pedido puede dividirse en varios paquetes; cada uno se cobra por separado y suma €4 de materiales. Italia y Polonia también tienen límites de tamaño más estrictos.

## Excepciones por producto

- Los productos con `shippingNote` requieren una cotización de Correos en lugar de las tarifas estándar por caja.
- Los productos marcados como `inpostOnly` no pueden enviarse por Correos.
- Correos no agrega un cargo monetario separado por caja o relleno; el cálculo solo contempla la caja seleccionada y las dimensiones.

## Packaging efficiency y cálculo del embalaje

- `packingEfficiency` se define en cada producto en una escala de 0 a 1: `0` significa que la pieza ocupa casi todo el volumen del paquete; `1` representa mucho espacio libre alrededor.
- Importante: actualmente `shipping.js` no usa `packingEfficiency` para elegir la caja ni calcular el precio. Cambiar ese valor, por sí solo, no modifica el costo de envío.
- Correos calcula con las dimensiones (`dims`, `dimsCompact` para piezas `flatPackable`, o `dimsFramed` cuando corresponde), el peso y la fragilidad. A las piezas frágiles les suma 4 cm de protección por lado. Para una pieza plana individual comprueba la diagonal; para varios artículos considera la huella, la profundidad acumulada y 4 cm de separación entre piezas.
- InPost calcula el tramo de peso con el peso de los productos más 2 kg de embalaje por paquete. Luego suma €4 de materiales por paquete y aplica los límites de tamaño del destino.
- El cargo de €4 por materiales solo está implementado para InPost; Correos no suma un cargo adicional separado por caja o relleno.
