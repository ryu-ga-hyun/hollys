
$(function(){

    $('.header-menu > ul > li').mouseenter(function(){
        $(this).children('ul').addClass('down')
    })
    $('.header-menu > ul > li').mouseleave(function(){
        $(this).children('ul').removeClass('down')
    })

    $(window).scroll(function(){
        if($(window).scrollTop() >= 700){
            $('.gotop').fadeIn()
        }else{
            $('.gotop').fadeOut()
        }
    })
    $('.gotop').click(function(e){
        e.preventDefault()
        $('html,body').stop().animate({
            scrollTop : 0
        },500)
    })
})