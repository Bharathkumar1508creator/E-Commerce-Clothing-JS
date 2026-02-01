let items = [{
    name : "full-sleve t-shirts",
    price : "$599"
},{
    name : "half-sleve t-shirts",
    price : "$499"
},{
   name : "polos t-shirts",
    price : "$799" 
},
{
    name : "full-sleve shirts",
    price : "$599"
},{
    name : "half-sleve shirts",
    price : "$499"
},{
   name : "polos shirts",
    price : "$799" 
},
{
    name : "cotton phants",
    price : "$599"
},{
    name : "cargo phants",
    price : "$499"
},{
   name : "jean phants",
    price : "$799" 
}]





function FindItems(){
    let result = document.getElementById("result");

    let keyword = document.getElementById("sbar").value.trim().toLowerCase();

 let found = false



    if(keyword === ""){
        alert("Search Your Items ❗");
        return;
    }

for(let i = 0; i < items.length; i++){
    if(items[i].name.toLowerCase().includes(keyword)){
        // result += items[i] + "<br>";
        // found = true;

        result.innerHTML += items[i].name + " - " + items[i].price + "<br>";
        found = true;

    }
}

if(!found){
    result.innerHTML= "No Items Found"
}

}