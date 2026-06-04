const elements = document.querySelectorAll(".reveal, .card");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.15 });

elements.forEach(el => observer.observe(el));
document.body.style.overflow = "hidden";

setTimeout(() => {
  document.body.style.overflow = "auto";
}, 3000);
