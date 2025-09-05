(function($) {
    var size;
	
		//SMALLER HEADER WHEN SCROLL PAGE
    function smallerMenu() {
        var sc = $(window).scrollTop();
        if (sc > 40) {
            $('#header-sroll').addClass('small');
        }else {
            $('#header-sroll').removeClass('small');
        }
    }

    // VERIFY WINDOW SIZE
    function windowSize() {
        size = $(document).width();
        if (size >= 991) {
            $('body').removeClass('open-menu');
            $('.hamburger-menu .bar').removeClass('animate');
        }
    };

     // ESC BUTTON ACTION
    $(document).keyup(function(e) {
        if (e.keyCode == 27) {
            $('.bar').removeClass('animate');
            $('body').removeClass('open-menu');
            $('header .desk-menu .menu-container .menu .menu-item-has-children a ul').each(function( index ) {
                $(this).removeClass('open-sub');
            });
        }
    });

    $('#cd-primary-nav > li').hover(function() {
        $whidt_item = $(this).width();
        $whidt_item = $whidt_item-8;

        $prevEl = $(this).prev('li');
        $preWidth = $(this).prev('li').width();
        var pos = $(this).position();
        pos = pos.left+4;
        $('header .desk-menu .menu-container .menu>li.line').css({
            width:  $whidt_item,
            left: pos,
            opacity: 1
        });
    });

     // ANIMATE HAMBURGER MENU
    $('.hamburger-menu').on('click', function() {
        $('.hamburger-menu .bar').toggleClass('animate');
        if($('body').hasClass('open-menu')){
            $('body').removeClass('open-menu');
        }else{
            $('body').toggleClass('open-menu');
        }
    });

    $('header .desk-menu .menu-container .menu .menu-item-has-children ul').each(function(index) {
        $(this).append('<li class="back"><a href="#">Indietro</a></li>');
    });

    // RESPONSIVE MENU NAVIGATION
    $('header .desk-menu .menu-container .menu .menu-item-has-children > a').on('click', function(e) {
        e.preventDefault();
        if(size <= 991){
            $(this).next('ul').addClass('open-sub');
        }
    });

    // CLICK FUNCTION BACK MENU RESPONSIVE
    $('header .desk-menu .menu-container .menu .menu-item-has-children ul .back').on('click', function(e) {
        e.preventDefault();
        $(this).parent('ul').removeClass('open-sub');
    });

    $('body .over-menu').on('click', function() {
        $('body').removeClass('open-menu');
        $('.bar').removeClass('animate');
    });

    $(document).ready(function(){
        windowSize();
    });

    $(window).scroll(function(){
        smallerMenu();
    });

    $(window).resize(function(){
        windowSize();
    });

})(jQuery);

    myVid=document.getElementById("video1");
    myVid.muted=true;



    Vue.component('media-post',{
  
        props: ['image', 'title', 'user'],
        
      
        template: `
      <figure class="media-post">
        <img :src="image" :alt="title" width="400" height="400" />
        <figcaption>
          <h2 v-if="title">{{title}}</h2>
          <em v-if="user">By {{user}}</em>
        </figcaption>
      </figure>
      `
      });
      
      new Vue({
      
        el: '#app',
        
        template: `
      <div class="media-gallery">
        <media-post 
          v-for="post in posts" 
          :image="post.image" 
          :title="post.title" 
          :user="post.user" />
      </div>
      `,
      
        data() {
          return {
            posts: [
              {
                image: 'https://source.unsplash.com/collection/190727/400x400?1',
                title: "Delicious",
                user: "Fadwa"
              },
              {
                image: 'https://source.unsplash.com/collection/190727/400x400?2',
                title: "Tasty",
                user: "Grant"
              },
              {
                image: 'https://source.unsplash.com/collection/190727/400x400?3',
                title: "Scrumptious",
                user: "Cameron"
              },
              {
                image: 'https://source.unsplash.com/collection/190727/400x400?4',
                title: "Delectible",
                user: "Jenny"
              }
            ]
          }
        },
        
      
      });