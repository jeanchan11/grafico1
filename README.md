# Funnel Graph JS - Looker Studio Community Visualization

## Como usar
1. Hospede esta pasta (com `manifest.json`, `index.html`, `index.js`, `style.css`) em um host público:
   - GitHub Pages, Vercel, Firebase Hosting, GCS etc.
2. Copie a URL PÚBLICA do `manifest.json` (ex.: `https://seuusuario.github.io/looker-funnel-viz/manifest.json`).
3. No Looker Studio: Recursos -> Gerenciar visualizações -> Desenvolvedores -> Caminho do manifesto -> cole a URL.
4. Adicione a visualização ao relatório.
5. Configure os **Dados**:
   - **Dimensão**: Etapa (texto) – ex.: "View", "Add to Cart", "Checkout", "Purchase"
   - **Métrica**: Valor – ex.: contagem/usuários
6. Ajuste a paleta de cores pelo tema do relatório ou edite `style.css`.

## Observações
- Esta visualização usa `funnel-graph-js` via CDN (jsdelivr).
- O gráfico recalcula percentuais com base na 1ª etapa.
