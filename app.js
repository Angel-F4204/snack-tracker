let snacks = [];
const list = document.querySelector("#list");
const search = document.querySelector("#search");
const form = document.querySelector("#form");
const error = document.querySelector("#error");

fetch ("./data.json")
    .then(function(response){
        return response.json();
    })
    .then(function(data){
        snacks = data.snacks;
        console.log(snacks);
        renderSnacks(snacks);
    });

function renderSnacks(snacksToDisplay)
{
    list.innerHTML = "";
    snacksToDisplay.forEach(function(snack){
        const li = document.createElement("li");
        li.textContent = `${snack.name} --- ${snack.category} --- ${snack.calories} cal`;
        li.addEventListener("click", function(){
            li.classList.toggle("eaten");
        });
        list.appendChild(li);
    });
}
search.addEventListener("input", function(){
const searchText =search.value.toLowerCase(); 
const filteredSnacks= snacks.filter(function(snack){
    return snack.name.toLowerCase().includes(searchText);
});
renderSnacks(filteredSnacks);

});

form.addEventListener("submit", function(event){
event.preventDefault();
const nameInput = form.elements["name"].value.trim();
const categoryInput = form.elements["category"].value.trim();
const caloriesInput = form.elements["calories"].value.trim();
if(nameInput== "" || categoryInput== "" || caloriesInput<= 0){
    error.textContent = "Please fill in all fields and enter positive calories.";
    return;
}

const newSnack = {
    id:Date.now(),
    name: nameInput,
    category: categoryInput,
    calories:caloriesInput
};

snacks.push(newSnack);
form.reset();
error.textContent = "";
renderSnacks(snacks);
});