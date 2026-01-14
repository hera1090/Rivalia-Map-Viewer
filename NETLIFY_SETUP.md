# Setup Netlify para Assets Privados

## Passo 1: Criar Repositório Privado para Assets

1. No GitHub, crie um novo repositório **PRIVADO** chamado `rivalia-map-assets`
2. Faça upload das pastas:
   - `map/` (todas as imagens do mapa)
   - `outfits/` (todos os sprites)

## Passo 2: Configurar Netlify

1. Acesse [netlify.com](https://netlify.com) e crie uma conta (gratuita)
2. Clique em "Add new site" > "Import an existing project"
3. Conecte com GitHub e selecione o repositório `rivalia-map-assets`
4. Configure:
   - **Build command:** (deixe vazio - não precisa build)
   - **Publish directory:** `/` (raiz)
5. Clique em "Deploy site"
6. Netlify vai gerar uma URL como: `https://rivalia-map-assets-xxxxx.netlify.app`

## Passo 3: Configurar URLs no map.js

Atualize o `map.js` com a URL do Netlify:

```javascript
var mapConfig = {
    imagesUrl: 'https://rivalia-map-assets-xxxxx.netlify.app/map/',
    outfitsUrl: 'https://rivalia-map-assets-xxxxx.netlify.app/outfits/',
    // ... resto da config
}
```

## Passo 4: Configurar CORS (se necessário)

Se tiver problemas de CORS, adicione um arquivo `_headers` na raiz do repositório de assets:

```
/*
  Access-Control-Allow-Origin: *
  Access-Control-Allow-Methods: GET
```

## Estrutura do Repositório de Assets

```
rivalia-map-assets/
├── map/
│   ├── 0/
│   ├── 1/
│   └── ...
└── outfits/
    ├── outfit_1_.png
    ├── outfit_2_.png
    └── ...
```

## Vantagens

✅ Gratuito
✅ Aceita repositórios privados
✅ Deploy automático quando você faz push
✅ HTTPS automático
✅ CDN global (rápido)
✅ Sem limite de bandwidth no plano gratuito

