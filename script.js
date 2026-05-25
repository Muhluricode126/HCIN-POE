document.getElementById("exploreBtn")
.addEventListener("click", function(){

    document.getElementById("events")
    .scrollIntoView({
        behavior:"smooth"
    });

});

const buttons = document.querySelectorAll(".rsvp-btn");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        button.innerText = "Joined ✓";
        button.style.background = "green";

        alert("You successfully joined the event!");

    });

});


const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function(){

    const filter = searchInput.value.toLowerCase();

    const cards = document.querySelectorAll(".event-card");

    cards.forEach(card => {

        const text = card.innerText.toLowerCase();

        if(text.includes(filter)){
            card.style.display = "";
        }
        else{
            card.style.display = "none";
        }

    });

});