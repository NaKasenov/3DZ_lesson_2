let tabs = document.querySelectorAll(".tab");
let contents = document.querySelectorAll(".tab-content");
let logos = document.querySelectorAll(".logo");

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    document.querySelector(".tab.active").classList.remove("active");
    document.querySelector(".tab-content.active").classList.remove("active");
    document.querySelector(".logo.active").classList.remove("active");

    tab.classList.add("active");
    contents[index].classList.add("active");
    logos[index].classList.add("active");
  });
});
