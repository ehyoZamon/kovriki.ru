window.onload=function(){
    const headers = document.querySelectorAll('.accordion-header');

    headers.forEach(header => {
      header.addEventListener('click', () => {
        const isActive = header.classList.contains('active');
        headers.forEach(h => {
          h.classList.remove('active');
          h.nextElementSibling.style.maxHeight = null;
          h.nextElementSibling.classList.remove('show');
        });

        if (!isActive) {
          header.classList.add('active');
          const content = header.nextElementSibling;
          content.style.maxHeight = content.scrollHeight + "px";
          content.classList.add('show');
        }
      });
    });
    
    
      const slides = document.querySelector('.slides');
      const images = document.querySelectorAll('.slides img');
      let index = 0;
    
      document.querySelector('.next').addEventListener('click', () => {
        index = (index + 1) % images.length;
        updateSlider();
      });
    
      document.querySelector('.prev').addEventListener('click', () => {
        index = (index - 1 + images.length) % images.length;
        updateSlider();
      });
    
      function updateSlider() {
        slides.style.transform = `translateX(-${index * 100}%)`;
      }
      
        const wideSliderTrack = document.querySelector('.wide-slider__track');
          const wideSlides = document.querySelectorAll('.wide-slider__track .wslider_container');
          let wideIndex = 0;
        
          document.querySelector('.wide-slider__btn--next').addEventListener('click', () => {
            wideIndex = (wideIndex + 1) % wideSlides.length;
            updateWideSlider();
          });
        
          document.querySelector('.wide-slider__btn--prev').addEventListener('click', () => {
            wideIndex = (wideIndex - 1 + wideSlides.length) % wideSlides.length;
            updateWideSlider();
          });
        
          function updateWideSlider() {
            wideSliderTrack.style.transform = `translateX(-${wideIndex * 100}%)`;
    }
    
    
    
    $(".first_bio_person").on("click", function () {
        $(this).hide();
        $(this).parent().parent().find(".second_bio_person").show();
        
        $(this).parent().parent().find(".bio_production_text").hide().promise().done(function () {
            $(this).parent().parent().find(".bio_production_images").show();
        });
    });
    
    $(".second_bio_person").on("click", function () {
        $(this).hide();
        $(this).parent().parent().find(".first_bio_person").show();
        $(this).parent().parent().find(".bio_production_images").hide().promise().done(function () {
            $(this).parent().parent().find(".bio_production_text").show().css("display","flex");
        });
    });
    
    $("nav ul a").on("click",function(e){
        e.preventDefault();
        $("body").scrollTo($(this).attr("href"),{duration:1000});
    });
    
    $('.popup-image').on('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
    const src = $(this).attr('src');
    $('#modalImg').attr('src', src).css({"width":"80%","max-width":"800px","max-height": "80vh", "height":"auto"});
    $(".modal-content .img-description").text("").text($(this).attr("title"));
    $('#imageModal').show().css("display","flex");
  });

  $('#close, #imageModal').on('click', function(e) {
    if ($(e.target).is('#imageModal') || $(e.target).is('#close')) {
      $('#imageModal').hide();
    }
  });

  $(document).on('keydown', function(e) {
    if (e.key === "Escape") {
      $('#imageModal').hide();
    }
  });
  
  // Показываем/скрываем кнопку при прокрутке
  window.onscroll = function() {
    var btn = document.getElementById('scrollToTopBtn');
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
      btn.style.display = 'block';
    } else {
      btn.style.display = 'none';
    }
  };
  
  // Плавная прокрутка вверх при клике
  document.getElementById('scrollToTopBtn').addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
