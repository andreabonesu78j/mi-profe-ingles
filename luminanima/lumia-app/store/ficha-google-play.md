# Lumia Tarot: ficha de Google Play y respuestas de los formularios

Todo lo que hay que copiar y pegar en Play Console, en orden.

---

## 1. Crear la app

Play Console → **Crear app**

| Campo | Qué poner |
|---|---|
| Nombre de la app | Lumia Tarot |
| Idioma predeterminado | Español (España) – es-ES. Si tu público principal es Latinoamérica, elige Español (Latinoamérica) – es-419 |
| App o juego | App |
| Gratis o de pago | Gratis |
| Declaraciones | Marca las dos casillas (políticas y leyes de exportación de EE. UU.) |

---

## 2. Ficha principal de Play Store

Panel → **Ficha principal de Play Store**

**Nombre de la app** (máx. 30 caracteres)
```
Lumia Tarot: carta del día
```

**Descripción breve** (máx. 80 caracteres)
```
Tu carta del día y una lectura de tres cartas gratis cada día, con calma.
```

**Descripción completa** (máx. 4.000 caracteres)
```
Lumia Tarot es un tarot para reflexionar con calma, sin miedo y sin promesas mágicas. Es la app de tarot de Luminanima.com.

✦ TU CARTA DEL DÍA
Respira hondo, piensa en tu día y da la vuelta a la carta. Cada mañana tienes un mensaje nuevo para acompañarte, con su significado al derecho o invertida. Si quieres, te recordamos tu carta con un aviso suave a las 9:00.

✦ PREGÚNTALE A LUMIA TAROT
Escribe lo que quieres entender sobre el amor, el trabajo, tu camino o cualquier tema. Elige tres cartas boca abajo y recibe una lectura de Pasado, Presente y Futuro escrita para tu pregunta: qué dice cada carta, qué cuentan juntas y un consejo práctico para tus próximos días.
Tienes una lectura de tres cartas gratis cada día.

✦ TU DIARIO DE LECTURAS
Cada lectura se guarda en tu diario personal. Solo tú puedes verla. Vuelve a ella cuando quieras para ver cómo ha cambiado tu camino.

✦ LAS 78 CARTAS
Explora todo el mazo: los 22 Arcanos Mayores y los 56 Arcanos Menores, con el significado de cada carta al derecho e invertida, palabras clave y un buscador. Funciona sin internet.

✦ PRIVADO Y SENCILLO
• Entra con tu cuenta de Google en un toque, sin contraseñas.
• Protege tu diario con tu huella o tu cara.
• Borra tu cuenta y tus lecturas cuando quieras, desde la misma app.

✦ CON LOS PIES EN LA TIERRA
En Lumia Tarot las cartas son una herramienta para reflexionar y conocerte mejor, no una predicción del futuro. Las lecturas se escriben con ayuda de inteligencia artificial y lo indicamos siempre. Para decisiones de salud, dinero o legales, consulta a un profesional.

Ilustraciones de las cartas: Pamela Colman Smith (1909), dominio público. Marco, nombres y colores: Luminanima.

Para personas mayores de 18 años.
```

**Recursos gráficos** (en la carpeta `store/`):

| Recurso | Archivo |
|---|---|
| Ícono de la app (512×512) | `icono-512.png` |
| Gráfico de funciones (1024×500) | `imagen-destacada-1024x500.png` |
| Capturas de pantalla del teléfono (mín. 2, máx. 8) | `capturas/1-hoy.png` … `capturas/8-entrar.png` (1080×1920) |

Las capturas son pantallas reales de la app. Usan una cuenta de demostración ("Lucía") y una lectura de ejemplo escrita para mostrar cómo se ve.

---

## 3. Configuración de la tienda

Panel → **Configuración de la tienda**

| Campo | Qué poner |
|---|---|
| Categoría | Estilo de vida |
| Etiquetas | Elige las de bienestar, horóscopo o tarot que te ofrezca |
| Correo electrónico | hola@luminanima.com |
| Sitio web | https://luminanima.com/espiritualidad/ |
| Teléfono | Opcional; puedes dejarlo vacío |

---

## 4. Contenido de la app (Panel → "Configurar tu app")

### Política de Privacidad
```
https://luminanima.com/privacidad/
```

### Acceso a la app
- Elige: **"Toda la funcionalidad o parte de ella está restringida"**.
- Añade instrucciones:
  - **Nombre:** Inicio de sesión con Google
  - **Instrucciones:**
    ```
    La carta del día y las 78 cartas funcionan sin cuenta. Para la lectura de tres cartas y el diario, toca "Cuenta" → "Entrar o crear mi cuenta" → "Continuar con Google" y usa cualquier cuenta de Google: la cuenta se crea al instante y no necesita contraseña ni código.
    ```
  - Usuario y contraseña: déjalos vacíos. No hacen falta.

### Anuncios
- **"No, mi app no contiene anuncios"**. Cuando agreguemos los anuncios con recompensa, hay que cambiarlo a "Sí".

