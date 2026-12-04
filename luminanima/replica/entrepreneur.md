# Madame Luna: lo que odian y lo que aman los usuarios de tarot

**Muestra:** `reviews.csv` = 300 reseñas de App Store US (100 Labyrinthos, 100 Witch AI Tarot, 100 Co-Star), jul–dic 2026. 205 de 4–5★, 95 de 1–3★. El CSV no trae reseñas de Play, aunque recon.md hable de 50. Los enlaces van a la página de reseñas de cada app; no hay enlace por reseña.
**Cómo conté:** leí a mano las 95 reseñas de 1–3★ y asigné cada una a uno o varios temas. Lo que gusta lo conté con palabras clave en las 205 de 4–5★, así que es una cifra aproximada. Las citas en inglés son literales.
**Web en español:** hice 5 búsquedas. Trustpilot, OCU y GoWork están bloqueados en esta sesión, así que no pude abrir las páginas. Por eso no cito textos de la web: solo los resumo y doy el enlace.

Fuentes: [Labyrinthos](https://apps.apple.com/us/app/id1155180220?see-all=reviews) · [Witch AI Tarot](https://apps.apple.com/us/app/id6446032714?see-all=reviews) · [Co-Star](https://apps.apple.com/us/app/id1264782561?see-all=reviews)

## 1. Las 8 quejas principales (frecuencia × gravedad)

| # | Queja | Nº (1–3★) | Apps |
|---|---|---|---|
| 1 | Tono negativo, fatalista o cruel; "rompe con tu pareja" | 26 (+1 de 4★) | Co-Star |
| 2 | Lecturas genéricas, repetitivas, sin sentido ("AI slop") | 22, y otras 11 que rechazan la IA en sí | sobre todo Co-Star; Labyrinthos (significados contradictorios) |
| 3 | Paywall: "todo cuesta", journal de pago, ventanas para pagar más | 17 | las 3 |
| 4 | Cobro sin servicio: doble cargo, 5× por un paquete, pregunta no respondida pero cobrada, sin reembolso | 6 (+1 de 4★) | Co-Star, Witch, Labyrinthos |
| 5 | Bugs: racha borrada, widget roto, botón "continuar" tapado, no deja borrar la cuenta | 11 | las 3 |
| 6 | El soporte no contesta | 7 | las 3 |
| 7 | Personalización invasiva y privacidad | 7 | Labyrinthos, Co-Star |
| 8 | Seguridad y anuncio con premio que no llega | 2 (pocos casos, pero graves) | Witch |

1. *"All the ai on this app does is degrade me, fear monger me into feeling bad about myself"* ([Co-Star](https://apps.apple.com/us/app/id1264782561?see-all=reviews)).
2. *"the horoscopes were silly and nonsensical, and repetitive"*.
3. *"I can't do anything without a subscription… Please don't harass, give me some time to decide."* ([Labyrinthos](https://apps.apple.com/us/app/id1155180220?see-all=reviews)).
4. *"if you ask your question and it can't answer it, it will take your money as if it has answered"* (Co-Star, 4★). *"charging you 5x for only the 1 bundle of questions"* (Co-Star)
5. *"my streak reset… The widget doesn't work either. Reported both and nothing has happened."* ([Witch](https://apps.apple.com/us/app/id6446032714?see-all=reviews))
6. *"nothing but an auto reply, both via email and through their form online"* (Co-Star)
7. *"It pulled some kind of information on my job titles through my email and they are now in every reading."* (Labyrinthos)
8. *"I asked it if a known pedo is a good person and it said he is honest"* (Witch). *"the add would not close no matter how much I press x"* (Witch)

Un aviso para nuestro público: *"the app keeps breaking down in the spanish version"* (Witch, 5★). Si la versión en español es de segunda, se nota.

**Mercado hispano (web, sin verificar en la página):**
- Tarot telefónico 806: se cobra en la factura del teléfono y el coste no queda claro durante la llamada ([Periódico de Ibiza, contenido patrocinado](https://www.periodicodeibiza.es/noticias/sociedad/2023/11/22/2054885/tarot-806-tarot-telefonico-llamar-para-caer-estafa.html)).
- Una "prueba" de 0,10 € seguida de un cargo de 49,90 € sin aviso, y nadie contesta los correos ([Trustpilot](https://es.trustpilot.com/review/www.qvuxo.com); no consta qué servicio es).
- En las reclamaciones públicas de la OCU, el resultado de búsqueda describe una consulta de tarot (Wengo) tras la que llegaron cargos mensuales de 19,90 € por una suscripción que el usuario dice no haber aceptado, y otra queja por 49 € cobrados tras una consulta de 5 € ([OCU](https://www.ocu.org/reclamar/lista-reclamaciones-publicas/me-han-cobrado-49-euros-indebi/b61692c1f02be56238)).

En español, "tarot" y "estafa" aparecen juntos casi siempre por **cobros opacos**.

## 2. Lo que aman (4–5★, conteo aproximado por palabras clave)

1. **Aprender las cartas** (37): *"Very educational and easy to learn"* (Labyrinthos)
2. **Que acierte y resuene** (32): *"Ngl, really accurate but also healing."* (Labyrinthos)
3. **El ritual diario** (28): *"This app centers me in the morning as I begin my day."* (Labyrinthos)
4. **Diseño bonito y calmado** (26), y que respete la privacidad: *"so far hasn't seemed to use my device against me. Good job respecting users' privacy!"* (Labyrinthos)
5. **Un plan gratis generoso y un tono amable** (16): *"i love the free features on this app, i can do so much and not have to worry about paying for it"* (Labyrinthos). *"clear and precise yet gentle manner"* (Witch)

También piden poder hacer sus propias preguntas y una carta aclaratoria gratis: *"one free clarifier card to narrow down your original reading would be nice"* (Witch).

## 3. Plan para el flujo de LECTURA de Madame Luna

| Queja | Decisión de producto |
|---|---|
| 1 Fatalismo | El prompt prohíbe predicciones de desgracia y órdenes de vida ("deja a tu pareja"). Las cartas difíciles se leen como reto y acción posible, siempre con libre albedrío. Antes de mostrar la lectura, un control revisa el tono y la regenera si es fatalista. |
| 2 Genérico / IA oculta | Cada lectura nombra cada carta y su posición, y cita la pregunta con las palabras del usuario. Lista de muletillas prohibidas ("no es X, es Y", rayas largas). Se dice claramente que es IA ("Lectura generada con inteligencia artificial"). Español nativo con variantes LatAm/ES; nada traducido del inglés. |
| 3 Paywall | Carta del día, historial y notas personales gratis para siempre. Sin ventanas emergentes que pidan pagar a quien ya paga. Pagar es opcional: créditos sueltos, sin suscripción obligatoria. |
| 4 Cobros | El precio en créditos y en €/$ se ve **antes** de tocar "Leer". Sin pruebas que se conviertan en suscripción. Si la IA falla, el crédito vuelve solo (registro idempotente). Si la pregunta no se puede responder (seguridad), se avisa antes de cobrar y no se cobra. Cancelar con un clic. Nunca cobros por minuto. |
| 5 Bugs | La pregunta con el teclado abierto se prueba en móvil (botón siempre visible). Si cierras la pestaña, la lectura se guarda en el historial. Borrar la cuenta funciona y tiene test e2e. |
| 6 Soporte | Formulario dentro de la app con respuesta humana en menos de 48 h. Los reembolsos automáticos quitan la mayoría de los tickets. |
| 7 Privacidad | Solo se usa lo que el usuario escribió en esa lectura. Sin datos del email, contactos ni micrófono. |
| 8 Seguridad y anuncio | Si preguntas si alguien peligroso o un agresor es "buena persona", no hay lectura: se redirige a recursos de ayuda. También se redirige en salud, temas legales, autolesión y menores. Una lectura gratis con anuncio cada 30 días: el premio se concede en el servidor (SSV) y, si el anuncio falla, se ofrecen alternativas sin perder el intento. |
| Extra | **Una pregunta de seguimiento** sobre la misma tirada, incluida en el precio. Responde a la petición de la "carta aclaratoria". |

## 4. Posicionamiento

**Ángulo:** Madame Luna es el tarot con IA en español que te habla claro y con cariño, sobre tus cartas y tu pregunta, sin cobros sorpresa.

Afirmaciones que podemos hacer con honestidad (si se construye lo de arriba):
1. "Ves el precio antes de cada lectura. Sin suscripción obligatoria."
2. "Si la lectura falla, tu crédito vuelve solo."
3. "Cada lectura habla de tus cartas y de tu pregunta, y te decimos que la escribe una IA."

Pendiente: abrir Trustpilot, OCU y Reddit para citar textos en español de forma literal (están bloqueados en esta sesión).
