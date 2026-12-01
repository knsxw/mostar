export function initSightsSlider({ root, reduceMotion }) {
  const sightsTrack = document.querySelector(".sights-track");
  const sightPrev = document.querySelector(".sight-prev");
  const sightNext = document.querySelector(".sight-next");
  const originalSightCards = [...document.querySelectorAll(".sight-card")];
  const originalSightCount = originalSightCards.length;
  let sightCards = [], activeSight = originalSightCount;
  const set = (name, value) => root.style.setProperty(name, String(value));

  function setupSightSlider() {
    sightsTrack.replaceChildren();
    for (let setIndex = 0; setIndex < 3; setIndex++) {
      originalSightCards.forEach((card, cardIndex) => {
        const clone = card.cloneNode(true);
        clone.dataset.sightIndex = setIndex * originalSightCount + cardIndex;
        sightsTrack.append(clone);
      });
    }
    sightCards = [...sightsTrack.querySelectorAll(".sight-card")];
    activeSight = originalSightCount;
    sightCards.forEach(card => {
      card.addEventListener("click", () => selectSightCard(card));
      card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectSightCard(card);
        }
      });
    });
    sightsTrack.addEventListener("transitionend", event => {
      if (event.target === sightsTrack && event.propertyName === "transform") normalizeSightSlider();
    });
    updateSightSlider();
  }

  function updateSightSlider() {
    const cardWidth = sightCards[0].offsetWidth;
    const gap = parseFloat(getComputedStyle(sightsTrack).columnGap || "0");
    set("--sights-shift", `${-(cardWidth + gap) * activeSight}px`);
    sightCards.forEach((card, index) => card.classList.toggle("is-active", index === activeSight));
  }

  function moveSightSlider(dir) {
    // Normalize before another click can run past the three rendered sets.
    if (activeSight + dir < 0 || activeSight + dir >= sightCards.length) {
      activeSight = originalSightCount + ((activeSight % originalSightCount) + originalSightCount) % originalSightCount;
    }
    activeSight += dir;
    updateSightSlider();
    if (reduceMotion.matches) normalizeSightSlider();
  }

  function selectSightCard(card) {
    const index = Number(card.dataset.sightIndex);
    if (!Number.isFinite(index)) return;
    activeSight = index;
    updateSightSlider();
    if (reduceMotion.matches) normalizeSightSlider();
  }

  function jumpSightSlider(index) {
    sightsTrack.classList.add("is-jumping");
    activeSight = index;
    updateSightSlider();
    requestAnimationFrame(() => requestAnimationFrame(() => sightsTrack.classList.remove("is-jumping")));
  }

  function normalizeSightSlider() {
    if (activeSight >= originalSightCount * 2) jumpSightSlider(activeSight - originalSightCount);
    else if (activeSight < originalSightCount) jumpSightSlider(activeSight + originalSightCount);
  }

  sightPrev.addEventListener("click", () => moveSightSlider(-1));
  sightNext.addEventListener("click", () => moveSightSlider(1));
  window.addEventListener("resize", updateSightSlider);
  reduceMotion.addEventListener("change", normalizeSightSlider);
  setupSightSlider();
}