### Clasificación del contenido
- Correo: hola@luminanima.com
- Categoría: **"Todos los demás tipos de apps"**. No es un juego ni una red social.
- En el cuestionario, responde **No** a todo: violencia, sexo, lenguaje vulgar, drogas, apuestas, compras digitales (por ahora). La interacción entre usuarios también es **No**, porque los usuarios no se ven ni se escriben entre sí.
- Si pregunta por **contenido generado por IA**, responde **Sí**: la app genera lecturas con IA y tiene un botón para reportarlas dentro de la app ("Reportar esta lectura").

### Público objetivo y contenido
- Grupos de edad: solo **18 años o más**.
- "¿La app podría atraer a niños?": **No**.

### Seguridad de los datos
- ¿Recopila o comparte datos de usuario? **Sí**
- ¿Todos los datos están cifrados en tránsito? **Sí**
- ¿Ofreces una forma de solicitar la eliminación de datos? **Sí**
- URL para borrar la cuenta: `https://luminanima.com/borrar-cuenta/`

**Tipos de datos.** Marca solo estos:

| Tipo de datos | ¿Recopilado? | ¿Compartido? | ¿Opcional? | Finalidad |
|---|---|---|---|---|
| Información personal → **Nombre** | Sí | No | Sí (la app se puede usar sin cuenta) | Funcionalidad de la app; Administración de la cuenta |
| Información personal → **Dirección de correo electrónico** | Sí | No | Sí | Funcionalidad de la app; Administración de la cuenta |
| Información personal → **IDs de usuario** (el identificador de la cuenta de Google) | Sí | No | Sí | Administración de la cuenta |
| Actividad en apps → **Otro contenido generado por el usuario** (preguntas y lecturas) | Sí | No | Sí | Funcionalidad de la app |

- Cuando pregunte si los datos se procesan de forma efímera, responde **No**: se guardan en el diario.
- **Compartido = No.** Google no cuenta como "compartir" enviar datos a un proveedor de servicios que los procesa por cuenta tuya; Anthropic (la IA) es un proveedor de servicios.
- **No marques:** ubicación, contactos, fotos, datos financieros, salud, biométricos (la huella y la cara las comprueba el propio teléfono y nunca nos llegan), identificadores del dispositivo, registros de fallos ni datos de diagnóstico.

### Otras declaraciones
| Declaración | Respuesta |
|---|---|
| App gubernamental | No |
| Funciones financieras | Mi app no ofrece funciones financieras |
| Salud | Mi app no tiene funciones de salud |
| App de noticias | No |
| Permiso de alarmas exactas | No se usa (lo quitamos de la app) |

---

## 5. Subir la app

1. **Pruebas → Prueba interna → Crear versión.**
2. Si pregunta por la **firma de apps de Google Play**, acepta **"Usar la firma de apps de Google Play"**, que es la opción recomendada.
3. Sube **`lumia-tarot-1.1.2.aab`**.
4. Nombre de la versión: `1.1.2`. Notas de la versión:
   ```
   <es-ES>
   Primera versión de Lumia Tarot: carta del día, lectura de tres cartas, diario y las 78 cartas.
   </es-ES>
   ```
5. **Testers:** crea una lista con tu correo y guarda. Abre el enlace de invitación desde tu celular para instalar la app desde Play.

### ⚠️ Paso obligatorio después de subir el .aab
Google Play vuelve a firmar la app con su propia llave, así que hay que darle a Google Cloud una segunda huella SHA-1:
1. En Play Console ve a **Prueba y lanzamiento → Configuración → Integridad de la app → Firma de apps** y copia el **"Certificado de clave de firma de apps" → Huella digital del certificado SHA-1**.
2. En console.cloud.google.com, en el proyecto **Lumia Tarot**, ve a **Clientes → Crear cliente → Android**:
   - Nombre: Lumia Tarot Android (Play)
   - Paquete: `com.luminanima.lumiatarot`
   - SHA-1: la que copiaste de Play Console.

Si no lo haces, "Continuar con Google" funcionará con el .apk de prueba pero **no** con la app instalada desde la tienda.

---

## 6. Prueba cerrada (12 personas, 14 días)

1. **Pruebas → Prueba cerrada → Crear pista** (o usa "Alpha").
2. Crea una lista de testers con los correos de Gmail de al menos **12 personas**. Usa 14 o 15 por si alguien se sale.
3. Sube la misma versión o promuévela desde la prueba interna y envíala a revisión.
4. Cuando Google la apruebe, manda el **enlace de invitación** a tus testers. Cada persona tiene que aceptar la invitación e instalar la app desde ese enlace.
5. Deben seguir en la prueba durante **14 días seguidos**. Pídeles que abran la app de vez en cuando, que saquen su carta del día y que te cuenten qué les parece.
6. Después de los 14 días aparece **"Solicitar acceso a producción"**, con unas preguntas sobre cómo fue la prueba.
