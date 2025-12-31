const hideAds = () => {
  // Mantive todos os seus seletores originais e novos para YouTube e LinkedIn [cite: 2025-12-31]
  const adSelectors = [
    // --- SELETORES YOUTUBE ---
    ".video-ads",
    ".ytp-ad-module",
    ".ytp-ad-player-overlay",
    "ytd-ad-slot-renderer",
    "#player-ads",
    ".ad-container",
    ".ad-unit",
    "[id^='google_ads_iframe']",
    ".ytp-ad-player-overlay-flyout-cta",
    "ytd-promoted-sparkles-web-renderer",
    "#masthead-ad",
    "ytd-display-ad-renderers",

    // --- SELETORES LINKEDIN ---
    ".ad-banner-container",
    ".update-components-article--ad",
    ".pv-entity__ad-unit",
    "aside.ad-hostname",
  ];

  adSelectors.forEach((selector) => {
    const ads = document.querySelectorAll(selector);
    ads.forEach((ad) => {
      if (ad) ad.remove(); // Mantida a remoção agressiva [cite: 2025-12-25]
    });
  });

  // --- LÓGICA ESPECÍFICA PARA FEED DO LINKEDIN ---
  const linkedinPosts = document.querySelectorAll(".feed-shared-update-v2");
  linkedinPosts.forEach((post) => {
    if (
      post.innerText.includes("Patrocinado") ||
      post.innerText.includes("Promoted")
    ) {
      post.remove();
    }
  });

  // --- MELHORIA NA LÓGICA DE VÍDEO DO YOUTUBE ---
  const video = document.querySelector("video");
  // Identifica se um anúncio está sendo exibido ou interrompendo o conteúdo [cite: 2025-12-25]
  const adShowing = document.querySelector(".ad-showing, .ad-interrupting");

  if (adShowing && video) {
    // Tenta saltar para o final do anúncio imediatamente [cite: 2025-12-25]
    if (isFinite(video.duration)) {
      video.currentTime = video.duration;
    }

    // Mantém a aceleração de 16x e o mudo como segurança [cite: 2025-12-25, 2025-12-31]
    video.playbackRate = 16;
    video.muted = true;

    // Tenta clicar em qualquer variante do botão de pular [cite: 2025-12-31]
    const skipButton = document.querySelector(
      ".ytp-ad-skip-button, .ytp-skip-ad-button, .ytp-ad-skip-button-modern"
    );
    if (skipButton) {
      skipButton.click();
      console.log("GhostAds: Anúncio pulado via clique!");
    }
  }
};

// Reduzi o intervalo para 200ms para ser mais responsivo que o player [cite: 2025-12-25]
setInterval(hideAds, 200);
