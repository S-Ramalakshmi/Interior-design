const allButtons = document.querySelectorAll("button");

allButtons.forEach(button => {
    button.addEventListener("mouseenter", () => {
        button.style.transform = "scale(1.05)";
    });

    button.addEventListener("mouseleave", () => {
        button.style.transform = "scale(1)";
    });
});

const data = [

{
title:"Hygge Retreat",
desc:"A cozy and intimate ambiance that envelops you in warmth, featuring plush textures and layered lighting.",
img:"proj1.jpg",
link:"details.html"
},

{
title:"Modern Living",
desc:"Clean lines and elegant furnishings create a sophisticated atmosphere with modern aesthetics.",
img:"proj2.jpg",
link:"details1.html"
},

{
title:"Luxury Space",
desc:"Premium materials and stunning decor create an environment filled with comfort and luxury.",
img:"heroimage.jpg",
link:"details2.html"

}

];

let index = 0;

const title = document.getElementById("title");
const desc = document.getElementById("desc");
const img = document.getElementById("slideImg");
const view = document.getElementById("viewBtn");
const content = document.querySelector(".content");
const image = document.querySelector(".image-container");

function updateSlide(){

    content.classList.add("hide");
    image.classList.add("hide");

    setTimeout(()=>{

        title.innerText = data[index].title;
        desc.innerText = data[index].desc;
        img.src = data[index].img;
        view.href = data[index].link;
        content.classList.remove("hide");
        image.classList.remove("hide");

    },400);

}

document.getElementById("next").addEventListener("click",()=>{

    index++;

    if(index >= data.length){
        index = 0;
    }

    updateSlide();

});


document.getElementById("prev")
.addEventListener("click",()=>{

    index--;

    if(index < 0){
        index = data.length - 1;
    }

    updateSlide();

});


const wrapper=document.querySelector(".testimonial-wrapper");

const track=document.querySelector(".cards-track");

window.addEventListener("scroll",()=>{

const rect=wrapper.getBoundingClientRect();

const scrollProgress=
-window.scrollY + wrapper.offsetTop;

const maxScroll=
wrapper.offsetHeight-window.innerHeight;

const percentage=
(window.scrollY-wrapper.offsetTop)/maxScroll;

const maxTranslate=
track.scrollWidth-window.innerWidth+500;

const move=
percentage*maxTranslate;

track.style.transform=
`translateX(${-move}px)`;

});

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector("nav ul");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });

  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
    });
  });
}

// Disable horizontal testimonial scroll on mobile
function handleTestimonialScroll() {
  const wrapper = document.querySelector(".testimonial-wrapper");
  const track = document.querySelector(".cards-track");
  if (!wrapper || !track) return;

  if (window.innerWidth <= 992) {
    track.style.transform = "none";
    window.removeEventListener("scroll", testimonialScrollHandler);
  }
}

const testimonialScrollHandler = () => {
  if (window.innerWidth <= 992) return;
  const wrapper = document.querySelector(".testimonial-wrapper");
  const track = document.querySelector(".cards-track");
  if (!wrapper || !track) return;
  const maxScroll = wrapper.offsetHeight - window.innerHeight;
  const percentage = (window.scrollY - wrapper.offsetTop) / maxScroll;
  const maxTranslate = track.scrollWidth - window.innerWidth + 500;
  track.style.transform = `translateX(${-percentage * maxTranslate}px)`;
};

window.removeEventListener("scroll", () => {});
window.addEventListener("scroll", testimonialScrollHandler);
window.addEventListener("resize", handleTestimonialScroll);
handleTestimonialScroll();

