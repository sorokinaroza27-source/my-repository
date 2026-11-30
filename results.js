document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const routeId = params.get("route") || "route1";

  const subtitleEl = document.getElementById("resultsSubtitle");
  const successBox = document.getElementById("resultsSuccess");
  const lockedBox = document.getElementById("resultsLocked");
  const lockedText = document.getElementById("lockedText");
  const scoreValueEl = document.getElementById("scoreValue");

  const pointIds = JSON.parse(localStorage.getItem(`route_points_${routeId}`) || "[]");
  const answers = JSON.parse(localStorage.getItem("quiz_answers") || "{}");

  const total = pointIds.length || 17;
  const answeredCount = pointIds.filter((id) => answers[id] !== undefined).length;
  const correctCount = pointIds.filter((id) => answers[id] === true).length;

  // Проверяем, что пройдены все 17 вопросов маршрута
  if (pointIds.length > 0 && answeredCount >= total) {
    subtitleEl.textContent = "Вы прошли маршрут. Ура! Хорошая работа, Вы молодец. Теперь Вы знаете больше о р.п. Виля. Спасибо за прохождение!";
    scoreValueEl.textContent = `${correctCount} из ${total}`;
    successBox.hidden = false;
    lockedBox.hidden = true;
  } else {
    subtitleEl.textContent = "Маршрут пока не завершён";
    lockedText.textContent = `Сейчас пройдено ${answeredCount} из ${total} вопросов. Ответь на все точки маршрута, чтобы открыть сертификат.`;
    successBox.hidden = true;
    lockedBox.hidden = false;
  }
});