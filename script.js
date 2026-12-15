//event data//
const events=[
    {
        id: 1,
        title:"National Hackathon 2026",
        date:"15 December 2026",
        venue:"Seminar Hall",
        category:"Technical",
        seats:50
    },

    {
        id: 2,
        title:"Cultural Fest 2026",
        date:"18 December 2026",
        venue:"MG Auditorium",
        category:"Cultural",
        seats:30
    },

    {
        id: 3,
        title:"Generative AI Workshop",
        date:"20 December 2026",
        venue:"Computer Lab(TLC-5)",
        category:"Workshop",
        seats:25
    },

    {
        id: 4,
        title:"Cricket Tournament",
        date:"22 December 2026",
        venue:"College Ground",
        category:"Sports",
        seats:40
    },

    {
        id: 5,
        title:"Web Development Contest",
        date:"24 December 2026",
        venue:"IT  Department",
        category:"Technical",
        seats:35
    },

    {
        id: 6,
        title:"Dance Competition",
        date:"25 December 2026",
        venue:"Thiruvalluvar Arangam",
        category:"Cultural",
        seats:25
    },

    {
        id: 7,
        title:"Agentic AI Workshop",
        date:"28 December 2026",
        venue:"ECE Seminar Hall",
        category:"Workshop",
        seats:30
    },

    {
        id: 8,
        title:"Football Tournament",
        date:"30 December 2026",
        venue:"Sports Ground",
        category:"Sports",
        seats:45
    }
];

const savedseats=JSON.parse(
    localStorage.getItem("eventSeats")||"{}"
);
events.forEach(function(event){
    if(savedseats[event.id] !== undefined){
        event.seats=Number(savedseats[event.id]);
    }
});
//display events//
function display(eventList){
    const container=document.getElementById("eventContainer");
    container.innerHTML="";
    eventList.forEach(function(event){
        container.innerHTML+= `
            <div class="card">
                <h3>${event.title}</h3>
                <p>Date: ${event.date}</p>
                <p>Venue: ${event.venue}</p>
                <p>Category: ${event.category}</p>
                <p>Available Seats: ${event.seats}</p>
                <button class="register-btn" data-event-id="${event.id}">Register</button>
            </div>
            `;

    });
}
display(events);
//event selection//
let selectedEventId=null;
const eventContainer=document.getElementById("eventContainer");
eventContainer.addEventListener("click",function(e){
    if(e.target.classList.contains("register-btn")){
        selectedEventId=Number(e.target.dataset.eventId);
        const selectedEvent=events.find(function(event){
            return event.id===selectedEventId;
        });
        document.getElementById("selectedEvent").innerHTML="Selected Event: "+selectedEvent.title;
        document.getElementById("registration").scrollIntoView({
            behavior:"smooth"
        });
    }
});
//event register//
const registrationForm=document.getElementById("registerform");
registrationForm.addEventListener("submit",function(e){
    e.preventDefault();
    const name=document.getElementById("name").value;
    const email=document.getElementById("email").value;
    const phone=document.getElementById("phone").value;
    const department=document.getElementById("department").value;
    const seats=document.getElementById("Seats").value;
    if(selectedEventId===null){
        alert("Please select an event first!");
        return;
    }
    const selectedEvent=events.find(function(event){
        return Number(event.id)=== selectedEventId;
    });
    if(!selectedEvent){
        alert("Event not found!");
        return;
    }
    if(seats>selectedEvent.seats){
        alert("Not enough seats available!");
        return;
    }
    const registrationId=Date.now();
    const registration={
        id:registrationId,
        eventId:selectedEventId,
        name:name,
        email:email,
        phone:phone,
        department:department,
        seats:seats
    };
    let registrations=JSON.parse(
        localStorage.getItem("registrations")||"[]"
    );
    registrations.push(registration);
    localStorage.setItem(
        "registrations",
        JSON.stringify(registrations)
    );
    displayRegistrations();
    selectedEvent.seats -= seats;

    const updateseats ={};
    events.forEach(function(event){
        updateseats[event.id]=event.seats;
    });
    localStorage.setItem(
        "eventseats",
        JSON.stringify(updateseats)
    );

    document.getElementById("registrationSummary").innerHTML=`
    <h2>Registration Summary</h2>
    <p><b>Registration ID:</b>${registrationId}</p>
    <p><b>Event:</b>${selectedEvent.title}</p>
    <p><b>Name:</b>${name}</p>
    <p><b>Email:</b>${email}</p>
    <p><b>Phone:</b>${phone}</p>
    <p><b>Department:</b>${department}</p>
    <p><b>Number of Seats:</b>${seats}</p>
    `;
    alert(
        "Registration Successful!\n"+"Your Registration ID: "+registrationId
        );
    registrationForm.reset();
    display(events);
});
//display saved registration//
function displayRegistrations(){
    let registrations=JSON.parse(
        localStorage.getItem("registrations")||"[]"
    );
    const container=document.getElementById("saved");
    container.innerHTML="<h2>Saved Registrations</h2>";
    registrations.forEach(function(registration){
        container.innerHTML+=`
        <div class="card">
        <h3>${registration.name}</h3>
        <p>Registration ID:${registration.id}</p>
        <p>Event ID:${registration.eventId}</p>
        <p>Name:${registration.name}</p>
        <p>Email:${registration.email}</p>
        <p>Phone:${registration.phone}</p>
        <p>Department:${registration.department}</p>
        <p>Number of Seats:${registration.seats}</p>
        </div>
        `;

    });
}
displayRegistrations();
//category-filters//
const filterButton=document.querySelectorAll(".filters-btn");
filterButton.forEach(function(button){
    button.addEventListener("click",function(){
        const selectedCategory=this.dataset.category;
        let filteredEvents;
        if(selectedCategory=="All"){
            filteredEvents=events;
        }else{
            filteredEvents=events.filter(function(event){
                return event.category===selectedCategory;
            });
        }
        display(filteredEvents);
        filterButton.forEach(function(btn){
            btn.classList.remove("active");
        });
        this.classList.add("active");
    });
});