import "./styles/index.css";
import { initCinema } from "./animation/cinema.js";
import { initSightsSlider } from "./components/sights-slider.js";
import { initNavigation } from "./components/navigation.js";

const context = {
  section: document.querySelector(".cinema-scroll"),
  root: document.documentElement,
  reduceMotion: matchMedia("(prefers-reduced-motion: reduce)"),
};

initSightsSlider(context);
initCinema(context);
initNavigation(context);
