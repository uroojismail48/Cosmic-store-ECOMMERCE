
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
    
// gallery
     
    var images = document.querySelectorAll('.col img'); // target actual images
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightbox-img');

    // Add click event listeners to each image
    images.forEach(img => {
        img.addEventListener('click', () => {
            lightbox.style.display = 'flex'; // Show lightbox
            lightboxImg.src = img.src; // Set the lightbox image source
        });
    });

    // Function to close the lightbox
    function closeLightbox() {
        lightbox.style.display = 'none';
    }
    function toggleFavorite(button) {
    // Toggle the "favorite" class to change button appearance and text
    if (button.classList.contains("favorite")) {
        button.classList.remove("favorite");
        button.innerHTML = "🌟 Order";
        alert("Removed from Order!");
    } else {
        button.classList.add("favorite");
        button.innerHTML = "✨ Canncel";
        alert("Added to Order!");
    }
}
// login and register 
function Login() {
                
                
                var username =document.getElementById("username").value;
                var useremail =document.getElementById("useremail").value;
                var userpass=document.getElementById("userpass").value;
            
                if (!usernamename || !useremailname || !userpass) {
                    alert("Please fill out all fields.");
                }
                else if (userpass.length < 8) {
                    alert("Password must be more than 8 characters.");
                   
                } else if (userpass.length === 8) {
                    alert("Password is too weak.");
                    
                }
                else if (userpass.length >8){
                    let Capital = /[A-Z]/.test(createPassword);
                let Special = /[@!#$%^&*()]/.test(createPassword);
            
                if (!Capital || !Special) {
                    alert("Password must contain at least one capital letter and one special character.");
                    return;
                }
                else if (!Capital || !Special) {
                    alert("Password must contain at least one capital letter and one special character.");
                    return;
                }
                else{
                    alert("welcome to Campus Connect!")
                }
                }
            }



 