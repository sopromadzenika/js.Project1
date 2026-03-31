const form = document.querySelector("form");

const firstName = document.querySelector("#firstName");
const lastName = document.querySelector("#lastName");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const number = document.querySelector("#phone");
const button = document.querySelector("#button1");

button.addEventListener("click", (e) => {
    e.preventDefault();
    enter();
});

async function enter(){
    const information = {
        firstName: "string",
        lastName: "string",
        email: "string",
        password: password.value,
        phoneNumber: number.value,
    };

    const reg = await fetch("https://rentcar.stepprojects.ge/api/Users/login", {
        method: "POST",
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify(information),
    });

    if(!reg.ok){
        let sms = await reg.json();
        alert(sms);
        return;
    };

    let data = await reg.json();
    console.log(data);
    form.reset();
}