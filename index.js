/* global dscc, document, FunnelGraph */
// Looker Studio Community Visualization - Funnel Graph JS
// Espera 1 Dimensão (Etapa) e 1 Métrica (Valor).
// Opções simples podem ser passadas via style.css e pela paleta do relatório.

const containerId = "funnel";

function clear(container) {
  while (container.firstChild) container.removeChild(container.firstChild);
}

function drawViz(data) {
  try {
    const el = document.getElementById(containerId);
    if (!el) return;

    // Lê dados transformados em tabela (linhas com dimensions[] e metrics[])
    const rows = data.tables.DEFAULT || [];
    const labels = rows.map(r => String((r.dimensions && r.dimensions[0]) || ""));
    const values = rows.map(r => Number((r.metrics && r.metrics[0]) || 0));

    // Evita renderizações sobrepostas
    clear(el);

    // Dimensões do container vindas do host (mantém responsivo)
    const width = dscc.getWidth ? dscc.getWidth() : el.clientWidth;
    const height = dscc.getHeight ? dscc.getHeight() : el.clientHeight;
    el.style.width = width + "px";
    el.style.height = height + "px";

    // Cria o funil
    const graph = new FunnelGraph({
      container: "#" + containerId,
      gradientDirection: "horizontal",
      data: {
        labels,
        values
      },
      displayPercent: true,
      direction: "horizontal",
      width,
      height
    });

    graph.draw();
  } catch (e) {
    console.error("Erro ao desenhar o funil:", e);
  }
}

// Assina atualizações do Looker Studio
dscc.subscribeToData(drawViz, { transform: dscc.tableTransform });
