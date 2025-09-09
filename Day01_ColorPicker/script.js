const colorPicker = document.getElementById('colorPicker');
const body = document.body;

colorPicker.addEventListener("input", (event) => {
    const color = event.target.value;
    body.style.backgroundColor = color;
    localStorage.setItem("ls_color", color);
});

let savedColor = localStorage.getItem("ls_color");
if (savedColor) {
    body.style.backgroundColor = savedColor;
    colorPicker.value = savedColor;
}



































































