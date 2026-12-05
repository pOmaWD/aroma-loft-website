var form = document.getElementById("builderForm");
var liquid = document.getElementById("cupLiquid");
var foam = document.getElementById("cupFoam");
var syrupShape = document.getElementById("cupSyrup");
var resultName = document.getElementById("resultName");
var resultPrice = document.getElementById("resultPrice");
var sugar = document.getElementById("sugar");
var sugarOutput = document.getElementById("sugarOutput");
var extraShot = document.getElementById("extraShot");
var saveButton = document.getElementById("saveRecipe");
var savedList = document.getElementById("savedList");
var savedEmpty = document.getElementById("savedEmpty");
var clearButton = document.getElementById("clearSaved");

var sizeNames = { S: "Малый", M: "Средний", L: "Большой" };
var sizeLevel = { S: 125, M: 105, L: 85 };
var baseColors = { "Эспрессо": "#2e1a0e", "Американо": "#4a2c1a", "Латте": "#b98b5e", "Капучино": "#a87750" };
var milkColors = { "Обычное": "#b98b5e", "Овсяное": "#c49a63", "Миндальное": "#b8916c" };
var syrupColors = { "Ваниль": "#f3e2b3", "Карамель": "#c8761f", "Фундук": "#8a5a3a" };

function getChoice(name) {
    var input = form.querySelector('input[name="' + name + '"]:checked');
    return { value: input.value, price: Number(input.dataset.price) };
}

function readRecipe() {
    return {
        size: getChoice("size").value,
        base: getChoice("base").value,
        milk: getChoice("milk").value,
        syrup: getChoice("syrup").value,
        shot: extraShot.checked,
        sugar: Number(sugar.value)
    };
}

function calcPrice() {
    var total = getChoice("size").price + getChoice("base").price + getChoice("milk").price + getChoice("syrup").price;
    if (extraShot.checked) {
        total += Number(extraShot.dataset.price);
    }
    return total;
}

function describe(recipe) {
    var parts = [recipe.base + ", " + sizeNames[recipe.size].toLowerCase()];
    if (recipe.milk !== "Без молока") {
        parts.push("молоко: " + recipe.milk.toLowerCase());
    }
    if (recipe.syrup !== "Без сиропа") {
        parts.push("сироп: " + recipe.syrup.toLowerCase());
    }
    if (recipe.shot) {
        parts.push("доп. шот");
    }
    if (recipe.sugar > 0) {
        parts.push("сахар: " + recipe.sugar);
    }
    return parts.join(", ");
}

function drawCup(recipe) {
    var top = sizeLevel[recipe.size];
    var color = baseColors[recipe.base];
    var withMilkBase = recipe.base === "Латте" || recipe.base === "Капучино";

    if (withMilkBase) {
        color = recipe.milk === "Без молока" ? "#4a2c1a" : milkColors[recipe.milk];
    } else if (recipe.milk !== "Без молока") {
        color = "#7a4a2b";
    }

    if (recipe.shot) {
        color = "#3a2112";
    }

    liquid.setAttribute("y", top);
    liquid.setAttribute("height", 220 - top);
    liquid.setAttribute("fill", color);

    var foamHeight = 0;
    if (recipe.milk !== "Без молока" && recipe.base === "Латте") {
        foamHeight = 8;
    }
    if (recipe.milk !== "Без молока" && recipe.base === "Капучино") {
        foamHeight = 22;
    }
    foam.setAttribute("y", top);
    foam.setAttribute("height", foamHeight);

    if (recipe.syrup === "Без сиропа") {
        syrupShape.setAttribute("rx", 0);
        syrupShape.setAttribute("ry", 0);
    } else {
        syrupShape.setAttribute("cx", 100);
        syrupShape.setAttribute("cy", top + foamHeight);
        syrupShape.setAttribute("rx", 46);
        syrupShape.setAttribute("ry", 6);
        syrupShape.setAttribute("fill", syrupColors[recipe.syrup]);
    }
}

function update() {
    var recipe = readRecipe();
    sugarOutput.textContent = recipe.sugar;
    resultName.textContent = describe(recipe);
    resultPrice.textContent = formatPrice(calcPrice());
    drawCup(recipe);
}

function loadSaved() {
    return JSON.parse(localStorage.getItem("recipes") || "[]");
}

function renderSaved() {
    var list = loadSaved();
    savedList.innerHTML = "";
    savedEmpty.hidden = list.length > 0;
    clearButton.hidden = list.length === 0;

    list.forEach(function (item, index) {
        var li = document.createElement("li");
        li.className = "saved__item";
        li.innerHTML = '<span class="saved__title">' + describe(item.recipe) + '</span>' +
            '<span class="saved__text">' + formatPrice(item.price) + '</span>' +
            '<span class="saved__buttons">' +
            '<button class="button button--small" type="button" data-action="load" data-index="' + index + '">Загрузить</button>' +
            '<button class="button button--small button--ghost" type="button" data-action="delete" data-index="' + index + '">Удалить</button>' +
            '</span>';
        savedList.appendChild(li);
    });
}

function applyRecipe(recipe) {
    ["size", "base", "milk", "syrup"].forEach(function (name) {
        form.querySelector('input[name="' + name + '"][value="' + recipe[name] + '"]').checked = true;
    });
    extraShot.checked = recipe.shot;
    sugar.value = recipe.sugar;
    update();
}

form.addEventListener("input", update);

form.addEventListener("submit", function (event) {
    event.preventDefault();
    var recipe = readRecipe();
    var html = "<p>" + describe(recipe) + "</p><p>Итого: " + formatPrice(calcPrice()) + "</p><p>Чашка будет готова минут через десять.</p>";
    openModal("Заказ принят", html);
});

saveButton.addEventListener("click", function () {
    var list = loadSaved();
    list.push({ recipe: readRecipe(), price: calcPrice() });
    localStorage.setItem("recipes", JSON.stringify(list));
    renderSaved();
});

savedList.addEventListener("click", function (event) {
    var button = event.target.closest("button");
    if (!button) {
        return;
    }
    var list = loadSaved();
    var index = Number(button.dataset.index);
    if (button.dataset.action === "load") {
        applyRecipe(list[index].recipe);
        window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
        list.splice(index, 1);
        localStorage.setItem("recipes", JSON.stringify(list));
        renderSaved();
    }
});

clearButton.addEventListener("click", function () {
    localStorage.removeItem("recipes");
    renderSaved();
});

update();
renderSaved();
