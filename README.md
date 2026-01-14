# Rivalia Map Viewer

Map viewer for Rivalia server using Leaflet.js.

## Setup

### Opção 1: Repositório Privado Separado (RECOMENDADO - Gratuito)

Crie um **segundo repositório PRIVADO** no GitHub apenas para os assets:

1. Crie um novo repositório privado: `rivalia-map-assets` (ou nome similar)
2. Faça upload das pastas `map/` e `outfits/` nesse repositório
3. Ative GitHub Pages nesse repositório privado (requer GitHub Pro OU use Netlify/Vercel)
4. Configure as URLs no `map.js`:
   ```javascript
   imagesUrl: 'https://seu-usuario.github.io/rivalia-map-assets/map/',
   outfitsUrl: 'https://seu-usuario.github.io/rivalia-map-assets/outfits/',
   ```

**Alternativa gratuita:** Use Netlify/Vercel com o repositório privado:
- Conecte o repositório privado no Netlify/Vercel
- Eles fazem deploy gratuito mesmo de repositórios privados
- Você terá uma URL como: `https://rivalia-assets.netlify.app/map/`

### Opção 2: Cloudflare R2 (Gratuito até 10GB)

1. Crie conta gratuita no Cloudflare
2. Ative R2 (object storage)
3. Faça upload de `map/` e `outfits/`
4. Configure domínio público
5. Use as URLs no `map.js`

### Opção 3: Google Drive / Dropbox (Links Diretos)

1. Faça upload das pastas no Google Drive ou Dropbox
2. Gere links públicos diretos para os arquivos
3. Configure as URLs no `map.js`

**Nota:** Pode ter limitações de CORS, mas geralmente funciona.

### Opção 4: Manter Tudo Público (Mais Simples)

Se você não se importa em manter os assets públicos:

1. Remova `map/` e `outfits/` do `.gitignore`
2. Faça commit normalmente
3. Tudo funcionará direto do GitHub Pages

## Configuração no map.js

```javascript
var mapConfig = {
    // Para repositório privado no Netlify/Vercel:
    imagesUrl: 'https://rivalia-assets.netlify.app/map/',
    outfitsUrl: 'https://rivalia-assets.netlify.app/outfits/',
    
    // OU para repositório privado no GitHub (requer GitHub Pro):
    imagesUrl: 'https://seu-usuario.github.io/rivalia-map-assets/map/',
    outfitsUrl: 'https://seu-usuario.github.io/rivalia-map-assets/outfits/',
    
    // OU para Cloudflare R2:
    imagesUrl: 'https://seu-bucket.r2.dev/map/',
    outfitsUrl: 'https://seu-bucket.r2.dev/outfits/',
}
```

## Arquivos Públicos (este repositório)

- `index.htm`
- `map.js`
- `creaturesData.js`
- `libs/`
- `RIVALIA WATERMARK.webp`
- `README.md`

## Arquivos Privados (outro repositório/servidor)

- `outfits/` - Outfit sprites
- `map/` - Map tile images
- `monster/`, `npc/` - XML files (opcional)

## GitHub Pages

1. Push este repositório público para GitHub
2. Enable GitHub Pages em Settings > Pages
3. Selecione branch (geralmente `main`)
4. Acesse via: `https://seu-usuario.github.io/Rivalia-Map-Viewer/`

## Recomendação

**Use Netlify com repositório privado separado** - é gratuito, fácil e funciona perfeitamente!

Veja o arquivo `NETLIFY_SETUP.md` para instruções detalhadas passo a passo.

