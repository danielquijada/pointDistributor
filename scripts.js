const itemsStorage = {};
let totalPoints;

initButtons();

function start() {
  totalPoints = element("input-points").value;
  const items = element("input-items").value.split("\n");

  initDistributor(items);

  changeScene("distributor");
}

function end() {
  if (validatePoints()) {
    changeScene("result");
  }

  initResult();
}

function validatePoints() {
  const errors = [];
  if (getTotalDistributedPoints() < totalPoints) {
    errors.push("No se han utilizado todos los puntos.");
  }

  if (Object.entries(itemsStorage).find((e) => e[1].count === 0)) {
    errors.push("Algunas entradas no tienen puntos asignados.");
  }

  return errors.length === 0 || confirmErrors(errors);
}

function confirmErrors(errors) {
  let confirmMessage = "Se han encontrado los siguientes errores:";
  for (let error of errors) {
    confirmMessage += "\n   • " + error;
  }
  confirmMessage += "\nSeguir?";
  return confirm(confirmMessage);
}

function initDistributor(items) {
  element("total-points").innerText = totalPoints;

  items.forEach((item) => {
    if (item != null && item !== "" && itemsStorage[item] == null) {
      itemsStorage[item] = {
        count: 0,
        element: null,
      };

      createListElement(item, "distributor", true);
    }
  });
}

function initResult() {
  for (let item of Object.keys(itemsStorage)) {
    createListElement(item, "result", false);
  }
}

function createListElement(item, scene, withButtons) {
  const tr = document.createElement("tr");

  // Name
  const titleSpan = document.createElement("span");
  titleSpan.innerText = item;
  addTdTo(titleSpan, tr);

  if (withButtons) {
    // - Button
    addTdTo(createButton("-", item), tr);
  }

  // Count
  const countSpan = document.createElement("span");
  countSpan.className = "count";
  const itemObject = itemsStorage[item];
  countSpan.innerText = itemObject.count;
  itemObject.element = countSpan;
  addTdTo(countSpan, tr);

  if (withButtons) {
    // + Button
    addTdTo(createButton("+", item), tr);
  }

  element(scene + "-list-table").appendChild(tr);
}

function addTdTo(content, tr) {
  const td = document.createElement("td");
  td.appendChild(content);
  tr.appendChild(td);
}

function createButton(type, item) {
  if (type !== "+" && type !== "-") return;

  const button = document.createElement("button");
  button.innerText = type;
  button.addEventListener("click", () => updateCount(type, item));
  return button;
}

function updateCount(type, item) {
  const increase = type === "+" ? 1 : -1;
  const itemObject = itemsStorage[item];

  if (getTotalDistributedPoints() + increase <= totalPoints && itemObject.count + increase >= 0) {
    itemObject.count += increase;
    itemObject.element.innerText = itemObject.count;
    element("spent-points").innerText = getTotalDistributedPoints();
  }
}

function getTotalDistributedPoints() {
  let total = 0;

  for (let item of Object.keys(itemsStorage)) {
    total += itemsStorage[item].count;
  }

  return total;
}

function changeScene(activeScene) {
  const scenes = ["input", "distributor", "result"];

  for (let scene of scenes) {
    element(scene + "-scene").hidden = scene !== activeScene;
  }
}

function element(id) {
  return document.getElementById(id);
}

function initButtons() {
  element("start-button").addEventListener("click", () => start());
  element("end-button").addEventListener("click", () => end());
}
