let output=document.createElement("p1");
let count=0;
let output2=document.createElement("p2")

document.getElementById("add").addEventListener("click",function(event){
    let input=document.getElementById("item").value.toLowerCase();
    if (input===" "){
        alert("Please enter an item ");
        return;
    }
        
    
    let listItem=document.getElementById("list");
    let item=document.createElement("li");
    item.textContent=input;
    listItem.appendChild(item);
    document.getElementById("item").value=" ";

    updateColor();

    
});

document.getElementById("remove").addEventListener("click", function(){
    let input = document.getElementById("item").value.toLowerCase();
   if (input==="") {
    alert("Please enter an item to be removed from the list");
    return;
    
   }

    let items = document.querySelectorAll("#list li");

    for (let i = 0; i < items.length; i++) {

        if (items[i].textContent.toLowerCase() === input) {

            //let removeName = listItem[i].textContent;

            items[i].remove();
            break; 
        }
    }
    output2.innerHTML=`${input} <br>`;
    output2.style.color= "red";
    output2.style.fontWeight= "bold";
    document.getElementById("output").appendChild(output2);

    count++;

    output.textContent=`(${count}) item removed`;
    output.style.color= "green";
    output.style.fontWeight= "bold";
    document.getElementById("output").appendChild(output);
});

function updateColor(){
    let items=document.querySelectorAll("#list li");
    for (let i = 0; i < items.length; i++) {
        if (i % 2===0) {
            items[i].style.backgroundColor= "white";
        }else{
            items[i].style.backgroundColor= "yellow";
        }
        
    }
};

