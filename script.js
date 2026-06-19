const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){
        navbar.style.background = "rgba(0,0,0,0.9)";
        navbar.style.boxShadow = "0 4px 10px rgba(0,0,0,0.3)";
    }
    else{
        navbar.style.background = "rgba(0,0,0,0.7)";
        navbar.style.boxShadow = "none";
    }

});

const menuLinks = document.querySelectorAll("#navbar a");

menuLinks.forEach(link => {

    link.addEventListener("mouseenter", () => {
        link.style.letterSpacing = "2px";
    });

    link.addEventListener("mouseleave", () => {
        link.style.letterSpacing = "0px";
    });

});