import type { GameOrnament, RecipientPayload } from "@/features/christmas-game/types";

export const FINAL_GREETING =
  "¡Feliz Navidad! Que no te falten la salud, la mesa llena, la gente que te quiere y motivos para reírte. Y que el 2027 te salga bonito.";

const OBJECTS_PER_GAME = 12;

const CHRISTMAS_FILLERS: readonly GameOrnament[] = [
  { id: "christmas-santa", label: "Papá Noel", kind: "inline", svgId: "santa" },
  { id: "christmas-turkey", label: "Pavo navideño", kind: "inline", svgId: "turkey" },
  { id: "christmas-gingerbread", label: "Galleta de jengibre", kind: "inline", svgId: "gingerbread" },
  { id: "christmas-bell", label: "Campana navideña", kind: "inline", svgId: "bell" },
  { id: "christmas-gift", label: "Regalo navideño", kind: "inline", svgId: "gift" },
  { id: "christmas-candy-cane", label: "Bastón de caramelo", kind: "inline", svgId: "candy-cane" },
  { id: "christmas-snowman", label: "Muñeco de nieve", kind: "inline", svgId: "snowman" },
  { id: "christmas-hot-chocolate", label: "Chocolate caliente", kind: "inline", svgId: "hot-chocolate" },
  { id: "christmas-ornament", label: "Esfera navideña", kind: "inline", svgId: "ornament" },
  { id: "christmas-sock", label: "Bota navideña", kind: "inline", svgId: "sock" },
  { id: "christmas-candle", label: "Vela navideña", kind: "inline", svgId: "candle" },
  { id: "christmas-reindeer", label: "Reno navideño", kind: "inline", svgId: "reindeer" },
];

function fillToTwelve(personalObjects: GameOrnament[]): GameOrnament[] {
  if (personalObjects.length >= OBJECTS_PER_GAME) {
    return personalObjects.slice(0, OBJECTS_PER_GAME);
  }
  const needed = OBJECTS_PER_GAME - personalObjects.length;
  return [...personalObjects, ...CHRISTMAS_FILLERS.slice(0, needed)];
}

function img(id: string, label: string, src: string): GameOrnament {
  return { id, label, kind: "image", src };
}

const ROLAN_OBJECTS = fillToTwelve([
  img("rolan-glasses", "Lentes", "/ornaments/Rolan/glasses.svg"),
  img("rolan-money", "Dinero", "/ornaments/Rolan/money.svg"),
  img("rolan-red-emblem", "Emblema rojo", "/ornaments/Rolan/red-emblem.svg"),
  img("rolan-mototaxi", "Mototaxi azul", "/ornaments/Rolan/mototaxi.svg"),
  img("rolan-bunny-costume", "Disfraz de conejo", "/ornaments/Rolan/bunny-costume.svg"),
  img("rolan-watermelon", "Sandía", "/ornaments/Rolan/watermelon.svg"),
  img("rolan-motorcycle", "Moto deportiva", "/ornaments/Rolan/sport-motorcycle.svg"),
  img("rolan-turtle", "Tortuga", "/ornaments/Rolan/turtle.svg"),
  img("rolan-cocktails", "Cócteles 2x1", "/ornaments/Rolan/cocktails-2x1.svg"),
  img("rolan-beer", "Cerveza", "/ornaments/Rolan/beer.svg"),
]);

const JOSE_OBJECTS = fillToTwelve([
  img("jose-frog", "Sapito con gorra", "/ornaments/Jose/sapito.svg"),
  img("jose-bottle", "Biberón", "/ornaments/Jose/biberon.svg"),
  img("jose-baby", "Bebé", "/ornaments/Jose/bebe.svg"),
  img("jose-mouse", "Mouse GG", "/ornaments/Jose/mouse.svg"),
  img("jose-car", "Auto AJI-623", "/ornaments/Jose/carro.svg"),
  img("jose-scooter", "Motoneta con casco", "/ornaments/Jose/motoneta.svg"),
  img("jose-dog", "Perrito", "/ornaments/Jose/perro.svg"),
  img("jose-snowflake", "Copo de nieve", "/ornaments/Jose/copo.svg"),
  img("jose-wave", "Ola y foco", "/ornaments/Jose/mar-y-luz.svg"),
  img("jose-beer", "Cerveza", "/ornaments/Jose/chela.svg"),
  img("jose-oranges", "Dos naranjas", "/ornaments/Jose/naranjas.svg"),
  img("jose-phone", "Celular misterioso", "/ornaments/Jose/celular.svg"),
]);

