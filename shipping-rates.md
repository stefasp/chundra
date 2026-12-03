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

Precio público de InPost por peso (IVA incluido), más el cargo interno de €4 por materiales de embalaje que agrega el cálculo. Fuente: [tarifas oficiales de InPost](https://www.inpost.es/envia-con-nosotros/nuestras-tarifas-envio).

| Destino | Hasta 1 kg | Hasta 2 kg | Hasta 3 kg | Hasta 5 kg | Hasta 7 kg | Hasta 10 kg | Hasta 15 kg | Hasta 20 kg | Hasta 25 kg | Hasta 30 kg* | Peso máximo |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| España | €9.28 | €9.74 | €10.27 | €11.03 | €14.29 | €17.90 | €22.76 | €27.84 | €32.64 | €37.43 | 30 kg |
| Portugal | €9.77 | €10.61 | €11.51 | €12.99 | €16.69 | €21.34 | €27.91 | €34.74 | €40.94 | €47.73 | 30 kg |
| Francia | €13.23 | €13.76 | €14.72 | €15.96 | €21.09 | €27.08 | €35.63 | €41.62 | €48.39 | €53.58 | 30 kg |
| Bélgica | €13.23 | €13.76 | €14.72 | €15.96 | €21.09 | €27.08 | €35.63 | €41.62 | €48.39 | €53.58 | 30 kg |
| Luxemburgo | €13.23 | €13.76 | €14.72 | €15.96 | €21.09 | €27.08 | €35.63 | €41.62 | €48.39 | €53.58 | 30 kg |
| Países Bajos | €13.23 | €13.76 | €14.72 | €15.96 | €21.09 | €27.08 | €35.63 | €41.62 | €48.39 | €53.58 | 30 kg |
| Alemania | €16.96 | €17.81 | €18.42 | €19.08 | €33.12 | €39.51 | €47.54 | €53.76 | €59.55 | €62.09 | 30 kg |
| Italia | €15.76 | €16.62 | €16.91 | €17.20 | €21.61 | €26.64 | €33.97 | €39.18 | €44.09 | — | 25 kg |
| Polonia | €16.65 | €17.22 | €18.21 | €19.53 | €24.73 | €29.76 | €37.10 | €42.30 | €52.62 | — | 25 kg |

* El precio por tramo incluye los €4 de materiales. Para elegir el tramo de InPost, se suman 2 kg de embalaje una sola vez por paquete, no por producto; si el pedido se divide, cada paquete suma 2 kg. Este peso extra no se aplica a Correos. Italia y Polonia tienen un peso máximo de 25 kg, por eso no hay tarifa de 30 kg; también tienen límites de tamaño más estrictos.

La calculadora interactiva de InPost mostró una tarifa distinta para Luxemburgo (€8.39 a 1 kg); esta grilla sigue la tabla pública de tarifas, que indica €9.23.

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
