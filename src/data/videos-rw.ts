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
  },
  "rw-chapati": {
    "id": "rw-chapati",
    "youtubeId": "40M7pkEwbWE",
    "title": "IZI CAPATI NTIWAZIHAGA // DORE UKO WAKORA CHAPATI ZOROSHYE ZIRYOSHYE , Easy delicious paratha recipe",
    "channel": "Hot250 TV",
    "length": "15:47",
    "technique": false,
    "lang": "rw"
  },
  "rw-mandazi": {
    "id": "rw-mandazi",
    "youtubeId": "y8xCpmKogKI",
    "title": "AMANDAZI ARYOSHYE BIDASANZWE 😊😊😊😋😋😋😋, UKO BATEKA AMANDAZI YOROSHYE ARYOSHYE,",
    "channel": "COOK WITH CLAIRE MBABAZI",
    "length": "7:25",
    "technique": false,
    "lang": "rw"
  },
  "rw-half-cakes": {
    "id": "rw-half-cakes",
    "youtubeId": "V0-Wq5BwWfo",
    "title": "NTA AMAGI, NTA AMATA UKENEYE/ AMANDAZI Y' ISATUYE YOROSHYE/ ARYOSHYE NKA KEKE/ MANDAZI HALF CAKE",
    "channel": "COOK WITH CLAIRE MBABAZI",
    "length": "12:22",
    "technique": false,
    "lang": "rw"
  },
  "rw-sambusa": {
    "id": "rw-sambusa",
    "youtubeId": "GXmB-swIWOQ",
    "title": "GUTEKA||Dore uko wakora Isambusa z'Inyama wibereye mu rugo",
    "channel": "Hot250 TV",
    "length": "23:15",
    "technique": false,
    "lang": "rw"
  },
  "rw-boulettes": {
    "id": "rw-boulettes",
    "youtubeId": "Xufk1FWr0NY",
    "title": "EASY DELICIOUS HOME MADE BEEF MEATBALLS -UKO WAKORA BOULETTE BIKOROHEYE",
    "channel": "EASY DELICIOUS WITH ANTOINETTE ",
    "length": "13:21",
    "technique": false,
    "lang": "rw"
  },
  "rw-pizza": {
    "id": "rw-pizza",
    "youtubeId": "w32HtyaD63Q",
    "title": "pizza:uko wakora pizza wibereye murugo kandi ikaza iryoshye😋😋😋",
    "channel": "Walida Nzayisenga ",
    "length": "13:47",
    "technique": false,
    "lang": "rw"
  },
  "rw-doughnuts": {
    "id": "rw-doughnuts",
    "youtubeId": "GltLhIsxxhc",
    "title": "How To Make Special Beignet😋At Home Easy Delicious 😋 Recipe 😋",
    "channel": "Chef_Rama2",
    "length": "11:51",
    "technique": false,
    "lang": "rw"
  },
  "rw-pancakes": {
    "id": "rw-pancakes",
    "youtubeId": "4o1tPyAhXnM",
    "title": "MENYA GUTEKA PANCAKES ZIRYOSHYE KU BURYO BWOROSHYE UKORESHEJE IPANU",
    "channel": "Hot250 TV",
    "length": "14:56",
    "technique": false,
    "lang": "rw"
  },
  "rw-sausages": {
    "id": "rw-sausages",
    "youtubeId": "QYGrEp3LXFo",
    "title": "EASY DELICIOUS UKO WATEKA SOSISO MU BUNDI BURYO #COOKING #RWANDA #FOOD #SAUSAGE #SAUCISE #EASY#QUICK",
    "channel": "EASY DELICIOUS WITH ANTOINETTE ",
    "length": "9:39",
    "technique": false,
    "lang": "rw",
    "note": "Shows how to cook bought sausages."
  },
  "rw-banana-cake": {
    "id": "rw-banana-cake",
    "youtubeId": "epYoqXXySyI",
    "title": "🎂😋NTA FURU,KORESHA IMBABURA UTEKE CAKE IRYOSHYE// GUTEKA KEKE Y'IMINEKE // EASY BANANA CAKE RECIPE",
    "channel": "Hot250 TV",
    "length": "18:32",
    "technique": false,
    "lang": "rw",
    "note": "Baked on a charcoal stove (imbabura), without an oven."
  }
};
