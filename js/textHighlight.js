function toggleColors(element, color1, color2, text1, text2) {
    const bg = element.style.backgroundColor;
    element.style.backgroundColor = (bg === color1) ? color2 : color1;
    element.style.color = (bg === color1) ? text2 : text1;
}

const changeColorFirstEl = document.getElementById("first-element");
const paragraph = document.querySelector("p");

changeColorFirstEl.addEventListener("click", () =>
    toggleColors(changeColorFirstEl, "pink", "white", "purple", "black")
);

paragraph.addEventListener("click", () =>
    toggleColors(paragraph, "yellow", "white", "red", "black")
);

