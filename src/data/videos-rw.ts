// Kinyarwanda baking videos on YouTube, checked with YouTube's oEmbed endpoint
// (public and embeddable). Chosen by their Kinyarwanda titles from Rwandan
// creators; matched to the closest recipe in the app.
import type { Video } from './videos';

export const RW_VIDEOS: Record<string, Video> = {
  "rw-sponge": {
    "id": "rw-sponge",
    "youtubeId": "LLjIqJJVKXg",
    "title": "Uko bakora cake nziza yoroshye cyane nka eponge🍰😋|| Iraryoha cyane😍 || How to make sponge cake🍰😋",
    "channel": "UDAHOGORA",
    "length": "12:51",
    "technique": false,
    "lang": "rw"
  },
  "rw-cake-home": {
    "id": "rw-cake-home",
    "youtubeId": "UWiGHUUh3jQ",
    "title": "MENYA GUTEKA CAKE MURUGO, HOW TO COOK CAKE EASY AT HOME #gutekacake, #homecook #Cake",
    "channel": "COOK WITH CLAIRE MBABAZI",
    "length": "10:49",
    "technique": false,
    "lang": "rw"
  },
  "rw-wedding": {
    "id": "rw-wedding",
    "youtubeId": "BKmCrk_VdK4",
    "title": "Uko wakora cake y'ubukwe mugihe gito (How To Make a Wedding Cake)",
    "channel": "Uburyo Shyingiro [Bikorwa Bite]",
    "length": "2:57",
    "technique": false,
    "lang": "rw"
  },
  "rw-cake-decorated": {
    "id": "rw-cake-decorated",
    "youtubeId": "f4P-qZO2rqQ",
    "title": "Dore uko wateka cake kumbabura||Ugakora decoration nziza||Biroroshye gukorwa|| Singobwa ifuru",
    "channel": "COOK WITH CLAIRE MBABAZI",
    "length": "24:13",
    "technique": false,
    "lang": "rw",
    "note": "Bayiteka ku mbabura aho gukoresha ifuru (baked on a charcoal stove, not an oven)."
  },
  "rw-carrot": {
    "id": "rw-carrot",
    "youtubeId": "VLxUTf6qEXo",
    "title": "UKO WAKORA KEKE YA KAROTI. How to bake carrots cake. Burya ntabwo bikomeye. Nawe wakwikorera Cake!",
    "channel": "KITCHENCARE by Chef Jeanine ",
    "length": "12:39",
    "technique": false,
    "lang": "rw"
  },
  "rw-bread-oven": {
    "id": "rw-bread-oven",
    "youtubeId": "jWOUZwf3RCA",
    "title": "DORE UBURYO BWOROSHYE BWO GUKORA IMIGATI UKORESHEJE IFURU IYARIYO YOSE/ How to make  homemade Bread",
    "channel": "PAPY EMPIRE TV",
    "length": "22:18",
    "technique": false,
    "lang": "rw"
  },
  "rw-soft-bread": {
    "id": "rw-soft-bread",
    "youtubeId": "ukz9yxCHi14",
    "title": "GUTEKA IMIGATI YOROSHYE, HOW TO COOK SOFT BREAD AT HOME",
    "channel": "COOK WITH CLAIRE MBABAZI",
    "length": "12:31",
    "technique": false,
    "lang": "rw"
  },
  "rw-cupcakes": {
    "id": "rw-cupcakes",
    "youtubeId": "_u4qEiYPrqY",
    "title": "DORE UKO WAKORA CUP CAKE",
    "channel": "COOK WITH CLAIRE MBABAZI",
    "length": "12:00",
    "technique": false,
    "lang": "rw"
  },
  "rw-muffins": {
    "id": "rw-muffins",
    "youtubeId": "b2P75eYhZX4",
    "title": "IGA UKO WAKORA MUFFINS CAKE BYOROSHYE WIBEREYE MURUGO ",
    "channel": "CHEF RAMA LIVE ",
    "length": "10:35",
    "technique": false,
    "lang": "rw"
  },
  "rw-biscuits": {
    "id": "rw-biscuits",
    "youtubeId": "ZmKulvwZAm4",
    "title": "DORE UKO WAKORA BISCUIT ZIRYOSHYE WIBEREYE MURUGO",
    "channel": "COOK WITH CLAIRE MBABAZI",
    "length": "10:22",
    "technique": false,
    "lang": "rw"
  },
  "rw-cookies": {
    "id": "rw-cookies",
    "youtubeId": "X3RjCUphbqk",
    "title": "Uko wakora cookies/biscuits Neza wibereye murugo😋",
    "channel": "Walida Nzayisenga ",
    "length": "10:02",
    "technique": false,
    "lang": "rw"
  }
};
