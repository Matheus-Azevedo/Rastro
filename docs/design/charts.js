/* O desenho estica com a janela. O texto fica no tamanho do resto da tela. */
function fitChartText() {
  document.querySelectorAll("svg.chart").forEach((svg) => {
    const vb = svg.viewBox.baseVal.width;
    const w = svg.getBoundingClientRect().width;
    if (!vb || !w) return;
    svg.style.setProperty("--u", (vb / w).toFixed(4));
  });
}
addEventListener("resize", fitChartText);
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fitChartText);
else fitChartText();
requestAnimationFrame(fitChartText);
