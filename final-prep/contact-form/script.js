const publicKey = "40RualmjRbnJ59k-3";
const serviceID= "service_quhl6jq";
const templateID= "template_141amk1"; 

const name = document.getElementById("user_name");
const email = document.getElementById("user_email");
const message = document.getElementById("message");
const submit = document.getElementById("submit-btn");

emailjs.init(publicKey);

function sendEmail() {
    if(email.value == "" || name.value == "" || message.value == "")
    {
        alert("please fill in all fields!");
        return;
    }
    submit.innerText = "Just a moment...";

    const inputs= {
        to_name: "Oliver",
        from_name: name.value,
        email: email.value,
        message: message.value
    };

    emailjs.send(serviceID, templateID, inputs)
    .then(() => {
        // what to do when the email sends successfully
        submit.innerText= "success";
        name.value="";
        email.value=""
        message.value="";
    })
    .catch((error) => {
        console.log(error);
        submit.innerText= "something went wrong";
    });
}