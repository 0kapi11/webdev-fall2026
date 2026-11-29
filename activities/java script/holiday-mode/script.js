// STEP 1: Track whether holiday mode is on

// STEP 2: Create the function that runs when the button is clicked

    // STEP 3: get the button and the elements to change

    
    // STEP 4: if holiday mode wasn't on, turn it on


    // STEP 5: if holiday mode was on, turn it off
let holidayMode="off";
const hanukkahMusic= new Audio("hanukkah.mp3");
const lofiMusic= new Audio("lofi.mp3");
function HanukkahMenu(){
    if(holidayMode=="off"){
        holidayMode="on";

        document.getElementById("site-header").style.backgroundColor="darkblue";
        document.getElementById("header-text").textContent="Happy Hanukkah!";
        document.getElementById("welcome-heading").textContent="Chag Oreem Samayach!";
        document.getElementById("button").textContent="menu";
        document.getElementById("site-footer").style.backgroundColor="lightblue";
        document.body.style.backgroundImage="linear-gradient(blue,white,blue)";
        document.getElementById("button").style.backgroundColor="yellow";
        document.getElementById("menu-box").style.backgroundColor="lightblue";
        document.getElementById("menu-box").style.borderColor=" #e1e9f6";
        lofiMusic.pause();
        hanukkahMusic.play();
        
    } else{
        holidayMode="off";
        hanukkahMusic.pause();
        lofiMusic.play();
        document.getElementById("site-header").style.backgroundColor="";
        document.getElementById("header-text").textContent="Sunny Side Bakery";
        document.getElementById("welcome-heading").textContent="Welcome to Sunny Side Bakery!";
        document.getElementById("button").textContent="Hannukkah menu";
        document.body.style.backgroundImage ="linear-gradient(white,white,white)";
        document.getElementById("site-footer").style.backgroundColor="lightgrey";
        document.getElementById("button").style.backgroundColor="white";
        document.getElementById("menu-box").style.backgroundColor="white";
        document.getElementById("menu-box").style.borderColor=" #679ff8";
    }
}
