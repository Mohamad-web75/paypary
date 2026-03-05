function toggleBar(elem , cls){
    elem.classList.toggle(cls);
}
$(function(){
    let menuMobile = $('#main-menu');
    $('.humber').click(function(){
        toggleBar(this , 'openToggle');
        menuMobile.toggleClass('active-mob');
    });
});
$(document).ready(function(){
      $('.slider-part').slick({
        slidesToShow: 4,
        infinite:true,
        autoplay:true,
        autoplaySpeed: 3000,
        dots:true,
        dotsClass:'slick-dots',
        pauseOnHover:true,
        touchMove:true,
        responsive: [{

            breakpoint: 1024,
            settings: {
              slidesToShow: 3,
              infinite: true
            }
        
          }, {
        
            breakpoint: 600,
            settings: {
              slidesToShow: 1,
              dots: true
            }
        
          }, {
        
            breakpoint: 300,
            settings: "unslick" // destroys slick
        
          }],
          touchMove:true,
      });
      
    });

    
    