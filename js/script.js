"use strict";

// Элементы уже найдены. Их НЕ нужно искать повторно.
const rocket = document.querySelector("#rocket");
const rocketIcon = document.querySelector("#rocket-icon");
const moveButton = document.querySelector("#move-button");
const colorButton = document.querySelector("#color-button");
const jumpButton = document.querySelector("#jump-button");
const resetButton = document.querySelector("#reset-button");
const status = document.querySelector("#status");

moveButton.addEventListener("click", () => {
  const moved = rocket.classList.toggle("is-moved");
  status.textContent = moved ? "Ракета перемещена." : "Ракета вернулась.";
});
colorButton.addEventListener("click", () => {
  rocket.classList.toggle("is-colored");
  status.textContent = "Цвет переключён.";
});
jumpButton.addEventListener("click", () => {
  rocketIcon.animate(
    [{ transform: "translateY(0)" }, { transform: "translateY(-45px)" }, { transform: "translateY(0)" }],
    { duration: 600, easing: "ease-in-out" }
  );
  status.textContent = "Ракета подпрыгнула.";
});
resetButton.addEventListener("click", () => {
  rocket.classList.remove("is-moved", "is-colored");
  status.textContent = "Настройки сброшены.";
});
