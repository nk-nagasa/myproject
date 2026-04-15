$(function(){

    // COMME ハンバーガーメニュー
    $('#menu-btn').on('click', function() {$('#mobile-menu').slideToggle(300);});
    $('#mobile-menu a').on('click', function() {$('#mobile-menu').slideUp(300);});

    // COMME スクロールイベント
    $(window).on('scroll load', function() {
        $('.reveal').each(function() {
            const targetPos = $(this).offset().top;
            const scrollPos = $(window).scrollTop();
            const windowHeight = $(window).height();
            
            // COMME 画面の8割くらいまでスクロールしたら発火
            if (scrollPos > targetPos - windowHeight + 100) {$(this).addClass('active');}
        });
    });

    // COMME タイピングアニメーション
    const texts = ["Katsunori Takaya", "Full Stack Developer.", "Laravel & React Expert.", "Problem Solver Since 2009."];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentText = texts[textIndex];
        const $target = $('#typing-text');
        
        if (isDeleting) {
            $target.text(currentText.substring(0, charIndex - 1));
            charIndex--;
        } else {
            $target.text(currentText.substring(0, charIndex + 1));
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 150;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000; // 出し切った後の待機
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500;
        }
        setTimeout(type, typeSpeed);
    }
    type();


    // COMME アコーディオン
    $('.accordion-btn').on('click', function() {
        const content = $(this).next('.accordion-content');
        const arrow = $(this).find('span:last-child');

        // 他のアコーディオンを閉じる（1つずつ見せたい場合）
        $('.accordion-content').not(content).slideUp();
        $('.accordion-btn').find('span:last-child').not(arrow).removeClass('rotate-180');

        // クリックした要素を開閉
        content.slideToggle(300);
        arrow.toggleClass('rotate-180');
    });


    // COMME スムーススクロール
    $('a[href^="#"]').on('click', function() {
        let speed = 500;
        let href = $(this).attr("href");
        let target = $(href == "#" || href == "" ? 'html' : href);
        let position = target.offset().top - 80; // ヘッダー分調整
        $("html, body").animate({scrollTop: position}, speed, "swing");
        return false;
    });

    // COMME 横スクロールアニメーション
    const $slider = $('#skill-slider');
    let isDown = false;
    let startX;
    let scrollLeft;

    $slider.on('mousedown', function(e) {
        isDown = true;
        // COMME 'cursor-grabbing' クラスを付与（これでテキスト選択も禁止される）
        $slider.addClass('active').addClass('cursor-grabbing');
        startX = e.pageX - $slider.offset().left;
        scrollLeft = $slider.scrollLeft();
    });

    // COMME マウスが離れたとき・上げたとき
    $slider.on('mouseleave mouseup', function() {
        isDown = false;
        $slider.removeClass('active').removeClass('cursor-grabbing');
    });

    // COMME マウスを動かしているとき
    $slider.on('mousemove', function(e) {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - $slider.offset().left;
        const walk = (x - startX) * 2; // スクロール倍率
        $slider.scrollLeft(scrollLeft - walk);
    });

    // COMME クリックしたらトップへ戻る
    const topBtn = $('#page-top');

    $(window).on('scroll', function() {
        if ($(this).scrollTop() > 300) { // 300pxスクロールしたら
            topBtn.fadeIn();
        } else {
            topBtn.fadeOut();
        }
    });

    topBtn.on('click', function() {
        $('body,html').animate({
            scrollTop: 0
        }, 500);
        return false;
    });

});

