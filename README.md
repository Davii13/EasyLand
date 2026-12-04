# Landing page de imóvel (chácara, sítio, terreno, casa)

SvelteKit 3 + Svelte 5 · página estática · mapa 3D com relevo real (MapLibre).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera a pasta /build (estática)
```

## Trocar o tema

Em [src/lib/config/site.ts](src/lib/config/site.ts) (vale para a primeira tela e para todos os imóveis):

```ts
export const tema = 'rural' as Tema; // ou 'urbano'
```

| | Rural | Urbano |
|---|---|---|
| Cores | verde floresta, creme, sálvia | preto quente, creme, areia |
| Títulos | Jost leve (sans geométrica) | EB Garamond com itálico |
| Topo | foto de ponta a ponta, texto embaixo | dividido: texto à esquerda, foto à direita |
| Formas | fotos em arco, cards em arco alternado | tudo reto, filete dourado |
| Mapa 3D | relevo + satélite | relevo + satélite + prédios do entorno |

## Como a página funciona

- **/** (primeira tela): mapa 3D da região onde o corretor atua, com um ponto de preço por imóvel. Clicar no ponto (ou no cartão) voa até o terreno; o cartão leva à página do imóvel. Abaixo, a lista de imóveis e o contato.
- **/imovel/&lt;slug&gt;**: a landing completa de cada imóvel (fotos, mapa 3D do lote, ficha, localização, contato).

## Cadastrar um corretor e seus imóveis

1. Copie um arquivo de `src/lib/config/imoveis/` (ex.: `chacara-recanto.ts`) para cada imóvel e edite os dados. O `slug` vira o endereço da página.
2. Coloque as fotos em `static/fotos/<cliente>/` e aponte os caminhos em `fotos`. A foto `hero` também aparece no cartão do mapa.
3. Desenhe o contorno do lote em [geojson.io](https://geojson.io) e cole as coordenadas `[lng, lat]` em `mapa.contorno`. O ponto no mapa da região é o centro desse contorno.
4. Em `src/lib/config/corretores/rural.ts` (ou `urbano.ts`) edite o corretor (marca, CRECI, WhatsApp, textos da primeira tela) e a lista `imoveis`. Marca e contato valem para todos os imóveis.

Área e perímetro são calculados a partir do contorno. Para mostrar a área da escritura, preencha `areaOficial` (m²).
Use `*asteriscos*` nos títulos para destacar palavras em itálico.

## Mapa 3D

Funciona sem chave: relevo da AWS Terrain Tiles, satélite da Esri e prédios do OpenFreeMap (tema urbano).
Para imagens mais nítidas, crie uma chave gratuita no [MapTiler](https://www.maptiler.com/) e coloque em `mapa.maptilerKey`.
O MapLibre só é baixado quando o visitante chega perto da seção do mapa.

## Estrutura

```
src/routes/
  +page.svelte              ← primeira tela: mapa da região + lista
  imovel/[slug]/            ← landing de cada imóvel
src/lib/
  config/site.ts            ← tema (rural ou urbano)
  config/corretores/*.ts    ← corretor + lista de imóveis de cada tema
  config/imoveis/*.ts       ← dados de cada imóvel
  tipos.ts                  ← formato dos dados (DadosSite)
  temas.ts                  ← cores do mapa por tema
  styles/                   ← tokens CSS: base, rural, urbano
  components/
    MapaRegiao              ← mapa 3D da região com os imóveis
    ListaImoveis            ← cartões de todos os imóveis
    HeroRural / HeroUrbano  ← topo da página de cada imóvel
    Apresentacao            ← texto, números, preço e fotos
    Diferenciais            ← cards em arco com ícones (Phosphor)
    Mapa3D                  ← terreno em 3D
    Galeria                 ← faixa horizontal com ampliação
    Ficha + PlantaLote      ← planta gerada do contorno + ficha técnica
    Localizacao, Contato, Rodape, Nav, WhatsAppFlutuante
```

## Observações técnicas

- SvelteKit 3 usa `#lib/...` (subpath imports do `package.json`) no lugar do antigo `$lib`.
- O MapLibre 6 precisa que a URL do worker seja informada (`setWorkerUrl`), senão o mapa não carrega no build.
- Fontes auto-hospedadas via Fontsource: o navegador só baixa as do tema ativo.
- As fotos em `static/fotos/` são de demonstração (Unsplash). Substitua pelas fotos reais de cada imóvel.

## Deploy

A pasta `build/` pode ir para qualquer hospedagem estática: Vercel, Netlify, Cloudflare Pages ou GitHub Pages.
