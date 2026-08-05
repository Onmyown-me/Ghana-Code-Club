// Ghana Code Club Website JavaScript


// Mobile menu preparation

const navLinks = document.querySelectorAll("nav a");


navLinks.forEach(link => {

    link.addEventListener("click", () => {

        console.log("Navigating to " + link.textContent);

    });

});




// Simple scroll effect for header

window.addEventListener("scroll", () => {


    const header = document.querySelector("header");


    if(window.scrollY > 50){

        header.style.boxShadow =
        "0 8px 25px rgba(0,0,0,0.15)";

    }

    else{

        header.style.boxShadow =
        "0 5px 20px rgba(0,0,0,0.08)";

    }


});





// Contact button message

const buttons = document.querySelectorAll(".button");


buttons.forEach(button => {


button.addEventListener("click",()=>{

    console.log("Welcome to Ghana Code Club");

});


});