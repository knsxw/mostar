export function initNavigation({ section, reduceMotion }) {
  // Hash navigation maps to the storyboard's scroll distances instead of moving
  // the absolutely positioned panels inside the sticky stage.
  const chapters = { cinema: 0, bridge: 1050, bazaar: 2300, routes: 3700 };
  function navigateToChapter(hash) {
    const distance = chapters[hash.replace(/^#/, "")];
    if (distance === undefined) return;
    const top = window.scrollY + section.getBoundingClientRect().top + distance;
    window.scrollTo({ top, behavior: reduceMotion.matches ? "instant" : "smooth" });
  }
  document.querySelectorAll('.site-header a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      history.pushState(null, "", link.hash);
      navigateToChapter(link.hash);
    });
  });
  window.addEventListener("popstate", () => navigateToChapter(location.hash || "#cinema"));

  document.querySelector(".note-button").addEventListener("click", () => {
    history.pushState(null, "", "#routes");
    navigateToChapter("#routes");
  });
  document.querySelector(".language-switcher").addEventListener("click", () => {
    window.alert("This story is currently available in English (EN).");
  });

  if (location.hash) navigateToChapter(location.hash);
}
