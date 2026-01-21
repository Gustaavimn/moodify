import { google } from "googleapis";
import auth from "./auth.js"; // OAuth já conectado

const youtube = google.youtube("v3");

export async function criarPlaylistYT(titulo, descricao, musicas) {

  if (!Array.isArray(musicas)) {
    throw new Error("❌ 'musicas' precisa ser um array");
  }

  // 1️⃣ Criar playlist
  const playlistResponse = await youtube.playlists.insert({
    auth,
    part: "snippet,status",
    requestBody: {
      snippet: {
        title: titulo,
        description: descricao
      },
      status: {
        privacyStatus: "public"
      }
    }
  });

  const playlistId = playlistResponse.data.id;

  console.log("✅ Playlist criada:", playlistId);

  // 2️⃣ Adicionar músicas
  for (const musica of musicas) {
    try {
      const busca = await youtube.search.list({
        auth,
        part: "snippet",
        q: `${musica.artist} ${musica.track}`,
        type: "video",
        maxResults: 1
      });

      const videoId = busca.data.items[0]?.id?.videoId;
      if (!videoId) continue;

      await youtube.playlistItems.insert({
        auth,
        part: "snippet",
        requestBody: {
          snippet: {
            playlistId,
            resourceId: {
              kind: "youtube#video",
              videoId
            }
          }
        }
      });

      console.log(`🎵 Adicionado: ${musica.artist} - ${musica.track}`);

      // evita erro 409 (YouTube é chato)
      await new Promise(r => setTimeout(r, 1000));

    } catch (err) {
      console.error("⚠️ Erro ao adicionar música:", musica.track);
    }
  }

  return {
    playlistId,
    playlistUrl: `https://www.youtube.com/playlist?list=${playlistId}`
  };
}
