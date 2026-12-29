$("[data-targetit]").on("click", function () {
    $(this).siblings().removeClass("current");
    $(this).addClass("current");
    var target = $(this).data("targetit");
    $("." + target)
        .siblings('[class^="tabs"]')
        .removeClass("current");
    $("." + target).addClass("current");
  
});
$(document).ready(function () {
    setTimeout(function () {
        $("#hidden_link").fancybox().trigger("click");
    }, 10000);
    $(".various").click(function () {
        $("#hidden_link").attr("id", "hidden_n");
        var orgrice = $(this).attr("title");
        $(".packagefield").val(orgrice);
        $(".popupform .leadprice").val(orgrice);
    });
    $(".menu-bottom").on("click", function () {
        $("html").toggleClass("menu-open");
    });
    $(".menu-bottom").click(function () {
        $(this).toggleClass("click");
    });
    $(".autopopupform").validate();
    // $(".popupform_sc").validate();
    $(".ftr-form").validate();
    AOS.init({ disable: "mobile" });
    $(".owl-testimonial").owlCarousel({
        loop: !0,
        nav: !1,
        dots: !1,
        margin: 15,
        responsiveClass: !0,
        autoplay: !1,
        autoplayTimeout: 8000,
        autoplaySpeed: 800,
        responsive: { 0: { items: 1 }, 768: { items: 1 }, 1000: { items: 3 }, 360: { items: 1 } },
    });
    $(".owl-port1").owlCarousel({
        loop: !0,
        nav: !1,
        dots: !1,
        margin: 30,
        responsiveClass: !0,
        autoplay: !1,
        autoplayTimeout: 2000,
        autoplaySpeed: 1000,
        responsive: { 0: { items: 1 }, 600: { items: 3 }, 1000: { items: 3 }, 360: { items: 1 } },
    });
    $(".owl-port2").owlCarousel({
        loop: !0,
        nav: !1,
        dots: !1,
        margin: 30,
        responsiveClass: !0,
        autoplay: !1,
        rtl: !0,
        autoplayTimeout: 2000,
        autoplaySpeed: 1000,
        responsive: { 0: { items: 1 }, 600: { items: 3 }, 1000: { items: 3 }, 360: { items: 1 } },
    });
});
