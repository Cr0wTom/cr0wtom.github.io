async function startConferenceSlideshow() {
  const photos = Array.from(document.querySelectorAll("[data-labs-slide]"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (photos.length < 2 || reducedMotion.matches) return;

  const decoded = await Promise.allSettled(photos.map(photo => photo.decode()));
  const rotation = photos.filter((photo, index) => decoded[index].status === "fulfilled");

  if (!rotation.length || reducedMotion.matches) return;

  for (let index = rotation.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [rotation[index], rotation[swapIndex]] = [rotation[swapIndex], rotation[index]];
  }

  let activePhoto = photos[0];
  let index = rotation.indexOf(activePhoto);

  function showPhoto(photo) {
    activePhoto.setAttribute("aria-hidden", "true");
    photo.removeAttribute("aria-hidden");
    activePhoto = photo;
  }

  if (index === -1) {
    index = 0;
    showPhoto(rotation[index]);
  }

  if (rotation.length > 1) {
    window.setInterval(() => {
      if (reducedMotion.matches) return;

      index = (index + 1) % rotation.length;
      showPhoto(rotation[index]);
    }, 5000);
  }
}

startConferenceSlideshow();
