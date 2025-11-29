import { generic, brands } from "./icons.js";

const classicIcons = document.getElementById("classic");
const duotoneIcons = document.getElementById("duotone");
const sharpDuotoneIcons = document.getElementById("sharp_duotone");
const sharpIcons = document.getElementById("sharp");
const brandIcons = document.getElementById("brands");
const chiselIcons = document.getElementById("chisel");
const etchIcons = document.getElementById("etch");
const jellyIcons = document.getElementById("jelly");
const jellyDuoIcons = document.getElementById("jelly-duo");
const jellyFillIcons = document.getElementById("jelly-fill");
const notdogIcons = document.getElementById("notdog");
const notdogDuoIcons = document.getElementById("notdog-duo");
const slabIcons = document.getElementById("slab");
const slabPressIcons = document.getElementById("slab-press");
const thumbprintIcons = document.getElementById("thumbprint");
const utilityIcons = document.getElementById("utility");
const utilityDuoIcons = document.getElementById("utility-duo");
const utilityFillIcons = document.getElementById("utility-fill");
const whiteboardIcons = document.getElementById("whiteboard");

for (let name in generic) {
    const newRow = classicIcons.insertRow(classicIcons.rows.length);

    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = generic[name];
    newRow.insertCell(2).innerHTML = `<i class="fa-solid fa-${name}"></i>`;
    newRow.insertCell(3).innerHTML = `<i class="fa-regular fa-${name}"></i>`;
    newRow.insertCell(4).innerHTML = `<i class="fa-light fa-${name}"></i>`;
    newRow.insertCell(5).innerHTML = `<i class="fa-thin fa-${name}"></i>`;
}

for (let name in generic) {
    const newRow = duotoneIcons.insertRow(duotoneIcons.rows.length);

    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = generic[name];
    newRow.insertCell(2).innerHTML = `<i class="fa-duotone fa-solid fa-${name}"></i>`;
    newRow.insertCell(3).innerHTML = `<i class="fa-duotone fa-regular fa-${name}"></i>`;
    newRow.insertCell(4).innerHTML = `<i class="fa-duotone fa-light fa-${name}"></i>`;
    newRow.insertCell(5).innerHTML = `<i class="fa-duotone fa-thin fa-${name}"></i>`;
}

for (let name in generic) {
    const newRow = sharpDuotoneIcons.insertRow(sharpDuotoneIcons.rows.length);

    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = generic[name];
    newRow.insertCell(2).innerHTML = `<i class="fa-sharp-duotone fa-solid fa-${name}"></i>`;
    newRow.insertCell(3).innerHTML = `<i class="fa-sharp-duotone fa-regular fa-${name}"></i>`;
    newRow.insertCell(4).innerHTML = `<i class="fa-sharp-duotone fa-light fa-${name}"></i>`;
    newRow.insertCell(5).innerHTML = `<i class="fa-sharp-duotone fa-thin fa-${name}"></i>`;
}

for (let name in generic) {
    const newRow = sharpIcons.insertRow(sharpIcons.rows.length);

    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = generic[name];
    newRow.insertCell(2).innerHTML = `<i class="fa-sharp fa-solid fa-${name}"></i>`;
    newRow.insertCell(3).innerHTML = `<i class="fa-sharp fa-regular fa-${name}"></i>`;
    newRow.insertCell(4).innerHTML = `<i class="fa-sharp fa-light fa-${name}"></i>`;
    newRow.insertCell(5).innerHTML = `<i class="fa-sharp fa-thin fa-${name}"></i>`;
}

for (let name in brands) {
    const newRow = brandIcons.insertRow(brandIcons.rows.length);

    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = brands[name];
    newRow.insertCell(2).innerHTML = `<i class="fa-brands fa-${name}"></i>`;
}

for (let name in generic) {
    const newRow = chiselIcons.insertRow(chiselIcons.rows.length);

    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = generic[name];
    newRow.insertCell(2).innerHTML = `<i class="fa-chisel fa-regular fa-${name}"></i>`;
}

for (let name in generic) {
    const newRow = etchIcons.insertRow(etchIcons.rows.length);

    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = generic[name];
    newRow.insertCell(2).innerHTML = `<i class="fa-etch fa-solid fa-${name}"></i>`;
}

for (let name in generic) {
    const newRow = jellyIcons.insertRow(jellyIcons.rows.length);

    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = generic[name];
    newRow.insertCell(2).innerHTML = `<i class="fa-jelly fa-regular fa-${name}"></i>`;
}

for (let name in generic) {
    const newRow = jellyDuoIcons.insertRow(jellyDuoIcons.rows.length);

    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = generic[name];
    newRow.insertCell(2).innerHTML = `<i class="fa-jelly-duo fa-regular fa-${name}"></i>`;
}

for (let name in generic) {
    const newRow = jellyFillIcons.insertRow(jellyFillIcons.rows.length);

    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = generic[name];
    newRow.insertCell(2).innerHTML = `<i class="fa-jelly-fill fa-regular fa-${name}"></i>`;
}

for (let name in generic) {
    const newRow = notdogIcons.insertRow(notdogIcons.rows.length);

    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = generic[name];
    newRow.insertCell(2).innerHTML = `<i class="fa-notdog fa-solid fa-${name}"></i>`;
}

for (let name in generic) {
    const newRow = notdogDuoIcons.insertRow(notdogDuoIcons.rows.length);

    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = generic[name];
    newRow.insertCell(2).innerHTML = `<i class="fa-notdog-duo fa-solid fa-${name}"></i>`;
}

for (let name in generic) {
    const newRow = slabIcons.insertRow(slabIcons.rows.length);

    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = generic[name];
    newRow.insertCell(2).innerHTML = `<i class="fa-slab fa-regular fa-${name}"></i>`;
}

for (let name in generic) {
    const newRow = slabPressIcons.insertRow(slabPressIcons.rows.length);

    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = generic[name];
    newRow.insertCell(2).innerHTML = `<i class="fa-slab-press fa-regular fa-${name}"></i>`;
}

for (let name in generic) {
    const newRow = thumbprintIcons.insertRow(thumbprintIcons.rows.length);

    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = generic[name];
    newRow.insertCell(2).innerHTML = `<i class="fa-thumbprint fa-light fa-${name}"></i>`;
}

for (let name in generic) {
    const newRow = utilityIcons.insertRow(utilityIcons.rows.length);

    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = generic[name];
    newRow.insertCell(2).innerHTML = `<i class="fa-utility fa-semibold fa-${name}"></i>`;
}

for (let name in generic) {
    const newRow = utilityDuoIcons.insertRow(utilityDuoIcons.rows.length);

    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = generic[name];
    newRow.insertCell(2).innerHTML = `<i class="fa-utility-duo fa-semibold fa-${name}"></i>`;
}

for (let name in generic) {
    const newRow = utilityFillIcons.insertRow(utilityFillIcons.rows.length);

    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = generic[name];
    newRow.insertCell(2).innerHTML = `<i class="fa-utility-fill fa-semibold fa-${name}"></i>`;
}

for (let name in generic) {
    const newRow = whiteboardIcons.insertRow(whiteboardIcons.rows.length);

    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = generic[name];
    newRow.insertCell(2).innerHTML = `<i class="fa-whiteboard fa-semibold fa-${name}"></i>`;
}
