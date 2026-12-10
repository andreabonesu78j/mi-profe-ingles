// La serie de reels: cambia aquí el texto o la carta y vuelve a renderizar.
export const BRAND = 'Tarot de Luminanima';
export const daily = [
  {id: 'Dia01-LaEstrella', card: 'cards/17-la-estrella.webp', cardName: 'La Estrella', message: 'la esperanza vuelve', l1: 'Haz tu pregunta con calma…', l2: 'las cartas te escuchan.'},
  {id: 'Dia02-ElSol', card: 'cards/19-el-sol.webp', cardName: 'El Sol', message: 'la alegría te encuentra', l1: 'Respira y piensa en tu día…', l2: 'hay luz esperándote.'},
  {id: 'Dia03-LaEmperatriz', card: 'cards/03-la-emperatriz.webp', cardName: 'La Emperatriz', message: 'lo que cuidas, florece', l1: 'Hoy es un buen día…', l2: 'para cuidar lo que amas.'},
  {id: 'Dia04-ElMago', card: 'cards/01-el-mago.webp', cardName: 'El Mago', message: 'tienes todo para empezar', l1: '¿Llevas tiempo esperando…', l2: 'el momento de empezar?'},
];
export const three = [
  {id: 'TresCartas01-Amor', l1: '¿Tienes una pregunta…', l2: 'que no te deja dormir?', question: '¿Qué pasa con esta relación?',
    cards: [
      {img: 'cards/37-dos-de-copas.webp', name: 'Dos de Copas', meaning: 'un lazo sincero'},
      {img: 'cards/14-la-templanza.webp', name: 'La Templanza', meaning: 'paciencia y equilibrio'},
      {img: 'cards/19-el-sol.webp', name: 'El Sol', meaning: 'claridad que llega'},
    ], closing: 'Tres cartas para cualquier pregunta'},
  {id: 'TresCartas02-Trabajo', l1: 'Amor, trabajo, decisiones…', l2: 'pregunta lo que quieras.', question: '¿Debo cambiar de trabajo?',
    cards: [
      {img: 'cards/09-el-ermitano.webp', name: 'El Ermitaño', meaning: 'lo pensaste a solas'},
      {img: 'cards/10-la-rueda-de-la-fortuna.webp', name: 'La Rueda', meaning: 'el cambio ya se mueve'},
      {img: 'cards/23-dos-de-bastos.webp', name: 'Dos de Bastos', meaning: 'planear el siguiente paso'},
    ], closing: 'Pregunta gratis cada día'},
];
