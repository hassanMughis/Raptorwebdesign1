function checkHeaderSticky() {
    if ($(window).scrollTop() > 100) {
        $("#myHeader").addClass("sticky");
    } else {
        $("#myHeader").removeClass("sticky");
    }
}

// Run on scroll
$(window).on("scroll", checkHeaderSticky);

// Run on page load (refresh case)
$(document).ready(checkHeaderSticky);

function showScrollbar() {
    document.body.style.overflow = "auto";
}
$(".mobilePackages").owlCarousel({
    items: 1,
    loop: !0,
    dots: !1,
    nav: !0,
    margin: 50,
    autoplay: 0,
    autoplayTimeout: 3e3,
    autoplayHoverPause: !0,
    responsive: { 0: { items: 1 }, 768: { items: 1, nav: !0 }, 992: { items: 2, nav: !0 } },
}),
    $(".packagesSlider").owlCarousel({
        items: 1,
        loop: !0,
        dots: !1,
        nav: !0,
        margin: 50,
        autoplay: !1,
        responsive: { 0: { items: 1 }, 768: { items: 1, center: !0 }, 992: { items: 2 } },
    }),
    $(".clickbutton").click(function () {
        $(".floatbutton").toggleClass("active");
    }),
    

    

    
    $(".phoneNum").inputmask({
     mask: "(999) 999-9999"
  });
