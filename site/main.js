import { Gradient } from "/gradient.js";

const gradient = new Gradient();
gradient.initGradient("#gradient-canvas");
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () =>
  gradient.initGradient("#gradient-canvas"),
);