const LEANDRO_OBJECTS = fillToTwelve([
  img("leandro-controller", "Control gamer", "/ornaments/Leandro/game-controller.svg"),
  img("leandro-palm", "Palmera al atardecer", "/ornaments/Leandro/sunset-palm.svg"),
  img("leandro-cape", "Capa de héroe", "/ornaments/Leandro/hero-cape.svg"),
  img("leandro-core", "Núcleo de energía", "/ornaments/Leandro/energy-core.svg"),
  {
    id: "leandro-case-file",
    label: "Expediente secreto",
    kind: "image",
    src: "/ornaments/Leandro/open-case-file.svg",
    enlargeOnPop: true,
  },
]);

const DIEGO_OBJECTS = fillToTwelve([
  img("diego-flashlight", "Linterna UV", "/ornaments/Diego/uv-flashlight.svg"),
  img("diego-horse", "Caballo con sombrero", "/ornaments/Diego/cowboy-horse.svg"),
  img("diego-glasses", "Lentes", "/ornaments/Diego/glasses.svg"),
  img("diego-almond", "Almendra", "/ornaments/Diego/almond.svg"),
  img("diego-sandwich", "Pan con queso", "/ornaments/Diego/cheese-sandwich.svg"),
  img("diego-goth", "Chica gótica", "/ornaments/Diego/goth-girl.svg"),
  img("diego-sniper", "Francotirador", "/ornaments/Diego/sniper-rifle.svg"),
]);

const YANET_OBJECTS = fillToTwelve([
  img("yanet-panettone", "Panetón", "/ornaments/Yanet/panettone.svg"),
  img("yanet-pollipapa", "Pollipapa", "/ornaments/Yanet/fried-chicken-fries.svg"),
  img("yanet-socks", "Medias de palta", "/ornaments/Yanet/avocado-socks.svg"),
  img("yanet-wine", "Vino", "/ornaments/Yanet/wine.svg"),
  img("yanet-tornado", "Tornado", "/ornaments/Yanet/tornado.svg"),
  img("yanet-book", "Orgullo y prejuicio", "/ornaments/Yanet/pride-and-prejudice.svg"),
  img("yanet-forest", "Bosque lluvioso", "/ornaments/Yanet/twilight-forest.svg"),
  img("yanet-moon", "Luna llena", "/ornaments/Yanet/full-moon.svg"),
]);

const FRIDA_OBJECTS = fillToTwelve([
  img("frida-plane", "Avión con maletas", "/ornaments/Frida/plane-with-suitcases.svg"),
  img("frida-beach", "Playa", "/ornaments/Frida/beach.svg"),
  img("frida-phone-booth", "Cabina telefónica de Londres", "/ornaments/Frida/london-phone-booth.svg"),
  img("frida-space", "Agujero negro", "/ornaments/Frida/interstellar.svg"),
  img("frida-hiker", "Excursionista", "/ornaments/Frida/hiker.svg"),
  img("frida-climbing", "Escalada de montaña", "/ornaments/Frida/mountain-climbing.svg"),
  img("frida-dog", "Perrito", "/ornaments/Frida/dog.svg"),
]);

export const GENERIC_RECIPIENT: RecipientPayload = {
  nickname: "amigo",
  isGeneric: true,
  message: "Que tengas una linda Navidad, con comida rica y buena compañía.",
  finalGreeting: FINAL_GREETING,
  objects: [...CHRISTMAS_FILLERS],
};

/**
 * Server-only map of personalized recipients.
 */
export const RECIPIENTS_BY_CODE: Readonly<Record<string, RecipientPayload>> = {
  "rolan-x7k2": {
    nickname: "Tolan",
    message:
      "¿Dónde está su canastón de la mamita Alicia, ahh? ¡¿AHHHHHHHHHHHHHH?!!!",
    finalGreeting: FINAL_GREETING,
    objects: ROLAN_OBJECTS,
  },
  "jose-m4p9": {
    nickname: "José",
    message: "¿Tú qué cosa te llamabas?",
    finalGreeting: FINAL_GREETING,
    objects: JOSE_OBJECTS,
  },
  "kotaro-p8v3": {
    nickname: "Kotaro",
    message: "Kotaro, que la tesis salga antes que tu próxima partida.",
    finalGreeting: FINAL_GREETING,
    objects: LEANDRO_OBJECTS,
  },
  "diego-q3n8": {
    nickname: "Diego",
    message:
      "Diego, que esta Navidad no te falte vida, loot ni pan con queso.",
    finalGreeting: FINAL_GREETING,
    objects: DIEGO_OBJECTS,
  },
  "yanet-r5m4": {
    nickname: "Yanet",
    message:
      "Mi dormilona, lo mejor de mi año fue tenerte. Brindemos con vino y panetón.",
    finalGreeting: FINAL_GREETING,
    objects: YANET_OBJECTS,
  },
  "frida-w9c6": {
    nickname: "Frida",
    message:
      "En otra vida quizá nos tocaba el mismo baile. En esta, que no te falten viajes.",
    finalGreeting: FINAL_GREETING,
    objects: FRIDA_OBJECTS,
  },
};
