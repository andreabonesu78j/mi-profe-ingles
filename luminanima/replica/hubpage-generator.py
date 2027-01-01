"""Builds the 'Espiritualidad práctica' WordPress page (Gutenberg block markup) -> hubpage.json"""
import json, html

SITE = 'https://luminanima.com'
LUNA = SITE + '/espiritualidad/'
CARDS = SITE + '/wp-content/plugins/luminanima-luna/assets/cards/'
GOLD, INK, VELVET, CREAM = '#d6af5b', '#111111', '#2b2140', '#fbfaf3'
PORTRAIT_ID, PORTRAIT = 916, SITE + '/wp-content/uploads/2026/12/madame-luna-tarotista-luminanima.webp'

e = html.escape
def p(t, cls=''):
    return f'<!-- wp:paragraph -->\n<p>{t}</p>\n<!-- /wp:paragraph -->'
def h(t, level=2):
    a = '' if level == 2 else f' {{"level":{level}}}'
    return f'<!-- wp:heading{a} -->\n<h{level} class="wp-block-heading">{e(t)}</h{level}>\n<!-- /wp:heading -->'
def btn(t, url, solid=True):
    if solid:
        return ('<!-- wp:button {"textColor":"contrast","style":{"color":{"background":"' + GOLD + '"}}} -->\n'
                f'<div class="wp-block-button"><a class="wp-block-button__link has-contrast-color has-text-color has-background wp-element-button" href="{url}" style="background-color:{GOLD}">{e(t)}</a></div>\n<!-- /wp:button -->')
    return ('<!-- wp:button {"className":"is-style-outline"} -->\n'
            f'<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="{url}">{e(t)}</a></div>\n<!-- /wp:button -->')
def buttons(*bs):
    return '<!-- wp:buttons -->\n<div class="wp-block-buttons">' + '\n'.join(bs) + '</div>\n<!-- /wp:buttons -->'
def img(src, alt, width=None, cls=''):
    a = {'sizeSlug': 'full', 'linkDestination': 'none'}
    style = ''
    if width:
        a['width'] = f'{width}px'
        style = f' style="width:{width}px"'
    return (f'<!-- wp:image {json.dumps(a)} -->\n'
            f'<figure class="wp-block-image size-full is-resized"><img src="{src}" alt="{e(alt)}"{style}/></figure>\n<!-- /wp:image -->') if width else (
            f'<!-- wp:image {json.dumps(a)} -->\n<figure class="wp-block-image size-full"><img src="{src}" alt="{e(alt)}"/></figure>\n<!-- /wp:image -->')
def cols(*cs, valign=None):
    a = f' {{"verticalAlignment":"{valign}","align":"wide"}}' if valign else ' {"align":"wide"}'
    vc = (f' alignwide are-vertically-aligned-{valign}') if valign else ' alignwide'
    inner = ''
    for c in cs:
        ca = f' {{"verticalAlignment":"{valign}"}}' if valign else ''
        cc = f' is-vertically-aligned-{valign}' if valign else ''
        inner += f'<!-- wp:column{ca} -->\n<div class="wp-block-column{cc}">' + '\n'.join(c) + '</div>\n<!-- /wp:column -->\n'
    return f'<!-- wp:columns{a} -->\n<div class="wp-block-columns{vc}">' + inner + '</div>\n<!-- /wp:columns -->'
def spacer(px):
    return f'<!-- wp:spacer {{"height":"{px}px"}} -->\n<div style="height:{px}px" aria-hidden="true" class="wp-block-spacer"></div>\n<!-- /wp:spacer -->'
def box(inner, bg, text=None):
    a = {'style': {'color': {'background': bg}, 'border': {'radius': '16px'},
                   'spacing': {'padding': {k: 'var:preset|spacing|50' for k in ('top', 'right', 'bottom', 'left')}}},
         'align': 'wide', 'layout': {'type': 'constrained'}}
    cls = 'wp-block-group alignwide has-background'
    if text:
        a['textColor'] = text
        cls = f'wp-block-group alignwide has-{text}-color has-text-color has-background'
    pad = ';'.join(f'padding-{k}:var(--wp--preset--spacing--50)' for k in ('top', 'right', 'bottom', 'left'))
    return (f'<!-- wp:group {json.dumps(a)} -->\n<div class="{cls}" style="border-radius:16px;background-color:{bg};{pad}">'
            + '\n'.join(inner) + '</div>\n<!-- /wp:group -->')
def details(q, a):
    return f'<!-- wp:details -->\n<details class="wp-block-details"><summary>{e(q)}</summary>' + p(e(a)) + '</details>\n<!-- /wp:details -->'

paths = [
    ('Tarot con Madame Luna', 'Lecturas de tres cartas, carta del día y el significado de cada arcano, al derecho e invertido.', LUNA),
    ('Carta del día', 'Una carta cada mañana con una idea sencilla para tu día. Gratis y sin registro.', LUNA + 'carta-del-dia/'),
    ('Horóscopo', 'Tu signo cada semana, con consejos para el amor, el trabajo y el bienestar.', None),
    ('Astrología', 'Tu carta natal explicada con palabras claras: Sol, Luna, ascendente y lo que te mueve.', None),
    ('Desarrollo personal', 'Prácticas cortas de escritura, respiración y gratitud para conocerte y bajar el ritmo.', None),
    ('Rituales', 'Rituales sencillos de luna nueva, luna llena e intención, con materiales que ya tienes en casa.', None),
]
def path_col(t, d, url):
    last = (f'<a href="{url}"><strong>Entrar →</strong></a>' if url else '<em>Próximamente</em>')
    return [h(t, 3), p(e(d)), p(last)]

