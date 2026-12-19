const messages = [
  {
    name: "Jashan ❤️",
    text: `Happiest Birthday Abby🎂🎉 Remember you are awsome,kind, beautiful and dedicated person..❤️ May your special day be filled with happiness, laughter, endless blessings, and everything your heart wishes for. Keep shining, keep smiling, and may this year bring you countless beautiful moments. Lots of love! 🎂💜✨`,
    from: "From Jashan"
  },
  {
    name: "Taibii ❤️",
    text: `Happy birthday abbyy may u have many many more stay blessed and happy maybe I don't know you personally but I know u are such a great soul and I am happy to meet you I hope we become some good friends enjoy your day and party hard ❤❤`,
    from: "From Taibii"
  },
  {
    name: "Sun ❤️",
    text: `Happy birthday abby… may you live long and your all wishes come true… Have a great birthday ahead and hope your journey from here sees only good things. God bless 🎂🎊`,
    from: "From Sun"
  },
  {
    name: "Ella 🎀",
    text: `Happiest birthdayyy girl!! 😭💗 I hope you have the best day ever. I genuinely wish you so much happiness, love and all the good things in life. May this year bring you everything you've been hoping for and more. I'm really glad I got to know you, and I hope we make lots more memories together. Stay happy, stay blessed and never change. Love youuu, enjoy your dayyyy!!🥹🎀

I'm so blessed to got to know you i love you`,
    from: "From Ella"
  },
  {
    name: "Manzil ❤️",
    text: `ABBYYY!!! mammmii. happy birthday🎉🎉🎂🎂 i hope ur day is filled with lots of love, cake🎂 and wishesss. today i want to tell you that how much grateful i am that i met u😋😊. i might not have started the year with you,but im so damn happy that i get to end it with u🥰🤩 and i want to keep u in my life for a long time. i hope i get to celebrate and wish u many more birthdays❤ ur so nice and humble. i hope this year brings u many more and better opportunities🙏🥰 may this year be kind and gentle to you😊😇 take care of yourself mammi, rest well and stay hydrated🥰🙏i love u so so much and i hope you know that💜❤ once again happy birthday🥳🎂🎉 mwwwaahhh💖💋💋`,
    from: "From Manzil"
  },
    {
    name: "Zainii 🤍",
    text: `Happy Birthday, Abby baby y! 🎉 I'm so glad that the twitter brought us together hehehehe. Even though we've never met in person, you've become someone I genuinely look forward to talking to babeee. I hope your day is full of laughter, and everything you've been wishing for. Thank you for being such a kind and wonderful friend sisieeeeee.. Wishing you a year of happiness and success😽🤍`,
    from: "From Zainii"
  },
  {
    name: "Noor 💗",
    text: `Happiest Birthday Abby 🎂💜✨

Hope you have a really good day, and an amazing year ahead. Wishing you lots of happiness, good health, and all the good things you deserve.

Thanks for all you do for the fandom, we all really appreciate it a lot 💗

Enjoy your day to the fullest!!`,
    from: "From Noor"
  }
];

let currentIndex = 0;
let candleBlown = false;
let isPopping = false;

function changeScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");
}

function showCake() {
  changeScreen("cakeScreen");
}

function blowCandle() {
  if (candleBlown) return;

  candleBlown = true;

  document.getElementById("flame").classList.add("off");
  document.getElementById("smoke").style.display = "block";
  document.getElementById("blowBtn").style.display = "none";
  document.getElementById("cakeHint").innerText =
    "Your wish has been made, Abby! ❤️";

  setTimeout(() => {
    changeScreen("balloonScreen");
    showBalloon();
  }, 1800);
}

function showBalloon() {
  if (currentIndex >= messages.length) {
    changeScreen("finalScreen");
    return;
  }

  isPopping = false;

  document.getElementById("counter").innerText =
    "Balloon " + (currentIndex + 1) + " of " + messages.length;

  document.getElementById("balloonInstruction").innerText =
    "Pop this balloon to open your birthday wish! ❤️";

  const stage = document.getElementById("balloonStage");
  stage.innerHTML = "";

  const balloon = document.createElement("div");
  balloon.className = "balloon";
  balloon.innerHTML = `
    <span>♥</span>
    <div class="balloon-string"></div>
  `;

  balloon.addEventListener("click", popBalloon);
  stage.appendChild(balloon);
}

function popBalloon() {
  if (isPopping || currentIndex >= messages.length) return;

  isPopping = true;

  const balloon = document.querySelector("#balloonStage .balloon");
  if (!balloon) {
    isPopping = false;
    return;
  }

  balloon.classList.add("pop");

  setTimeout(() => {
    document.getElementById("sender").innerText =
      messages[currentIndex].name;

    document.getElementById("message").innerText =
      messages[currentIndex].text;

    document.getElementById("signature").innerText =
      messages[currentIndex].from;

    document.getElementById("popup").style.display = "flex";
  }, 350);
}

function nextBalloon() {
  document.getElementById("popup").style.display = "none";

  currentIndex++;

  if (currentIndex < messages.length) {
    showBalloon();
  } else {
    changeScreen("finalScreen");
  }
}
