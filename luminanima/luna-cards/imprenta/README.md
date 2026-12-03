# Madame Luna: archivos de imprenta

`madame-luna-tarot-imprenta.zip` contiene 81 JPG (RGB, 300 ppp, calidad 95):

| archivo | qué es |
| --- | --- |
| `00-reverso.jpg` | reverso, el mismo para todas las cartas |
| `portada.jpg` | carta de portada (va primera en el mazo) |
| `info.jpg` | carta "Tu lectura continúa" con QR a luminanima.com/espiritualidad y créditos |
| `01-el-loco.jpg` … `78-rey-de-oros.jpg` | las 78 cartas, en orden |

Medidas (plantilla tarot 2.75" × 4.75" de QPMN y MakePlayingCards):
- lienzo con sangrado: 897 × 1497 px
- corte: 825 × 1425 px (69,85 × 120,65 mm), 36 px (1/8") de sangrado por lado
- zona segura: 753 × 1353 px; el marco dorado y los textos quedan dentro
- esquinas rectas en el archivo: la imprenta las redondea al cortar

Mazo de 80 cartas = portada + info + 78. Si la imprenta cobra por tramos y 80 sale más caro que 78,
se pueden quitar portada e info.

`hoja-de-control.jpg`: todas las cartas con la línea de corte (rojo) y la zona segura (azul).
`tools/`: plantilla y scripts para volver a generarlos.
