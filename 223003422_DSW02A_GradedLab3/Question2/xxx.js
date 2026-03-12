document.getElementById("add").onclick=function(){
let input =document.getElementById("item");
let text =input.value;
let words =text.split(" ");
let list =document.getElementById("list");
    for (let i = 0; i < words.length; i++) {
        let li = document.createElement("li");
        li.textContent = words[i];
        list.appendChild(li);
    }
updatingColors();
input.value = "";
};

document.getElementById("remove").onclick=function(){
let input = document.getElementById("item").value.toLowerCase();
let list = document.getElementById("list");
let items = list.getElementsByTagName("li");
let removedCounter = 0;
   for (let i = 0; i < items.length; i++){
        if (items[i].textContent.toLowerCase() === input){
            let removedText = items[i].textContent;
            list.removeChild(items[i]);
            removedCounter++;
            document.getElementById("removed").innerHTML =
                "<b style='color:red'>" + removedText + "</b>";
            document.getElementById("removedCount").innerHTML =
                "<span style='color:green'>(" + removedCounter + ") items removed</span>";
            break;
        }
    }
updatingColors();
document.getElementById("item").value = "";
};

function updatingColors(){
let list = document.getElementById("list");
let items = list.getElementsByTagName("li");
    for (let i = 0; i < items.length; i++){
        if (i % 2 === 0) {
            items[i].style.backgroundColor = "white";
        } else {
            items[i].style.backgroundColor = "yellow";
        }
    }
}