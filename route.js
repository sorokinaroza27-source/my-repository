document.addEventListener("DOMContentLoaded", () => {
  const points = document.querySelectorAll(".map-point");
  const modal = document.getElementById("placeModal");
  const closeBtn = document.getElementById("closeModal");
  const titleEl = document.getElementById("modalTitle");
  const textEl = document.getElementById("modalText");
  const moreLink = document.getElementById("modalMoreLink");

  if (!modal || !points.length) return;

  function openModal(point) {
    points.forEach((p) => p.classList.remove("is-active"));
    point.classList.add("is-active");

    const id = point.dataset.id || "";
    const title = point.dataset.title || "Объект";
    const text = point.dataset.short || "Нажмите «Узнать больше», чтобы открыть подробную информацию.";

    if (titleEl) titleEl.textContent = title;
    if (textEl) textEl.textContent = text;
    if (moreLink) moreLink.href = `place.html?id=${encodeURIComponent(id)}`;

    modal.removeAttribute("hidden");
    modal.hidden = false;
    modal.style.display = "flex";
    modal.classList.add("is-open");
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.style.display = "none";
    modal.hidden = true;
    modal.setAttribute("hidden", "");
    points.forEach((p) => p.classList.remove("is-active"));
  }

  points.forEach((point) => {
    point.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openModal(point);
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
function updateRouteProgress() {
  const box = document.getElementById("routeProgressBox");
  const textEl = document.getElementById("routeProgressText");
  const btn = document.getElementById("goToResultsBtn");
  if (!box || !textEl || !btn) return;

  const routeId = box.dataset.route || "route1";
  const pointIds = Array.from(document.querySelectorAll(".map-point"))
    .map((p) => p.dataset.id)
    .filter(Boolean);

  localStorage.setItem(`route_points_${routeId}`, JSON.stringify(pointIds));

  let answers = {};
  try {
    answers = JSON.parse(localStorage.getItem("quiz_answers") || "{}");
  } catch (e) {
    answers = {};
  }

  const answeredCount = pointIds.filter(
    (id) => answers[id] !== undefined && answers[id] !== null
  ).length;
  const total = pointIds.length || 17;

  textEl.textContent = `Пройдено вопросов: ${answeredCount} из ${total}`;

  if (answeredCount >= total && total > 0) {
    btn.disabled = false;
    btn.onclick = () => {
      window.location.href = `results.html?route=${encodeURIComponent(routeId)}`;
    };
  } else {
    btn.disabled = true;
    btn.onclick = null;
  }
}

updateRouteProgress();
window.addEventListener("pageshow", updateRouteProgress);
});

