document.addEventListener("DOMContentLoaded", function () {
  const bg = document.querySelector(".background-animation");
  const subHeading = document.getElementById("subHeading");
  const subDescription = document.getElementById("subDescription");
  const modal = document.getElementById("infoModal");

  const slides = [
    {
      img: "/Images/Tech/Tech100.jpg",
      subtitle: "A futuristic platform transforming ideas into intelligent digital experiences.",
      description: "CORE MEDIA WORKS connects innovation with execution — creating intelligent products that lead the digital future."
    },
    {
      img: "/Images/Tech/Tech101.jpg",
      subtitle: "AI-driven automation powering real-time decisions.",
      description: "Harness artificial intelligence to automate tasks, analyze data, and build smart applications."
    },
    {
      img: "/Images/Tech/Tech102.jpg",
      subtitle: "Build fast, secure and scalable digital products.",
      description: "We provide the tech stack and architecture to scale confidently in the modern web ecosystem."
    },
    {
      img: "/Images/Tech/Tech103.jpg",
      subtitle: "User-centric solutions to real-world challenges.",
      description: "Our approach is rooted in empathy, delivering intuitive solutions that resonate with users."
    },
    {
      img: "/Images/Tech/Tech104.jpg",
      subtitle: "Predict the future with data-driven intelligence.",
      description: "Leverage analytics, big data, and machine learning to make smarter business decisions."
    }
  ];

  let index = 0;

  // Initial load
  bg.style.backgroundImage = `url('${slides[0].img}')`;
  subHeading.textContent = slides[0].subtitle;
  subDescription.textContent = slides[0].description;

  // Auto slideshow
  setInterval(() => {
    index = (index + 1) % slides.length;
    bg.style.backgroundImage = `url('${slides[index].img}')`;
    subHeading.textContent = slides[index].subtitle;
    subDescription.textContent = slides[index].description;
  }, 5000);

  // Typed.js Animation
  new Typed("#typed-text", {
    strings: [
      "Powering the Next Generation of Digital Excellence",
      "Smarter Platforms for Smarter People",
      "Innovating Today for a Better Tomorrow"
    ],
    typeSpeed: 40,
    backSpeed: 25,
    loop: true
  });

  // Hide Modal Function (Replaces old modal with alert-style display)
  window.openModal = function () {
    const msg = document.createElement("div");
    msg.style.position = "fixed";
    msg.style.bottom = "30px";
    msg.style.left = "50%";
    msg.style.transform = "translateX(-50%)";
    msg.style.background = "rgba(255,255,255,0.1)";
    msg.style.border = "1px solid #0ff";
    msg.style.color = "#0ff";
    msg.style.padding = "15px 25px";
    msg.style.borderRadius = "10px";
    msg.style.fontWeight = "bold";
    msg.style.zIndex = "200";
    msg.innerText = "Thank you for your interest in CORE MEDIA WORKS! More features coming soon.";
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 4000);
  };

  // Hamburger Menu Toggle
  window.toggleMenu = function () {
    document.getElementById("navLinks").classList.toggle("active");
  };

  // AOS Init
  AOS.init();

  // Particles Init
  particlesJS.load('particles-js', 'particles.json', function () {
    console.log('Particles.js loaded');
  });
});
/* Modal Close Function */
  window.closeModal = function () {
    modal.style.display = "none";
  };