/* 224108619 */

const makeNames = ["VW", "BMW", "Ford", "Audi", "Toyota"];

const diffcars = [{ name: "Figo", type: "Car", make: "Ford", imgs: ["Ford.jpg"] },
                { name: "Amg", type: "Car", make: "Audi", imgs: ["amg.jpg"] },
                 ]


let list = document.getElementById("make-list");

makeNames.forEach(function(name){
    let options = document.createElement("option");
    options.value = name;
    options.innerText = name;
    list.appendChild(options)
})

function carDisplay(){
    document.getElementById("car-name").textContent = diffcars.name;
    document.getElementById("car-type").textContent = diffcars.type;
    const newimg = document.getElementById("car-img");
    newimg.setAttribute("src", diffcars.imgs[0]);
    newimg.classList.remove("hidden");
}

function enabled(){
    let guessbtn = document.getElementById("guess-btn");
    guessbtn.classList.remove("disabled");
}

function disabled(){
    let guessbtn = document.getElementById("guess-btn");
    guessbtn.classList.add("disabled");
}

let totalguess = 0;
let correctguess = 0;

function guess(){

    const selection = document.getElementById("make-list").value;

    if (selection == thecar.make){
        correctguess++;
        correctguessguess = document.getElementById("correct").textContent;
    }
    totalguess++
    totalguess = document.getElementById("total").textContent;

    carDisplay() = thecar;

    enabled();

}
window.onload = function{
    carDisplay() = thecar;
    enabled();
    document.getElementById("guess-btn").addEventListener("click", guess);
}