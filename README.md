# Site da DOCK (dockbar.com.br)

Site institucional estático em Astro, com português em `/` e inglês em `/en/`.

- Textos: `src/i18n/dict.ts` (todo texto visível sai daqui, nas duas línguas).
- Cardápio sem preço: `src/data/menu.ts` (composições copiadas da carta oficial).
- Agenda: carregada no navegador de `https://app.dockbar.com.br/site/agenda`
  (eventos visíveis e ativos na Pensa no Evento). Muda sozinha, sem novo deploy.
- Fotos: `src/assets/photos` (otimizadas no build). Logos oficiais: `public/brand`.

## Rodar

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
```

## Publicação

Push na `main` publica no GitHub Pages pelo workflow `.github/workflows/deploy.yml`.
Domínio: `public/CNAME`. DNS no GoDaddy: registros A da raiz para os IPs do
GitHub Pages e CNAME `www` para `<conta>.github.io`.
