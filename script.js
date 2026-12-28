let btn = document.querySelector(".toggle");
let popup = document.querySelector(".pop-up");
let closeBtn = document.querySelector(".remove");

btn.addEventListener("click", function () {
    popup.classList.toggle("active");
});

closeBtn.addEventListener("click", function (event) {
    event.stopPropagation();
    popup.classList.remove("active");
});


// Current Time

function showTime() {

    let now = new Date();

    let date = now.toLocaleDateString("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

    let time = now.toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

    document.querySelector("#date").innerText = date;
    document.querySelector("#time").innerText = time;

}

showTime();

setInterval(showTime, 1000);

// Counter Animation

let counters = document.querySelectorAll(".counter");

counters.forEach(function(counter) {

    let target = Number(counter.getAttribute("data-target"));
    let count = 0;

    let speed = Math.ceil(target / 100);

    let interval = setInterval(function() {

        count = count + speed;

        if (count >= target) {
            count = target;
            clearInterval(interval);
        }

        counter.innerText = count + "+";

    }, 20);

});

// project-section 


let projectTrack = document.querySelector("#projectTrack");
let nextBtn = document.querySelector("#next");
let prevBtn = document.querySelector("#prev");
let dots = document.querySelectorAll(".dot");

let currentSlide = 0;

function showSlide() {

    projectTrack.style.transform =
        `translateX(-${currentSlide * 100}%)`;

    dots.forEach(function(dot, index) {

        dot.classList.remove("active");

        if (index === currentSlide) {
            dot.classList.add("active");
        }

    });

}

nextBtn.addEventListener("click", function() {

    currentSlide++;

    if (currentSlide > 1) {
        currentSlide = 0;
    }

    showSlide();

});

prevBtn.addEventListener("click", function() {

    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = 1;
    }

    showSlide();

});

// contact-section 


let contactForm = document.querySelector("#contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.querySelector("#name").value.trim();
    let email = document.querySelector("#email").value.trim();
    let subject = document.querySelector("#subject").value.trim();
    let message = document.querySelector("#message").value.trim();

    let successMessage = document.querySelector("#successMessage");

    successMessage.classList.remove("show");

    // Name Validation
    if (!/^[A-Za-z ]{6,40}$/.test(name)) {
        alert("Name must contain at least 6 letters.");
        return;
    }

    // Email Validation
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email.");
        return;
    }

    // Subject Validation
    if (subject.length < 3) {
        alert("Subject must contain at least 3 characters.");
        return;
    }

    // Message Validation
    if (message.length < 10) {
        alert("Message must contain at least 10 characters.");
        return;
    }

    // Success Popup
    successMessage.innerHTML =
        "&#10004; Success! Your form has been submitted successfully.";

    successMessage.classList.add("show");

    contactForm.reset();

});