values = [
    ('Sin dogmas', 'No tienes que creer en nada para empezar. Usamos el tarot y la astrología como espejos para reflexionar, no como reglas.'),
    ('Con mucho amor', 'Nada de miedo ni de predicciones fatalistas. Cada mensaje busca que salgas con más calma y más claridad.'),
    ('Claro y honesto', 'Lo gratis es gratis de verdad. Si algún día algo tiene precio, lo verás antes de pagar, sin cobros sorpresa.'),
    ('Tu espacio privado', 'Tus preguntas y tus lecturas solo las ves tú. No las mostramos a nadie.'),
]
faq = [
    ('¿Qué es la espiritualidad práctica?', 'Es usar herramientas como el tarot, la astrología, los rituales y la escritura para entenderte mejor en tu vida diaria: cómo te sientes, qué necesitas y qué quieres decidir. Sin religión ni dogmas, a tu ritmo.'),
    ('¿El tarot predice el futuro?', 'En Luminanima lo usamos para reflexionar, no para predecir hechos. Las cartas te ayudan a mirar tu situación desde otro ángulo y a escuchar tu intuición. Las decisiones siempre son tuyas.'),
    ('¿Es gratis?', 'Sí. La carta del día y el significado de las 78 cartas son gratis y no necesitan registro. Con una cuenta gratuita tienes además una lectura de tres cartas con Madame Luna cada día.'),
    ('¿Cuándo llegan el horóscopo, la astrología y los rituales?', 'Estamos preparándolos con el mismo cuidado que el tarot. Los iremos abriendo en esta misma página; mientras tanto, la carta del día es un buen ritual diario para empezar.'),
    ('¿Sustituye a un terapeuta o a un médico?', 'No. Estas prácticas acompañan tu bienestar, pero no sustituyen la ayuda profesional. Si estás pasando por un momento difícil, habla con un profesional de la salud o con un servicio de ayuda de tu país.'),
]

blocks = [
    cols(
        [p('<strong>Luminanima · Espiritualidad</strong>'),
         p('Horóscopo, tarot, astrología, prácticas de desarrollo personal y rituales diseñados para que entiendas mejor tus procesos, reconectes con tu intuición y tomes decisiones con más claridad. Sin dogmas, con mucho amor, para cuidar tu bienestar mental y bajar el estrés.'),
         buttons(btn('Saca tu carta del día', LUNA + 'carta-del-dia/'), btn('Pregúntale a Madame Luna', LUNA + 'preguntar/', False))],
        [img(CARDS + '17-la-estrella.webp', 'Carta del tarot La Estrella', 260)],
        valign='center'),
    spacer(40),
    box([cols(
        [f'<!-- wp:image {{"id":{PORTRAIT_ID},"sizeSlug":"large","linkDestination":"none"}} -->\n'
                        f'<figure class="wp-block-image size-large"><img src="{PORTRAIT}" alt="Retrato de Madame Luna, la tarotista de Luminanima (imagen ilustrativa)" class="wp-image-{PORTRAIT_ID}"/><figcaption class="wp-element-caption">Imagen ilustrativa</figcaption></figure>\n<!-- /wp:image -->'],
        [h('Tarot con Madame Luna'),
         p('Madame Luna es la tarotista de Luminanima. Te habla claro y con cariño, sobre las cartas que salieron de verdad y sobre tu pregunta, nunca con miedo. Empieza por la carta del día: es gratis y no necesitas registrarte.'),
         buttons(btn('Conoce a Madame Luna', LUNA), btn('Carta del día gratis', LUNA + 'carta-del-dia/')),
         buttons(btn('Lectura de tres cartas', LUNA + 'preguntar/'), btn('Significado de las 78 cartas', LUNA + 'cartas/'))],
        valign='center')], VELVET, 'base'),
    spacer(40),
    h('Elige tu camino'),
    p('Cada sección es una herramienta distinta para conocerte mejor. Abrimos una a una, cuando están listas.'),
    cols(*[path_col(*x) for x in paths[:3]]),
    cols(*[path_col(*x) for x in paths[3:]]),
    spacer(30),
    h('Cómo te acompañamos'),
    cols(*[[h(t, 3), p(e(d))] for t, d in values[:2]]),
    cols(*[[h(t, 3), p(e(d))] for t, d in values[2:]]),
    spacer(30),
    h('Preguntas frecuentes'),
    *[details(q, a) for q, a in faq],
    spacer(40),
    box([h('Empieza hoy con una carta'),
         p('Respira, piensa en tu día y saca tu carta. Es un minuto para ti.'),
         buttons(btn('Sacar mi carta del día', LUNA + 'carta-del-dia/'))], CREAM),
    spacer(20),
    p('<em>Estas prácticas acompañan tu bienestar; no sustituyen la ayuda médica, psicológica, legal ni financiera.</em>'),
]
content = '\n\n'.join(blocks)
json.dump({'title': 'Espiritualidad práctica', 'slug': 'espiritualidad-practica', 'status': 'publish', 'content': content,
           'excerpt': 'Tarot gratis con Madame Luna, carta del día y el significado de las 78 cartas. Pronto: horóscopo, astrología, rituales y desarrollo personal. Sin dogmas, con mucho amor.'},
          open('hubpage.json', 'w'), ensure_ascii=False)
print(len(content))
