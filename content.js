chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'extractPlaylist') {
    try {
      const tracks = extractTracksFromPage();
      const playlistName = extractPlaylistName();
      sendResponse({ 
        tracks: tracks,
        playlistName: playlistName
      });
    } catch (error) {
      console.error('Erro ao extrair:', error);
      sendResponse({ tracks: [], playlistName: '' });
    }
  }
  return true;
});

function extractPlaylistName() {
  const titleSelectors = [
    'h1[data-encore-id="type"]',
    'h1.Type__TypeElement-sc-goli3j-0',
    'h1',
    '[data-testid="playlist-page"] h1'
  ];
  
  for (const selector of titleSelectors) {
    const element = document.querySelector(selector);
    if (element && element.textContent.trim()) {
      return element.textContent.trim();
    }
  }
  
  return 'Playlist do Spotify';
}

function extractTracksFromPage() {
  const tracks = [];
  
  const playlistSection = document.querySelector('[data-testid="playlist-tracklist"]');
  
  if (!playlistSection) {
    console.log('Seção da playlist não encontrada');
    return tracks;
  }
  
  const trackElements = playlistSection.querySelectorAll('[data-testid="tracklist-row"]');
  
  if (trackElements.length > 0) {
    trackElements.forEach(el => {
      try {
        const nameEl = el.querySelector('[data-testid="internal-track-link"]');
        const artistEl = el.querySelector('a[href*="/artist/"]');
        const albumEl = el.querySelector('a[href*="/album/"]');
        
        if (nameEl && artistEl) {
          tracks.push({
            name: nameEl.textContent.trim(),
            artist: artistEl.textContent.trim(),
            album: albumEl ? albumEl.textContent.trim() : ''
          });
        }
      } catch (e) {
        console.log('Erro ao processar elemento:', e);
      }
    });
  }
  
  if (tracks.length === 0) {
    const mainContent = playlistSection.closest('[data-testid="playlist-page"]') || playlistSection;
    const altTracks = mainContent.querySelectorAll('div[role="row"]');
    
    altTracks.forEach(row => {
      try {
        const isRecommendation = row.closest('[data-testid="recommendations-section"]');
        if (isRecommendation) return; 
        
        const links = row.querySelectorAll('a');
        if (links.length >= 2) {
          const name = links[0].textContent.trim();
          const artist = links[1].textContent.trim();
          
          if (name && artist && name !== artist) {
            tracks.push({
              name: name,
              artist: artist,
              album: links[2] ? links[2].textContent.trim() : ''
            });
          }
        }
      } catch (e) {
        console.log('Erro método alternativo:', e);
      }
    });
  }
  
  return tracks;
}