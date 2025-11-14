  gsap.registerPlugin(ScrollTrigger);

 
  gsap.from(".hero-text > *", {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power2.out",
    stagger: 0.3,
    scrollTrigger: {
      trigger: ".hero",
      start: "top 80%",
      toggleActions: "play none none reverse"
    }
  });



  
  gsap.utils.toArray(".product").forEach((card) => {
    gsap.from(card, {
      y: 80,
      opacity: 0,
      scale: 0.9,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: card,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    });
  });

 


  // 🌟 Contact section
  gsap.from(".contact-wrapper", {
    y: 60,
    opacity: 0,
    duration: 1,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".contact-wrapper",
      start: "top 80%",
      toggleActions: "play none none reverse"
    }
  });
 gsap.from(".exclusive", {
    y: 80,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".exclusive",
      start: "top 85%",
      toggleActions: "play none none reverse"
    }
  });
 


//  Animate nav links
gsap.from(".navbar nav a", {
  y: -20,
  opacity: 0,
  stagger: 0.2,
  duration: 0.8,
  ease: "power2.out",
  delay: 0.5
});

//  Animate right side (bag + button)
gsap.from(".nav-right > *", {
  y: -20,
  opacity: 0,
  stagger: 0.2,
  duration: 0.8,
  ease: "power2.out",
  delay: 1
});


////////////////////////////////////////////////////////
    let currentIndex = 0;
    const slides = document.querySelectorAll(".hero-carousel img");

    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.classList.remove("active");
        if (i === index) {
          slide.classList.add("active");
        }
      });
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % slides.length;
      showSlide(currentIndex);
    }

    function prevSlide() {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      showSlide(currentIndex);
    }

   
    setInterval(nextSlide, 5000);
  
  
  const countdownDate = new Date().getTime() + (7 * 24 * 60 * 60 * 1000);

  function updateTimer() {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    if (distance < 0) {
      document.getElementById("timer").innerHTML = "Offer Expired!";
      return;
    }

    // Time calculations
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Display
    document.getElementById("timer").innerHTML =
      days + "d " + hours + "h " + minutes + "m " + seconds + "s ";
  }

  setInterval(updateTimer, 1000);




