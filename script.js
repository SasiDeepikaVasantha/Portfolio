AOS.init({
    duration: 1000,
    once: true,
    easing: "ease-in-out"
});

new Typed(".typing", {
    strings: [
        "Full Stack Developer",
        "Machine Learning Enthusiast",
        "Java Programmer",
        "React Developer",
        "Software Engineer"
    ],
    typeSpeed: 80,
    backSpeed: 50,
    backDelay: 1500,
    loop: true
});

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuBtn.innerHTML = '<i class="fas fa-times"></i>';
    } else {
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }

});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({
                behavior: "smooth"
            });

        navLinks.classList.remove("active");
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

    });

});

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

const skills = document.querySelectorAll(".bar");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.animation = "fillBar 2s forwards";

        }

    });

}, {
    threshold: 0.5
});

skills.forEach(skill => observer.observe(skill));

particlesJS("particles-js", {

    particles: {

        number: {
            value: 80
        },

        color: {
            value: "#38bdf8"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.5
        },

        size: {
            value: 3
        },

        line_linked: {
            enable: true,
            color: "#38bdf8",
            opacity: 0.4
        },

        move: {
            enable: true,
            speed: 2
        }

    }

});

const image = document.querySelector(".hero-right img");

window.addEventListener("mousemove", (e) => {

    const x = (window.innerWidth / 2 - e.pageX) / 40;

    const y = (window.innerHeight / 2 - e.pageY) / 40;

    image.style.transform =
        `rotateY(${x}deg) rotateX(${-y}deg)`;

});

const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.style.boxShadow =
            "0 0 35px #38bdf8";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.boxShadow =
            "0 0 15px #38bdf8";

    });

});

const toggle = document.createElement("button");

toggle.innerHTML = "🌙";

toggle.className = "theme-toggle";

document.body.appendChild(toggle);

toggle.onclick = () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        toggle.innerHTML = "☀️";

    } else {

        toggle.innerHTML = "🌙";

    }

};

const topBtn = document.createElement("button");

topBtn.innerHTML = "⬆";

topBtn.className = "top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.style.display = "block";

    } else {
s
        topBtn.style.display = "none";

    }

});

topBtn.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});