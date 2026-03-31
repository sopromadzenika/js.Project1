fetch("https://railway.stepprojects.ge/api/stations")
.then((resp) => resp.json())
.then((data) => train(data));

const section = document.querySelector(".station");
const select = document.querySelector("#selector");
const select1 = document.querySelector("#selector1");  
const data = document.querySelector("#data");
let time = new Date().toISOString().split("T")[0];
data.min = time;

let selectedseats1 = {};
let currentPassengerIndex = null;
let currentSeatBtn = null;
window.currentTrainId = null;

function train(station){
    const select = document.querySelector("#selector");
    const select1 = document.querySelector("#selector1");
    station.forEach((ring) => {
        const option = document.createElement("option");
        option.textContent = ring.name;
        option.value = ring.name;
        select.appendChild(option);

       const option1 = document.createElement("option");
       option1.textContent = ring.name;
       option1.value = ring.name;
       select1.appendChild(option1);
    })
}

const rail = document.querySelector(".railway");
const text = document.createElement("input");
text.type = "number";
text.min = 0;

text.placeholder = "მგზავრების რაოდენობა";
rail.appendChild(text);

//button
const button = document.querySelector("#button");

button.addEventListener("click", () => {
    if(select.value === "" || select1.value === "" || data.value === "" || text.value === ""){
        alert("ყველა უნდა იყოს შევსებული");
    }else if(select.value === select1.value){
        alert("სხვადასხვა სადგური უნდა აიჩიო");
    }else if(select.value === "ბათუმი" && select1.value === "ფოთი"){
         alert("ვერცერთი მატარებელი ვერ მოიძებნა");
    }else if(select.value === "ფოთი" && select1.value === " ბათუმი"){
        alert("ვერცერთი მატარებელი ვერ მოიძებნა");
    }else{
        trainvalue();
    }
    
});

