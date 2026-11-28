const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const videos = document.querySelectorAll("video[data-loop]");
const icons = {
  pause: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M7 5h3.5v14H7zm6.5 0H17v14h-3.5z"/></svg>',
  play: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l10.5-6.5z"/></svg>'
};

function sync(video) {
  const on = video.dataset.wanted === "1";
  const button = video.nextElementSibling;
  button.innerHTML = on ? icons.pause : icons.play;
  button.setAttribute("aria-label", on ? "Pause video" : "Play video");
  if (on && video.dataset.visible === "1") {
    video.preload = "auto";
    video.play().catch(() => {});
  } else {
    video.pause();
  }
}

const seen = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    target.dataset.visible = isIntersecting ? "1" : "";
    sync(target);
  }
}, { threshold: 0.35 });

for (const video of videos) {
  const box = document.createElement("div");
  box.className = "player";
  video.before(box);
  const button = document.createElement("button");
  button.type = "button";
  button.className = "play-toggle";
  box.append(video, button);
  video.dataset.wanted = reduce.matches ? "" : "1";
  const toggle = () => {
    video.dataset.wanted = video.dataset.wanted === "1" ? "" : "1";
    sync(video);
  };
  button.addEventListener("click", toggle);
  video.addEventListener("click", toggle);
  sync(video);
  seen.observe(video);
}
