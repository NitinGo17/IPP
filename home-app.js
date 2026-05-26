// SCROLL PROGRESS

window.addEventListener("scroll", () => {

    const scrollTop =
    document.documentElement.scrollTop;

    const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

    const progress =
    (scrollTop / scrollHeight) * 100;

    document.getElementById("scroll-progress").style.width =
    progress + "%";

});


// WAIT UNTIL PAGE LOADS

document.addEventListener("DOMContentLoaded", () => {

    const modal =
    document.getElementById("eventModal");

    const modalTitle =
    document.getElementById("modalTitle");

    const modalTag =
    document.getElementById("modalTag");

    const modalDate =
    document.getElementById("modalDate");

    const modalLocation =
    document.getElementById("modalLocation");

    const modalDescription =
    document.getElementById("modalDescription");

    const modalImage =
    document.getElementById("modalImage");

    // OPEN MODAL

    /* ========================================
   CINEMATIC EVENT MODAL
======================================== */

window.openEventModal = function(card){

    const title =
    card.querySelector("h3").innerText;

    const category =
    card.querySelector(".event-category").innerText;

    const image =
    card.querySelector(".event-img img").src;

    const meta =
    card.querySelectorAll(".event-meta div");

    const location =
    meta[0].innerText;

    const date =
    meta[1].innerText;

    const visitors =
    meta[2].innerText;

    document.getElementById(
        "modal-title-text"
    ).innerText = title;

    document.getElementById(
        "modal-category-tag"
    ).innerText = category;

    document.getElementById(
        "modal-banner-img"
    ).src = image;

    document.getElementById(
        "modal-venue"
    ).innerText = location;

    document.getElementById(
        "modal-date"
    ).innerText = date;

    document.getElementById(
        "modal-visitors"
    ).innerText = visitors;

    document.getElementById(
        "eventModal"
    ).classList.add("active");
};

window.closeModal = function(){

    document.getElementById(
        "eventModal"
    ).classList.remove("active");

};

window.addEventListener("click",(e)=>{

    const modal =
    document.getElementById("eventModal");

    if(e.target === modal){

        closeModal();

    }

});

    // CLICK OUTSIDE

    window.addEventListener("click",(e)=>{

        if(e.target === modal){

            closeModal();

        }

    });

});

function openEventRequestModal(){

    document
    .getElementById("eventModal")
    .classList.add("active");

}

function closeEventModal(){

    document
    .getElementById("eventModal")
    .classList.remove("active");

}

window.addEventListener("click",(e)=>{

    const modal =
    document.getElementById("eventModal");

    if(e.target === modal){

        closeEventModal();

    }

});