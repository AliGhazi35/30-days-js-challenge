     let input_1 = document.querySelector("#input_1");
        let input_2 = document.querySelector("#input_2");
        let btn_1 = document.querySelector("#btn-1");
        let btn_2 = document.querySelector("#btn-2");
        btn_1.addEventListener("click", function () {
            if (isNaN(parseInt(input_1.value)) || isNaN(parseInt(input_2.value))) {
                alert("Please enter valid numbers in both fields.");
                input_1.value = "";
                input_2.value = "";
            } else {
                let inp1 = input_1.value;
                let inp2 = input_2.value;

                let inp3 = input_1.value;
                input_1.value = input_2.value;
                input_2.value = inp3;

                
            }
        })

        btn_2.addEventListener("click", function () {
            input_1.value = "";
            input_2.value = "";
        })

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




























