function trainvalue(){
    const from = document.querySelector("#selector");
    const to = document.querySelector("#selector1");
    const data = document.querySelector("#data")

    fetch(`https://railway.stepprojects.ge/api/getdeparture?from=${from.value}&to=${to.value}&date=${data.value}`)
    .then((resp) => resp.json())
    .then((data) => {
    console.log(JSON.stringify(data, null, 2));

    const section = document.querySelector(".station")
    section.innerHTML = "";
   
    data.forEach((departure) => {
        departure.trains.forEach((train) => { 
        const div1 = document.createElement("div");
        div1.classList.add("bell");
        const div2 = document.createElement("div");
        div2.classList.add("bell1");
        const div3 = document.createElement("div");
        div3.classList.add("bell2");
        
        const div4 = document.createElement("div");
        div4.classList.add("bell3");
        
        const div5 = document.createElement("div");
        div5.classList.add("bell4");

        const div6 = document.createElement("div");
        div6.classList.add("bell5");

        const h2 = document.createElement("p");
        h2.textContent = departure.source;

        const h22 = document.createElement("p");
        h22.textContent = departure.destination;
        
        const vagonnumber = document.createElement("p");
        vagonnumber.classList.add("jojo")
        vagonnumber.textContent = train.number;

        const departure1 = document.createElement("p");
        departure1.textContent = train.name

        const departure2 = document.createElement("p");
        departure2.textContent = train.departure;

        const departure3 = document.createElement("p");
        departure3.textContent = train.arrive;

        const button12 = document.createElement("button");
        button12.textContent = "დაჯავშნეთ";

        div5.append(departure2, h2);
        div6.append(departure3, h22);
        div3.append(div5, div6);
        div4.append(vagonnumber, departure1)
        div2.append(div4, div3, button12);
        div1.appendChild(div2);
        section.appendChild(div1);

        button12.addEventListener("click", () => {
            section.style.display = "none";
            booking(train.id, train.vagons);
        });

        })   
    })
    })
    .catch((data) => console.error("შეცდომაა", data));
};
function seatplace(id) {
    const serfice = document.createElement("div");
    serfice.classList.add("serfice");

    const secserfice = document.createElement("div");
    secserfice.classList.add("serfice1");

    const secserfice1 = document.createElement("div");
    secserfice1.classList.add("serfice2");

    const div12 = document.createElement("div");
    div12.classList.add("div12");

    const div13 = document.createElement("div");
    div13.classList.add("div13");

    const cancelBtn = document.createElement("button");
    cancelBtn.textContent = "✕";
    cancelBtn.classList.add("cancelBtn");

    cancelBtn.addEventListener("click", () => serfice.remove());

    const title = document.createElement("p");
    title.textContent = "ვაგონის ადგილები";
    
    div13.append(title, div12)
    secserfice.append(cancelBtn, div13);
    serfice.appendChild(secserfice, secserfice1);
    document.body.appendChild(serfice)

    fetch( `https://railway.stepprojects.ge/api/trains/${id}`)
    .then((resp) => resp.json())
    .then((data) => {
    div12.innerHTML = "";
    console.log(data);
    data.vagons.forEach((vagon) => {
        const button4 = document.createElement("button");
        button4.textContent = vagon.name;

        button4.addEventListener("click", () => showseats(vagon.id));
        div12.appendChild(button4)
    })
    });
}
function showseats(vagonid){
    const olddiv14 = document.querySelector(".div14");
    if(olddiv14) olddiv14.remove();
    const div14 = document.createElement("div");
    div14.classList.add("div14");

    const secserfice1 = document.querySelector(".serfice1");
    
    fetch(`https://railway.stepprojects.ge/api/getvagon/${vagonid}`)
    .then((resp) => resp.json())
    .then((data) => {
        console.log(data);
        const seats = data[0].seats;
        seats.forEach((seat) => {
            const button = document.createElement("button");
            button.textContent = seat.number;
            
            if(seat.isOccupied){
                button.disabled = true;
            }
            button.addEventListener("click", () => {
                div14.querySelectorAll("button").forEach((place) => place.style.backgroundColor = "");

                button.style.backgroundColor = "red";
                selectedseats1[currentPassengerIndex] = {
                number: seat.number,
                price: seat.price
                };
                if(currentSeatBtn){
                currentSeatBtn.textContent = `ადგილი: ${seat.number}`;
                }
                boxprice();
                const serfice = document.querySelector(".serfice");
                if(serfice) serfice.remove();
            })              
            div14.appendChild(button);
        })

        secserfice1.appendChild(div14);
})     
}
function boxprice(){
     const place1 = document.querySelector(".everything");
     if(place1) place1.remove();

     const place = document.createElement("div");
     place.classList.add("everything");

     const h3 = document.createElement("h3");
    h3.textContent = "ინვოისი";
    h3.style.color = "blue";
    place.appendChild(h3);

    const div15 = document.createElement("div");
    div15.classList.add("div15");
    const place2 = document.createElement("p");
    place2.textContent = "ადგილი";
    const price = document.createElement("p");
    price.textContent = "ფასი";
    div15.append(place2, price);
    place.appendChild(div15);

    let total = 0;
    Object.values(selectedseats1).forEach( train1 =>{ 
     const div16 = document.createElement("div");
     div16.classList.add("div16");

     const para12 = document.createElement("p");
     para12.textContent = train1.number;
    const para1 = document.createElement("p");
    para1.textContent = `${train1.price}`;

    div16.append(para12, para1);
    place.appendChild(div16);
    total += train1.price;
 });

    const div17 = document.createElement("div");
    div17.classList.add("div17");
    const para2 = document.createElement("p");
    para2.textContent = "სულ:";
    const para3 = document.createElement("p");
    para3.textContent = `${total}.00`;
    div17.append(para2, para3);
    place.appendChild(div17);

    const regbutton = document.createElement("button");
    regbutton.textContent = "ბილეთის რეგისტრაცია";
    regbutton.classList.add("regbutton");
    place.appendChild(regbutton);

    const bookingSection = document.querySelector(".booking");
    bookingSection.appendChild(place);
}
function booking(trainid, seatId12){
    selectedseats1 = {};
     window.currentTrainId = trainid;

    const booking = document.querySelector(".booking");
    const book = document.querySelector(".book");

     book.innerHTML = "";

     const div = document.createElement("div");
     div.classList.add("div7")

     const div1 = document.createElement("div");
     div1.classList.add("div8")

     const para = document.createElement("p");
     para.textContent = "საკონტაქტო ინფორმაცია";

    const email = document.createElement("input");
    email.type = "email";
    email.placeholder = "ელ-ფოსტა";

    const tel = document.createElement("input");
    tel.type = "tel";
    tel.placeholder = "ტელეფონი";

    const alert = document.createElement("p");
    alert.textContent = "ყველა ველი უნდა იყოს შევსებული";

    div.appendChild(para)
    div1.append(email, tel)
    book.append(div, div1);
    booking.appendChild(book);

 const people = parseInt(text.value);
 let passengers = [];
    for(let i = 1; i <= people; i++){ 

    const div9 = document.createElement("div");
    div9.classList.add("div9"); 

    const div10 = document.createElement("div");
    div10.classList.add("div10"); 

    const div11 = document.createElement("div");
    div11.classList.add("div11"); 

    const para1 = document.createElement("p");
    para1.textContent = `მგზავრი ${i}`;

    const name12 = document.createElement("input");
    name12.placeholder = "სახელი";

    const username = document.createElement("input");
    username.placeholder = "გვარი";

    const idNumber = document.createElement("input");
    idNumber.type = "number"
    idNumber.placeholder = "პირადი ნომერი";
    idNumber.maxLength = 11;

    const seatbtn = document.createElement("button");
    seatbtn.textContent = "ადგილი: 0";

    const button3 = document.createElement("button");
    button3.textContent = "აირჩიეთ ადგილი";


    
    button3.addEventListener("click", () => {
        currentPassengerIndex = i; 
    currentSeatBtn = seatbtn;
        seatplace(trainid);
    })

    div10.appendChild(para1)
    div11.append(seatbtn, name12, username, idNumber, button3)
    div9.append(div10, div11);
    book.appendChild(div9);

    passengers.push({name12, username, idNumber});
    }

    const data100 = passengers.map(persondata => ({
        seatId: seatId12,
        name: persondata.name12.value,
        surname: persondata.username.value,
        idNumber: persondata.idNumber.value,
        status: "string",
        payoutCompleted: true
    }))
    let ticket = new Date().toISOString();
    boxprice()
    fetch("https://railway.stepprojects.ge/api/tickets/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            trainId: trainid,
            date: ticket,
            email: email.value,
            phoneNumber: tel.value,
            people: data100,
        })
    })
    .then(resp => {
    console.log(resp.status);
    return resp.text();
    })

    
}



