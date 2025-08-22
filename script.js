document.addEventListener('DOMContentLoaded', function() {
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');
  var yearSpan = document.getElementById('year');
  var floatingWhatsapp = document.querySelector('.floating-whatsapp');
  
  if (yearSpan) { yearSpan.textContent = new Date().getFullYear(); }
  
  // Show floating WhatsApp button on mobile
  if (window.innerWidth <= 720) {
    floatingWhatsapp.style.display = 'block';
  }
  
  // Handle window resize
  window.addEventListener('resize', function() {
    if (window.innerWidth <= 720) {
      floatingWhatsapp.style.display = 'block';
    } else {
      floatingWhatsapp.style.display = 'none';
    }
  });

  // Slideshow functionality
  var currentSlideIndex = 0;
  var slides = document.querySelectorAll('.slide');
  var dots = document.querySelectorAll('.dot');

  function showSlide(index) {
    if (index >= slides.length) currentSlideIndex = 0;
    if (index < 0) currentSlideIndex = slides.length - 1;
    
    slides.forEach(function(slide) {
      slide.classList.remove('active');
    });
    dots.forEach(function(dot) {
      dot.classList.remove('active');
    });
    
    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
  }

  window.changeSlide = function(direction) {
    currentSlideIndex += direction;
    showSlide(currentSlideIndex);
  };

  window.currentSlide = function(index) {
    currentSlideIndex = index - 1;
    showSlide(currentSlideIndex);
  };

  // Auto slideshow every 4 seconds
  setInterval(function() {
    changeSlide(1);
  }, 4000);

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function() {
      mainNav.classList.toggle('open');
    });

    mainNav.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', function() {
        mainNav.classList.remove('open');
      });
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      var targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        var el = document.querySelector(targetId);
        if (el) {
          e.preventDefault();
          window.scrollTo({ top: el.offsetTop - 58, behavior: 'smooth' });
        }
      }
    });
  });

  var form = document.getElementById('bookingForm');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      var data = {
        name: form.name.value.trim(),
        phone: form.phone.value.trim(),
        pickup: form.pickup.value.trim(),
        drop: form.drop.value.trim(),
        date: form.date.value,
        time: form.time.value,
        tripType: form.tripType.value,
        vehicle: form.vehicle.value,
        passengers: form.passengers.value,
        notes: form.notes.value.trim()
      };

      if (!data.name || !data.phone || !data.pickup || !data.drop || !data.date || !data.time) {
        alert('Please fill all required fields.');
        return;
      }

      try {
        var message = '🚗 *NEW RIDE REQUEST* 🚗%0A%0A' +
          '*👤 Customer Details:*%0A' +
          'Name: ' + encodeURIComponent(data.name) + '%0A' +
          'Phone: ' + encodeURIComponent(data.phone) + '%0A%0A' +
          '*📍 Trip Details:*%0A' +
          'From: ' + encodeURIComponent(data.pickup) + '%0A' +
          'To: ' + encodeURIComponent(data.drop) + '%0A' +
          'Date: ' + encodeURIComponent(data.date) + '%0A' +
          'Time: ' + encodeURIComponent(data.time) + '%0A' +
          'Trip Type: ' + encodeURIComponent(data.tripType === 'oneway' ? 'One Way' : 'Round Trip') + '%0A%0A' +
          '*🚙 Vehicle Details:*%0A' +
          'Vehicle: ' + encodeURIComponent(data.vehicle.replace('-', ' ').toUpperCase()) + '%0A' +
          'Passengers: ' + encodeURIComponent(data.passengers) + '%0A%0A' +
          '*📝 Additional Notes:*%0A' +
          (data.notes ? encodeURIComponent(data.notes) : 'No special requests') + '%0A%0A' +
          '*📞 Contact:*%0A' +
          'Call: +91 9660899403%0A' +
          'WhatsApp: +91 9660899403';

        // WhatsApp number with country code
        var whatsappNumber = '919660899403';
        var waUrl = 'https://wa.me/' + whatsappNumber + '?text=' + message;

        window.open(waUrl, '_blank');
        form.reset();
        alert('✅ Thank you! We have opened WhatsApp with your complete booking details. Please send the message to confirm your ride request.');
      } catch (err) {
        console.error(err);
        alert('❌ Something went wrong. Please try again or contact us directly on call/WhatsApp.');
      }
    });
  }
}); 