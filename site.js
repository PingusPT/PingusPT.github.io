// Trailer loads on click. Clips play only while visible.
(() => {
  "use strict";
  for (const link of document.querySelectorAll("[data-youtube]")) {
    link.addEventListener("click", (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
      ev.preventDefault();
      const box = document.createElement("div");
      box.className = "trailer";
      const frame = document.createElement("iframe");
      frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.youtube}?autoplay=1`;
      frame.title = link.dataset.title;
      frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      box.append(frame);
      link.replaceWith(box);
      frame.focus();
    });
  }

  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const seen = new IntersectionObserver((entries) => {
    for (const { target: video, isIntersecting } of entries) {
      if (isIntersecting && video.dataset.stopped !== "yes") video.play().catch(() => {});
      else video.pause();
    }
  }, { threshold: 0.25 });

  for (const video of document.querySelectorAll(".clipbox video")) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tool";
    const label = () => {
      button.textContent = video.paused ? "Play" : "Pause";
      const name = video.closest("article").querySelector("h2, h3").textContent;
      button.setAttribute("aria-label", `${button.textContent} ${name} clip`);
    };
    video.dataset.stopped = calm ? "yes" : "no";
    button.addEventListener("click", () => {
      video.dataset.stopped = video.paused ? "no" : "yes";
      if (video.paused) video.play().catch(() => {});
      else video.pause();
    });
    video.addEventListener("play", label);
    video.addEventListener("pause", label);
    label();
    video.parentElement.append(button);
    seen.observe(video);
  }
})();
