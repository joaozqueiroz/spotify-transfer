# Spotify to YouTube Playlist Transfer

![Version](https://img.shields.io/badge/version-1.0-green)
![License](https://img.shields.io/badge/license-MIT-blue)
![Chrome](https://img.shields.io/badge/Chrome-Extension-red)

> Extensão para Google Chrome que extrai playlists do Spotify e busca links correspondentes no YouTube automaticamente.

## Preview

A extensão permite extrair suas playlists do Spotify e encontrar as músicas correspondentes no YouTube de forma rápida e fácil.

## Funcionalidades

- **Extração de Playlists**: Extrai todas as músicas de uma playlist do Spotify (apenas da playlist, sem recomendações)
- **Busca Automática no YouTube**: Encontra os vídeos correspondentes no YouTube automaticamente
- **Exportação Simples**: Exporta lista de músicas em formato TXT
- **Exportação com Links**: Exporta lista completa com links do YouTube para cada música
- **Barra de Progresso**: Visualize o progresso da busca em tempo real

## Instalação

### 1. Download dos Arquivos

Clone este repositório ou baixe os seguintes arquivos:
```
spotify-youtube-extension/
├── manifest.json
├── popup.html
├── popup.js
├── content.js
└── icon16.png
```

### 2. Criar Ícone (Opcional)

Crie ou baixe um ícone de 16x16 pixels e salve como `icon16.png` na pasta da extensão.

### 3. Instalar no Chrome

1. Abra o Chrome e acesse: `chrome://extensions/`
2. Ative o **"Modo do desenvolvedor"** (canto superior direito)
3. Clique em **"Carregar sem compactação"**
4. Selecione a pasta contendo os arquivos da extensão
5. A extensão aparecerá na barra de ferramentas do Chrome

## Como Usar

### Passo 1: Abrir Playlist no Spotify
1. Acesse https://open.spotify.com
2. Navegue até qualquer playlist pública ou sua própria playlist

### Passo 2: Extrair Músicas
1. Clique no ícone da extensão na barra de ferramentas
2. Clique no botão **"Extrair Playlist Atual"**
3. Aguarde a extração (geralmente instantânea)
4. Você verá a lista de músicas extraídas

### Passo 3: Buscar Links do YouTube
1. Clique em **"Buscar Links do YouTube"**
2. Aguarde enquanto a extensão busca cada música
3. Uma barra de progresso mostrará o andamento
4. O processo leva aproximadamente 0.5s por música

### Passo 4: Exportar
Escolha uma das opções:
- **"Exportar Lista Simples"**: Arquivo TXT com nome e artista de cada música
- **"Exportar com Links do YouTube"**: Arquivo TXT completo com links do YouTube

## Formato dos Arquivos Exportados

### Lista Simples (`spotify_playlist.txt`)
```
PLAYLIST EXPORTADA DO SPOTIFY
==================================================

1. Salvatore - Lana Del Rey
   Álbum: Honeymoon

2. Brooklyn Baby - Lana Del Rey
   Álbum: Ultraviolence

...
```

### Lista com Links (`spotify_playlist_com_links.txt`)
```
PLAYLIST EXPORTADA DO SPOTIFY - COM LINKS DO YOUTUBE
======================================================================

1. Salvatore - Lana Del Rey
   Álbum: Honeymoon
   YouTube: https://www.youtube.com/watch?v=xxxxx

2. Brooklyn Baby - Lana Del Rey
   Álbum: Ultraviolence
   YouTube: https://www.youtube.com/watch?v=yyyyy

...

======================================================================
TODOS OS LINKS:

https://www.youtube.com/watch?v=xxxxx
https://www.youtube.com/watch?v=yyyyy
...
```

## 🛠️ Estrutura do Projeto

### `manifest.json`
Arquivo de configuração da extensão Chrome com permissões e metadados.

### `popup.html`
Interface visual da extensão com design inspirado no Spotify.

### `popup.js`
Lógica principal:
- Gerenciamento de eventos dos botões
- Busca no YouTube via web scraping
- Exportação de arquivos
- Barra de progresso

### `content.js`
Script injetado no Spotify para extrair informações das músicas:
- Busca elementos da playlist
- Filtra recomendações (não inclui)
- Extrai nome, artista e álbum

## Detalhes Técnicos

### Permissões Utilizadas
- `activeTab`: Para acessar a aba ativa do Spotify
- `storage`: Para armazenar configurações (futuro)
- `host_permissions`: Acesso ao domínio do Spotify

### Como Funciona a Busca no YouTube
A extensão faz uma busca no YouTube usando:
```javascript
https://www.youtube.com/results?search_query=nome_musica+artista
```
E extrai o primeiro `videoId` dos resultados usando regex:
```javascript
/"videoId":"([^"]+)"/
```

### Limitações
- A busca pode não encontrar 100% das músicas exatas
- Algumas músicas podem retornar covers ou versões ao vivo
- Rate limiting: delay de 500ms entre buscas para não sobrecarregar
- Não funciona em playlists privadas de outros usuários

## Funcionalidades Futuras

- [ ] Integração com YouTube Data API (criação automática de playlists)
- [ ] Autenticação OAuth com YouTube
- [ ] Criar playlists diretamente no YouTube
- [ ] Filtros de busca (oficial, ao vivo, covers)
- [ ] Suporte para álbuns e podcasts
- [ ] Histórico de playlists exportadas

## Estatísticas de Desempenho

- **Extração de Playlist**: ~100ms (instantâneo)
- **Busca por Música**: ~500-800ms por música
- **Playlist de 50 músicas**: ~25-40 segundos
- **Playlist de 100 músicas**: ~50-80 segundos

### Privacidade
- Não coleta dados pessoais
- Não envia informações para servidores externos
- Todo processamento é local (no seu navegador)
- Não armazena histórico de buscas

## Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## Autor

Desenvolvido para facilitar a transferência de playlists entre plataformas.

** Se esta extensão foi útil para você, considere dar uma estrela no projeto!**
