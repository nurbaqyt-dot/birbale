let mainBlock = document.querySelector(".main-block");
let fullName = document.querySelector(".full-name");
let email = document.querySelector(".email");
let userName = document.querySelector(".user-name");
let btn = document.querySelector(".generate-btn");
let firstContent = document.querySelector(".first-content");
let justText = document.querySelector(".just-text");
let title = document.querySelector(".title");

btn.addEventListener("click", () => {
  firstContent.classList.add("hide");
  mainBlock.classList.add("section-bg");
  title.innerText = `Congrats, ${fullName.value}! Your ticket is ready.`;
  justText.innerText = `We've emailed your ticket to ${email.value} and will send updates in the run up to the event`;
  mainBlock.insertAdjacentHTML(
    "beforeend",
    `
    <div class="flex flex-col gap-5 md:justify-between h-full justify-center">
       <div>
      <div class="flex gap-3 items-start w-[200px]"> 
        <img width="30px" src="assets/images/logo-mark.svg" alt="">
        <div class="flex flex-col ">
          <span class="md:text-2xl font-bold">Coding Conf</span>
          <span class="text-sm">Jan 31, 2025 / Autstin, TX</span>
        </div>
      </div>
    </div>
    <div class="flex items-center gap-2 md:w-[300px]">
      <img class="rounded-xl" width="50px" src="website-log.png" alt="">
      <div class="flex flex-col gap-1">
        <span class="text-lg md:text-2xl">${fullName.value}</span>
        <div class="flex items-center gap-1">
          <img src="assets/images/icon-github.svg" alt="">
          <span>${userName.value}</span>
        </div>
      </div>
    </div>

    </div>
    <p class="rotate-90 ">#01609</p>
    `,
  );
});
