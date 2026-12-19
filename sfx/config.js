// 🔊 EFECTOS DE SONIDO Y VOZ DE LILNAAY
// Copia tus audios (mp3/ogg/wav) en esta carpeta "sfx" y anótalos aquí.
// Puedes poner VARIOS por evento: el juego elige uno al azar (ideal para voces).
// Si un evento queda vacío, el juego usa un sonidito retro por defecto.
window.SFX = {
  inicio:    [],  // al empezar la partida        ej: "sfx/voz_vamos.mp3"
  salto:     [],  // al saltar                     ej: "sfx/voz_hup.mp3"
  agacharse: [],  // al agacharse
  moneda:    [],  // al recoger moneda
  golpe:     [],  // al chocar                     ej: "sfx/voz_auch.mp3"
  game_over: [],  // al perder
  escudo:    [],  // cuando el escudo te salva
  record:    [],  // nuevo récord                  ej: "sfx/voz_heeee.mp3"
  arcoiris:  [],  // al recoger moneda arcoíris
  habilidad: [],  // al activar el poder de disparo (3 arcoíris)
  disparo:   [],  // cada disparo
  explosion: [],  // cuando un disparo destruye un obstáculo
  iman:      [],  // al activar el imán
  escudo_on: [],  // al activar el escudo
  bandimax:  [],  // al recoger la botella Bandimax (ralentiza)
  evento:    [],  // llega un camión o una bandada
  mision:    [],  // misión lista / evento superado
  click:     [],  // botones del menú
};
