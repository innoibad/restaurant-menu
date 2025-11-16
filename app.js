
let table = document.getElementById("table") ;

document.body.style.padding="30px"
table.style.verticalAlign = "middle";
table.style.border= "2px solid black"
table.style.textAlign = "center";
table.style.background = 'white' 
table.style.width = '100%' 
table.style.borderCollapse = 'collapse' 
// Title Section
let title = document.createElement("h1");
title.innerHTML = '<span style="font-size:50px;">👉</span> Select Your Items';
title.style.color = "#0d3b66";
title.style.fontSize = "45px";
title.style.marginBottom = "30px";
title.style.textAlign = "center";
document.body.prepend(title);


let tableRow = document.createElement("tr");
table.appendChild(tableRow);

let List = ['ADD', 'ITEM', 'COLD DRINK', 'FRIES' , 'GULAB JAMUN'];

List.forEach( function(elem){
    var  tableHead = document.createElement("th");
    tableRow.appendChild(tableHead);
     tableHead.style.padding = "12px";
    tableHead.innerHTML = elem;
}); 


let menu = [' Burger','Pizza', 'Broast', 'Zinger'];

for (i = 0; i < menu.length; i++){
let tableRow2 = document.createElement("tr");
table.appendChild(tableRow2);

let item = [
    "<input type='checkbox'>" , menu[i] , "<input type='checkbox'>","<input type='checkbox'>","<input type='checkbox'>"
]


item.forEach( function(elem){
    var  tableD = document.createElement("td");
    tableRow2.appendChild(tableD);
    tableD.innerHTML = elem;
    tableD.style.border= "2px solid black"
     tableD.style.padding = "12px";
});
}


let btn = document.createElement("button");
btn.textContent = "Selected Items";
btn.style.marginTop = "25px";
btn.style.marginLeft = "405px";
btn.style.padding = "10px 25px";
btn.style.fontSize = "18px";
btn.style.background = "linear-gradient(90deg, #001f3f, #0074D9)";
btn.style.color = "white";
btn.style.border = "none";
btn.style.borderRadius = "8px";
btn.style.cursor = "pointer";
btn.style.boxShadow = "0 3px 6px rgba(0,0,0,0.3)";
btn.onmouseenter = () => (btn.style.transform = "scale(1.05)");
btn.onmouseleave = () => (btn.style.transform = "scale(1)");
document.body.appendChild(btn);

// Output box 
let outputBox = document.createElement("div");
outputBox.style.marginTop = "30px";
outputBox.style.padding = "20px 40px";
outputBox.style.fontSize = "22px";
outputBox.style.background = "rgba(0,0,0,0.6)";
outputBox.style.color = "white";
outputBox.style.borderRadius = "15px";
outputBox.style.boxShadow = "0 4px 10px rgba(0,0,0,0.3)";
document.body.appendChild(outputBox);


// Functionality
btn.addEventListener("click", () => {
  let rows = Array.from(table.querySelectorAll("tr")).slice(1); // skip header
  let result = "";

  rows.forEach(row => {
    let tds = row.querySelectorAll("td");
    let add = tds[0].querySelector("input").checked;
    if (add) {
      let itemName = tds[1].textContent;
      let drink = tds[2].querySelector("input").checked;
      let fries = tds[3].querySelector("input").checked;
      let gulab = tds[4].querySelector("input").checked;
      
      let extras = [];
      if (drink) extras.push("Cold Drink");
      if (fries) extras.push("Fries");
      if (gulab) extras.push("Gulab Jamun");
      
      result += `<b>${itemName}</b> with ${extras.join(" , ")}<br>`;
    }
  });

  outputBox.innerHTML = result || "No items selected!";
});
