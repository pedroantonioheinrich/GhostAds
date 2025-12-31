let currentDisplayCount = 0;

function animateCount(target) {
  const counterElement = document.getElementById("counter");
  if (!counterElement) return;

  // Se o número for menor que o atual (ex: reset), atualiza direto
  if (target < currentDisplayCount) {
    currentDisplayCount = target;
    counterElement.innerText = target;
    return;
  }

  const duration = 400; // milissegundos da animação
  const start = currentDisplayCount;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Efeito de desaceleração (ease-out)
    const easeOutQuad = 1 - (1 - progress) * (1 - progress);
    const current = Math.floor(start + (target - start) * easeOutQuad);

    counterElement.innerText = current;
    currentDisplayCount = current;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      counterElement.innerText = target;
      currentDisplayCount = target;
    }
  }

  requestAnimationFrame(update);
}

function updatePopup() {
  chrome.storage.local.get(["blockedCount"], (result) => {
    const targetCount = result.blockedCount || 0;
    animateCount(targetCount);
  });
}

// Inicializa o popup
updatePopup();

// Escuta mudanças em tempo real enquanto o popup estiver aberto
chrome.storage.onChanged.addListener((changes) => {
  if (changes.blockedCount) {
    animateCount(changes.blockedCount.newValue || 0);
  }
});
