const form = document.querySelector("form");

const firstName = document.querySelector("#firstName");
const lastName = document.querySelector("#lastName");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const number = document.querySelector("#Phone");
const button = document.querySelector("#button1");


button.addEventListener("click", (e) => {
    e.preventDefault();
    registration();
})

async function registration() {
    const data = {
    firstName: firstName.value,
    lastName: lastName.value,
    email: email.value,
    password: password.value,
    phoneNumber: number.value,
    role: "user",
    }
  
    let resp = await fetch("https://rentcar.stepprojects.ge/api/Users/register", {
      method: "POST",
      headers: {"Content-Type" : "application/json"},
      body: JSON.stringify(data),
    })

    if(!resp.ok){
      let sms = await resp.text();
      alert(sms);
      return;
    }

    let message = await resp.json();
    console.log(message);
    form.reset();
}

