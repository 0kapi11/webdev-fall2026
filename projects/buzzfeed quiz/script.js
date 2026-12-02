let mcmastercarr=0;
let engineer=0;
let videogamer=0;
let drummer=0;
let musicartist=0;



function getResults() {
	let robotics = document.getElementById('robotics');
	if(robotics.checked) { // if filled in
		console.log("The user chose robotics");
		mcmastercarr=mcmastercarr+3;
		engineer=engineer+3;
	}

	let dungeonsanddragons = document.getElementById('d&D');
	if(dungeonsanddragons.checked) {
		console.log("The user chose D&D");
		videogamer=videogamer+3;
	}

	let musical = document.getElementById('musical');
	if(musical.checked) {
		console.log("The user chose musical theater");
		musicartist=musicartist+3;
	}

	let drumline = document.getElementById('drumline');
	if(drumline.checked) {
		console.log("the user chose drumline");
		drummer=drummer+3;
	}

	let mancave = document.getElementById('mancave');
	if(robotics.checked) { // if filled in
		console.log("The user chose mancave");
		drummer=drummer+2;
	}

	let studio = document.getElementById('studio');
	if(dungeonsanddragons.checked) {
		console.log("The user chose studio");
		musicartist=musicartist+2;
	}

	let garage = document.getElementById('garage');
	if(garage.checked) {
		console.log("The user chose a robotics garage");
		engineer=engineer+2;
		mcmastercarr=mcmastercarr+3;
	}
	
	let pc = document.getElementById("pc");
	if(pc.checked) {
		console.log("the user chose a pc");
		videogamer=videogamer+3;
	}

	let Komododragon = document.getElementById('Komododragon');
	if(Komododragon.checked) { // if filled in
		console.log("The user chose Komododragoon");
		mcmastercarr=mcmastercarr+3;
	}

	let Okapi = document.getElementById('Okapi');
	if(Okapi.checked) {
		console.log("The user chose Okapi");
		videogamer=videogamer+3;
	}

	let Whaleshark = document.getElementById('Whaleshark');
	if(Whaleshark.checked) {
		console.log("The user chose whaleshark");
		engineer=engineer+2;
	}

	let Dolphin = document.getElementById('Dolphin');
	if(Dolphin.checked) { // if filled in
		console.log("The user chose Dolphin");
		drummer=drummer+3;
		musicartist=musicartist+3;
	}

	let seven = document.getElementById('seven');
	if(seven.checked) {
		console.log("The user chose seven");
		engineer=engineer+3;
		mcmastercarr=mcmastercarr+3;
	}

	let eight = document.getElementById('eight');
	if(eight.checked) {
		console.log("The user chose eight");
		drummer=musicartist+3;
	}

	let four = document.getElementById('four');
	if(four.checked) {
		console.log("The user chose eight");
		musicartist=musicartist+3;
	}	

	let one = document.getElementById('one');
	if(one.checked) {
		console.log("The user chose one");
		videogamer=videogamer+3;
	}	

	if (robotics>videogamer>drummer>musicartist>mcmastercarr) {
		getResults()=robotics;
	}
}