// JavaScript source code
$(function () {

    var $KoncurenceSvom = $('#KoncurenceSvom');
    var $Gymnast = $('#Gymnast');
    var textScroll = 200;

    function handleScroll() {
        var windowTop = $(window).scrollTop();

        if (windowTop < textScroll || windowTop > 1400) {
            if (!$KoncurenceSvom.hasClass('moveRemove')) {
                $KoncurenceSvom.removeClass('moveAdd').addClass('moveRemove');
            }
        }
        if (!(windowTop < textScroll || windowTop > 1400)) {
            if (!$KoncurenceSvom.hasClass('moveAdd')) {
                $KoncurenceSvom.removeClass('moveRemove').addClass('moveAdd');
            }
        }
        if (windowTop < 1400) {
            if (!$Gymnast.hasClass('moveRemove')) {
                $Gymnast.removeClass('moveAdd').addClass('moveRemove');
            }
        }
        if (!(windowTop < 1400)) {
            if (!$Gymnast.hasClass('moveAdd')) {
                $Gymnast.removeClass('moveRemove').addClass('moveAdd');
            }
        }
    }

    $(window).on('scroll', handleScroll);
    // set initial state on load
    handleScroll();

});


let id;
function listener(ID) {
    id = ID;
    // initialize visibility
    updateDisplay(ID);
    // resize listener
    window.addEventListener("resize", updateDisplay);
}

function updateDisplay() {
    console.log(id.childNodes[9].classList.contains("change"));
    if (id && !id.childNodes[9].classList.contains("change")) {
        if (window.innerWidth < 1000) {
            id.childNodes[1].style.display = "none";
            id.childNodes[3].style.display = "none";
            id.childNodes[5].style.display = "none";
            id.childNodes[7].style.display = "none";
            id.childNodes[9].style.display = "inline-block";

        }
        else {
            id.childNodes[1].style.display = "inline-block";
            id.childNodes[3].style.display = "inline-block";
            id.childNodes[5].style.display = "inline-block";
            id.childNodes[7].style.display = "inline-block";
            id.childNodes[9].style.display = "none";

            

        }
    }
    
    else if (!id.childNodes[9].classList.contains("change")) {
        
        id.classList.toggle("topnav");
        id.classList.toggle("sidebar");
        id.childNodes[9].classList.toggle("change");
    }
}

function myFunction(x) {
    let Nav = x.parentNode;
    Nav.classList.toggle("topnav");
    Nav.classList.toggle("sidebar"); 
    x.classList.toggle("change"); 
    if (x.classList.contains("change")) {
        Nav.style.paddingTop = "5px";
        Nav.childNodes[1].style.display = "inline-block";
        Nav.childNodes[3].style.display = "inline-block";
        Nav.childNodes[5].style.display = "inline-block";
        Nav.childNodes[7].style.display = "inline-block";
    }
    else if (!x.classList.contains("change"))
    {
        console.log(x.classList.contains("change"));
        Nav.childNodes[1].style.display = "none";
        Nav.childNodes[3].style.display = "none";
        Nav.childNodes[5].style.display = "none";
        Nav.childNodes[7].style.display = "none";
    }
}