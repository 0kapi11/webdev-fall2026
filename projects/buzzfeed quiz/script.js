let mcmastercarr=0;
let engineer=0;
let videogamer=0;
let drummer=0;
let musicartist=0;
let jobdescription="";
let jobimage="";
let job="";
const drumsMusic = new Audio("drums.mp3");
const gamingMusic=new Audio("gaming.mp3");
const robotMusic= new Audio("robot.mp3");
const gearMusic= new Audio("gear.mp3");
const djMusic= new Audio("dj.mp3");
// sets the variable and audio
function getResults() {
	let robotics = document.getElementById('robotics');
	if(robotics.checked) { // if filled in
		console.log("The user chose robotics");
		mcmastercarr=mcmastercarr+3;
		engineer=engineer+3;
	}

	let dnd = document.getElementById('dnd');
	if(dnd.checked) {
		console.log("The user chose D&D");
		videogamer=videogamer+3;
	}

	let musicaltheater = document.getElementById('musicaltheater');
	if(musicaltheater.checked) {
		console.log("The user chose musical theater");
		musicartist=musicartist+3;
	}

	let drumline = document.getElementById('drumline');
	if(drumline.checked) {
		console.log("the user chose drumline");
		drummer=drummer+3;
	}

	let mancave = document.getElementById('mancave');
	if(mancave.checked) { // if filled in
		console.log("The user chose mancave");
		drummer=drummer+2;
	}

	let studio = document.getElementById('studio');
	if(studio.checked) {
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
		drummer=drummer+3;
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
	console.log(engineer);
	console.log(videogamer);
	console.log(musicartist);
	console.log(mcmastercarr);
	console.log(drummer);
// selects different occupation based on input
	if (engineer>videogamer && engineer>drummer && engineer>musicartist && engineer>mcmastercarr) {
		jobdescription="you are an engineer your job is to apply sientific and mathematical principles to design, develop, and maintan structures. ";
		jobimage="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.t2aH3Cb86FLcsJe4REonWwHaEx%3Fpid%3DApi&f=1&ipt=afdfcd6fe9c1fbd8c603a029caf9ebd1e48c9c3d6522e72af3aba09cd42dac41&ipo=images";
		job="engineer";
		document.getElementById("job").textContent=job;
		document.getElementById("jobimage").src=jobimage;
		document.getElementById("jobdescription").textContent=jobdescription;
		document.body.style.backgroundColor = "darkorange";
		document.body.style.color = "darkblue";
		robotMusic.play();
	}
	else if (mcmastercarr>engineer && mcmastercarr>videogamer && mcmastercarr>drummer && mcmastercarr>musicartist) {
		jobdescription="you are a mcmastercarr worker, your a problem solver who helps customers build everything. ";
		jobimage="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0740%2F3349%2F6238%2Ffiles%2FChatGPT_Image_16_mar_2026_15_19_10.png%3Fv%3D1773695999&f=1&nofb=1&ipt=ff3bd01783c8a82fb7b479420c7570dbe3b7ee2cbcb3878172833173f7297c95&ipo=images";
		job="mcmastercarr worker";
		document.getElementById("job").textContent=job;
		document.getElementById("jobimage").src=jobimage;
		document.getElementById("jobdescription").textContent=jobdescription;
		document.body.style.color = "white";
		document.body.style.backgroundColor = "darkblue";
		gearMusic.play();
	}

	else if (videogamer>engineer && videogamer>mcmastercarr && videogamer>drummer && videogamer>musicartist) {
		jobdescription="you are a professional videogamer, your job is to test video games. ";
		jobimage="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.66LmOh9iZBaocFq1ItQ1WgHaE7%3Fr%3D0%26pid%3DApi&f=1&ipt=551dcf755beb74588bc22edd921bbdd27b82003aed064482329244cf251eb373&ipo=images";
		job="videogamer";
		document.getElementById("job").textContent=job;
		document.getElementById("jobimage").src=jobimage;
		document.getElementById("jobdescription").textContent=jobdescription;
		document.body.style.color = "green";
		document.body.style.backgroundColor = "lightblue";
		gamingMusic.play();
	}

	else if (drummer>engineer && drummer>mcmastercarr && drummer>videogamer && drummer>musicartist) {
		jobdescription="you are a professional drummer, your job is to preform at gigs and make music. ";
		jobimage="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.-J9CMDffY8byDh1LC_w8SAHaE8%3Fr%3D0%26pid%3DApi&f=1&ipt=d5452182e2f80739036637af1378ba8f824ae9558268e47fc7643ed3675ef2d3&ipo=images";
		job="drummer";
		document.getElementById("job").textContent=job;
		document.getElementById("jobimage").src=jobimage;
		document.getElementById("jobdescription").textContent=jobdescription;
		document.body.style.color = "black";
		document.body.style.backgroundColor = "pink";
		drumsMusic.play();
	}

	else if (musicartist>engineer && musicartist>mcmastercarr && musicartist>videogamer && musicartist>drummer) {
		jobdescription="you are a music artist, your job is to write music. ";
		jobimage="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.pointblankmusicschool.com%2Fblog%2Fwp-content%2Fuploads%2F2025%2F04%2Ftouring-artists-2025.jpg&f=1&nofb=1&ipt=95be95507e9e0ad3fd031baff2e5a1db69ff97612a6c6d435805a57c72b7aafe&ipo=images";
		job="music artist";
		document.getElementById("job").textContent=job;
		document.getElementById("jobimage").src=jobimage;
		document.getElementById("jobdescription").textContent=jobdescription;
		document.body.style.color = "black";
		document.body.style.backgroundColor = "lightgreen";
		djMusic.play();
	}
	else{
		jobdescription="there was a tie, you zooligist";
	}
}