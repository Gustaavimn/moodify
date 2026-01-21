import { gptPython } from "./apiGpt.js";
import { criarPlaylistYT } from "./youtubePlaylist.js";
const tema = "internacional";
const humor = "romance";    
const quantidade = 10;
const idioma = "ingles";
const artist = "justinbibier";
const genero = "intenacional";


const prompt = `
Você é um especialista em música e curadoria de playlists.

Crie uma playlist com:
- Tema: ${tema}
- Humor: ${humor}
- Quantidade de músicas: ${quantidade}
- Idioma preferido: ${idioma}
- artistas preferidos(opcional): ${artist}
- genero musical(opcional): ${genero}

Responda APENAS em JSON no formato:
[
  {
    "artist": "",
    "track": "",
    "reason": ""
  }
]
`;
const musicas = await gptPython(prompt);

await criarPlaylistYT(
  "🚗 Viagem pelo Litoral",
  "Playlist criada automaticamente pelo GPT",
  musicas
);
