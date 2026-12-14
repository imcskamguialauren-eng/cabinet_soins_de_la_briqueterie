
// ==================== SPINNER ====================
// On attend que la page soit complètement chargée
window.addEventListener("load", function() {
    // On récupère l'élément du spinner
    const spinner = document.getElementById("spinner");

    // On ajoute une petite temporisation pour montrer le spinner avant de le cacher
    setTimeout(() => {
        // Ajoute la classe fade-out pour faire disparaître le spinner
        spinner.classList.add("fade-out");
    }, 500); // 500ms de délai
});



// ==================== MENU TOGGLE ====================
// On récupère le bouton de toggle du menu
const navToggle = document.getElementById("nav-toggle");
// On récupère le menu
const navMenu = document.getElementById("nav-menu");

// Quand on clique sur le bouton, on ajoute ou enlève la classe "show"
navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show");
});


// ==================== SLIDER PRINCIPAL ====================
// Index de la slide actuellement affichée
let mainSlideIndex = 0;
// On récupère toutes les slides
const mainSlides = document.querySelectorAll(".slide");

// Fonction pour afficher une slide précise
function showMainSlide(index) {
    mainSlides.forEach((s, i) => {
        // On active uniquement la slide correspondant à l'index
        s.classList.toggle("active", i === index);
    });
}

// Fonction pour passer à la slide suivante
function nextMainSlide() {
    mainSlideIndex = (mainSlideIndex + 1) % mainSlides.length; // retour à 0 si fin atteinte
    showMainSlide(mainSlideIndex);
}

// Fonction pour passer à la slide précédente
function prevMainSlide() {
    mainSlideIndex = (mainSlideIndex - 1 + mainSlides.length) % mainSlides.length; // boucle à la fin si début
    showMainSlide(mainSlideIndex);
}

// Auto slide : passe à la suivante toutes les 5 secondes
setInterval(nextMainSlide, 5000);



// ================== SLIDER TEMOIGNAGES ====================

// on recupere le wrapper contenant toutes les slides
const testimonialWrapper = document.querySelector('.slider-wrapper');

//on recupere toutes les sliddes individuelles 
const testimonialItems = document.querySelectorAll('.testimonial-item');

// on recupere les boutons prev et next

const testimonialPrevBtn = document.querySelector('.slider-btn.prev');
const testimonialNextBtn = document.querySelector('.slider-btn.next');


// index de la slide actuele

let testimonialIndex = 0;

// fonction pour ajouter une slide de temoignage precise 

function showTestimonialSlide(i){

    if(i<0) testimonialIndex = testimonialItems.length -1 ; 
    else if(i >= testimonialItems.length)  testimonialIndex = 0 ;
    else testimonialIndex = i ;

    // on translate le wrapper pour montrer la prochaine slide

    testimonialWrapper.style.transform = `translateX(-${testimonialIndex * 100}%)`;
}


// evenement pour le clic du bouton gauche

testimonialPrevBtn.addEventListener('click' , () => showTestimonialSlide(testimonialIndex -1));

// evenement pour le clic du bouton droit 

testimonialNextBtn.addEventListener('click' , () => showTestimonialSlide(testimonialIndex +1));

// auto slide : passe a la prochaine slide toute les 5 secondes

setInterval(() => showTestimonialSlide(testimonialIndex +1), 5000);








