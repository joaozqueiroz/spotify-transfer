let tracks = [];
let youtubeLinks = {};

document.getElementById('extractBtn').addEventListener('click', async () => {
  const btn = document.getElementById('extractBtn');
  const status = document.getElementById('status');
  
  btn.disabled = true;
  btn.textContent = 'Extraindo...';
  status.textContent = 'Lendo informações da playlist...';
  
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (!tab.url.includes('open.spotify.com')) {
      status.textContent = 'Por favor, abra uma playlist no Spotify primeiro!';
      btn.disabled = false;
      btn.textContent = 'Extrair Playlist Atual';
      return;
    }
    
    chrome.tabs.sendMessage(tab.id, { action: 'extractPlaylist' }, (response) => {
      if (chrome.runtime.lastError) {
        status.textContent = 'Erro: Recarregue a página do Spotify e tente novamente.';
        btn.disabled = false;
        btn.textContent = 'Extrair Playlist Atual';
        return;
      }
      
      if (response && response.tracks) {
        tracks = response.tracks;
        youtubeLinks = {}; 
        displayTracks(tracks);
        status.textContent = `${tracks.length} músicas extraídas com sucesso!`;
        document.getElementById('exportBtn').disabled = false;
        document.getElementById('searchYoutubeBtn').disabled = false;
      } else {
        status.textContent = 'Nenhuma música encontrada. Certifique-se de estar em uma playlist.';
      }
      
      btn.disabled = false;
      btn.textContent = 'Extrair Playlist Atual';
    });
  } catch (error) {
    status.textContent = 'Erro ao extrair playlist: ' + error.message;
    btn.disabled = false;
    btn.textContent = 'Extrair Playlist Atual';
  }
});

document.getElementById('searchYoutubeBtn').addEventListener('click', async () => {
  if (tracks.length === 0) return;
  
  const btn = document.getElementById('searchYoutubeBtn');
  const status = document.getElementById('status');
  const progressContainer = document.getElementById('progressContainer');
  const progressBar = document.getElementById('progressBar');
  
  btn.disabled = true;
  btn.textContent = 'Buscando...';
  progressContainer.style.display = 'block';
  
  youtubeLinks = {};
  let completed = 0;
  
  status.textContent = `Buscando links no YouTube... (0/${tracks.length})`;
  
  for (const track of tracks) {
    try {
      const query = `${track.name} ${track.artist}`;
      const link = await searchYouTube(query);
      youtubeLinks[`${track.name}-${track.artist}`] = link;
      
      completed++;
      const percent = Math.round((completed / tracks.length) * 100);
      progressBar.style.width = percent + '%';
      progressBar.textContent = percent + '%';
      status.textContent = `Buscando links no YouTube... (${completed}/${tracks.length})`;
      
      await sleep(500);
    } catch (error) {
      console.error('Erro ao buscar:', track.name, error);
    }
  }
  
  progressContainer.style.display = 'none';
  status.textContent = `${Object.keys(youtubeLinks).length} links encontrados!`;
  document.getElementById('exportLinksBtn').disabled = false;
  btn.disabled = false;
  btn.textContent = '🔍 Buscar Links do YouTube';
});

document.getElementById('exportBtn').addEventListener('click', () => {
  if (tracks.length === 0) return;
  
  let text = 'PLAYLIST EXPORTADA DO SPOTIFY\n';
  text += '='.repeat(50) + '\n\n';
  
  tracks.forEach((track, i) => {
    text += `${i + 1}. ${track.name} - ${track.artist}\n`;
    if (track.album) text += `   Álbum: ${track.album}\n`;
    text += '\n';
  });
  
  downloadFile(text, 'spotify_playlist.txt');
  document.getElementById('status').textContent = 'Arquivo exportado com sucesso!';
});

document.getElementById('exportLinksBtn').addEventListener('click', () => {
  if (tracks.length === 0) return;
  
  let text = 'PLAYLIST EXPORTADA DO SPOTIFY - COM LINKS DO YOUTUBE\n';
  text += '='.repeat(70) + '\n\n';
  
  tracks.forEach((track, i) => {
    const key = `${track.name}-${track.artist}`;
    const link = youtubeLinks[key] || 'Link não encontrado';
    
    text += `${i + 1}. ${track.name} - ${track.artist}\n`;
    if (track.album) text += `   Álbum: ${track.album}\n`;
    text += `   YouTube: ${link}\n\n`;
  });
  
  text += '\n' + '='.repeat(70) + '\n';
  text += 'TODOS OS LINKS:\n\n';
  
  tracks.forEach((track, i) => {
    const key = `${track.name}-${track.artist}`;
    const link = youtubeLinks[key];
    if (link && link !== 'Link não encontrado') {
      text += `${link}\n`;
    }
  });
  
  downloadFile(text, 'spotify_playlist_com_links.txt');
  document.getElementById('status').textContent = 'Arquivo com links exportado!';
});

function displayTracks(tracks) {
  const list = document.getElementById('trackList');
  list.innerHTML = '<strong>Músicas encontradas:</strong><br><br>';
  
  tracks.slice(0, 10).forEach(track => {
    const div = document.createElement('div');
    div.className = 'track';
    div.textContent = `${track.name} - ${track.artist}`;
    list.appendChild(div);
  });
  
  if (tracks.length > 10) {
    const more = document.createElement('div');
    more.style.marginTop = '10px';
    more.style.textAlign = 'center';
    more.style.opacity = '0.7';
    more.textContent = `... e mais ${tracks.length - 10} músicas`;
    list.appendChild(more);
  }
}

async function searchYouTube(query) {
  try {
    const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
    const response = await fetch(searchUrl);
    const html = await response.text();
    
    const videoIdMatch = html.match(/"videoId":"([^"]+)"/);
    
    if (videoIdMatch && videoIdMatch[1]) {
      return `https://www.youtube.com/watch?v=${videoIdMatch[1]}`;
    }
    
    return searchUrl; 
  } catch (error) {
    console.error('Erro ao buscar no YouTube:', error);
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  }
}

function downloadFile(content, filename) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
