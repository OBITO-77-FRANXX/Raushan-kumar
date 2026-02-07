
const sections = document.querySelectorAll(".section");
const buttons = document.querySelectorAll("nav button");
let current = 0, scrolling = false;

function go(index, btn) {
    if (index === current || scrolling) return;
    scrolling = true;

    sections[current].classList.remove("active");
    sections[current].style.top = index > current ? "-100%" : "100%";

    sections[index].style.top = "0";
    sections[index].classList.add("active");

    buttons[current].classList.remove("active");
    btn.classList.add("active");

    current = index;
    setTimeout(() => scrolling = false, 900);
}

window.addEventListener("wheel", e => {
    if (scrolling) return;
    if (e.deltaY > 0 && current < sections.length - 1) buttons[current + 1].click();
    else if (e.deltaY < 0 && current > 0) buttons[current - 1].click();
});

let startY = 0;
slider.addEventListener("touchstart", e => startY = e.touches[0].clientY);
slider.addEventListener("touchend", e => {
    let diff = startY - e.changedTouches[0].clientY;
    if (diff > 50 && current < sections.length - 1) buttons[current + 1].click();
    else if (diff < -50 && current > 0) buttons[current - 1].click();
});


function openImage() {
  document.getElementById("fullImage").style.display = "block";
  document.getElementById("overlay").style.display = "block";
}

function closeImage() {
  document.getElementById("fullImage").style.display = "none";
  document.getElementById("overlay").style.display = "none";
}

 var typed = new Typed('#element', {
            strings: ['BCA Student.', 'Web Developer.','Programmer.'],
            typeSpeed: 80,
            backSpeed: 50,
            backDelay: 1000,
            loop: true,
        });

  const projects = [
    {
      title: "Mukesh Kumar Portfolio",
      image: "Pro-1.png",
      link: "https://kumar-mukesh.netlify.app/"
    },
    {
      title: "Raushan Kumar Portfolio",
      image: "Pro-2.png",
      link: "https://raushan-kumar.netlify.app/"
    },
    {
      title: "Himanshu Kumar Portfolio",
      image: "Pro-3.png",
      link: "https://himanshu-kumar70.netlify.app/"
    }
  ];

  let index = 0;

  const img = document.getElementById("projectImage");
  const title = document.getElementById("projectTitle");
  const link = document.getElementById("projectLink");

  function updateProject() {
    img.src = projects[index].image;
    title.innerText = projects[index].title;
    link.href = projects[index].link;
  }

  function nextProject() {
    index = (index + 1) % projects.length;
    updateProject();
  }

  function prevProject() {
    index = (index - 1 + projects.length) % projects.length;
    updateProject();
  }
