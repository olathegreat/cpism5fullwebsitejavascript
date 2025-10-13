// alert("connected");

var smallScreenMenuIcons = document.querySelector(".small-screen-menu-icons");
var navDisplayToggle = false;
var smallScreenMenu = document.querySelector(".small-screen-menu");
var hamburgerIcon = document.querySelector(".hamburger-icon");
var closeIcon = document.querySelector(".close-icon");
var swimmingPopup = document.querySelector(".swimming-popup");
var swimmingPoolHighlight = document.querySelector(".swimmingpoolhighlight");
var popupcloseIcon = document.querySelector(".popup-close-icon");
var swimHighlightYoutube = document.querySelector(".swim-highlight-youtube");
var swimmingLessonsHighlight = document.querySelector(".swimminglessonshighlight");
var swimmingParentHighlight = document.querySelector(".swimmingparenthighlight");



closeIcon.style.display = "none";
smallScreenMenu.style.display = "none";
smallScreenMenuIcons.addEventListener("click", function () { 
    navDisplayToggle = !navDisplayToggle;
    
    if (navDisplayToggle === true) {

        smallScreenMenu.style.display = "flex"; 
        closeIcon.style.display = "block";
        hamburgerIcon.style.display = "none";
        
    }else{
        smallScreenMenu.style.display = "none"; 
        closeIcon.style.display = "none";
        hamburgerIcon.style.display = "block";
    }

})


swimmingPopup.style.display = "none";
swimmingPoolHighlight.addEventListener("click", function () {
    swimmingPopup.style.display = "flex";
    swimHighlightYoutube.src = "https://www.youtube.com/embed/aE-B5bWW6cc?si=JJZIyQAeQijnFas3";
    swimHighlightYoutube.title = "Swimming pool"
    

})

swimmingLessonsHighlight.addEventListener("click", function () {
    swimmingPopup.style.display = "flex";
    swimHighlightYoutube.src = "https://www.youtube.com/embed/gh5mAtmeR3Y?si=Ei1JqVQLbcrWi7AA";
    swimHighlightYoutube.title = "Swimming Lessons"
})

swimmingParentHighlight.addEventListener("click", function () {
    swimmingPopup.style.display = "flex";
    swimHighlightYoutube.src = "https://www.youtube.com/embed/k9cOlZJynyQ?si=kSzH3UDw1NxuNPLO";
    swimHighlightYoutube.title = "Swimming for Parents"
})
 popupcloseIcon.addEventListener("click", function () {
     swimmingPopup.style.display = "none";
     
})


// where comments is being fetched

var arrayOfComments = [];

var testimonialName = document.querySelector(".testimonial-name");
var testimonialImg = document.querySelector(".testimonial-img");
var testimonialText = document.querySelector(".testimonial-content");

fetch("https://dummyjson.com/comments")
      .then(res => res.json())
      .then(data => {

          console.log(data);
          arrayOfComments = data.comments;
          console.log(arrayOfComments);


        
      }).catch(err => console.error("Error:", err));



