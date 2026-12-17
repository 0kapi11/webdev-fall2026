function generatedCard(){

    const background = document.getElementById("background").value;
    const font = document.getElementById("font").value;
    const cardColor = document.getElementById("cardColor").value;
    const cardClass = document.getElementById("cardClass").value;
    const subclass = document.getElementById("subclass").value;
    const cardText = document.getElementById("cardText").value;
    console.log(background);
    console.log(font);
    console.log(cardColor);
    console.log(cardClass);

    if (subclass!="") {
        console.log(subclass);
    } 
    if (cardText!="") {
        console.log(cardText);
    }
}
async function loadJSON() {
  try {
    const response = await fetch('StandardCards.json');
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
   
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Failed to load JSON:', error);
  }
}

loadJSON();