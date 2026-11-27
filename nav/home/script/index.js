import { RoundCarousel } from "round-carousel-component";
import captions from "../captions.json";

const node = document.getElementById("carousel");

if (node) {
  let capcount = captions.captions.length;
  if (capcount < 3) capcount = 4;

  const items = Array(capcount)
    .fill("")
    .map((_, index) => ({
      alt: "",
      image: `/cdn/media/flyers/${index}.jpg`,
      content: decodeURI(captions.captions[index])
    }));

  const slides = new RoundCarousel(node, {
    items,
    itemWidth: 720,
    showControls: true,
    nextButtonContent: "",
    prevButtonContent: ""
  });

  let intervalId = null;
  function advance() { slides.next(); }
  function startAuto() {
    if (intervalId !== null) return;
    intervalId = setInterval(advance, 8000);
  }

  startAuto();

  window.addEventListener("pagehide", () => {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }, { once: true });

  const cta = document.querySelector("button.button");
  if (cta) {
    cta.addEventListener("click", function () {
      window.location.href = "/booking";
    });
  }
}
