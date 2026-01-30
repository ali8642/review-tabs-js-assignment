const roles = [
  {
    name: "Tom",
    src: "./images/tom.jpg",
    designation: "Customer Care Support",
    info: "I called Support expecting a robot, but I got Tom. He looked exactly like this picture—serious, slightly stressed, and wearing sunglasses indoors for some reason. He handled my technical bug like a pro-level mouse trap, and even though I heard some crashing sounds in the background, my issue was fixed in seconds!",
  },
  {
    name: "Jerry",
    src: "./images/jerry.jpg",
    designation: "The Senior Quality Assurance (QA) Engineer",
    info: "I submitted my code for review and was terrified, but then I met Jerry. He just sat there with his sunglasses on, reading through my thousands of lines of JavaScript like it was a comic book. He pointed out one tiny missing semicolon that would have crashed the whole site, gave me a wink, and went back to his nap. Total legend.",
  },
  {
    name: "We Bare Bears",
    src: "./images/bears.jpg",
    designation: "The 'We Bare Bears' Dev Team",
    info: "I hired this team to build my app, and it was a wild ride. Grizz (the brown one) spent the whole time trying to 'network' and get us followers, Panda was busy perfecting the UI filters to make sure everyone looked good, and Ice Bear... well, Ice Bear just sat in the corner and silently coded the entire backend in his sleep. 10/10, would trust them with my life and my database.",
  },
];

const display = document.querySelector(".display");
const right = document.getElementById("right");
const left = document.getElementById("left");

function celebrate() {
  confetti({
    particleCount: 300,
    spread: 170,
    origin: { y: 0.6 },
  });
}

let index = 0;

function showcase() {
  const role = roles[index];

  const displayContent = `
            <div class="imgDiv">
                <img src=${role.src} alt="" width="136px">
            </div>
            <h2>${role.name}</h2>
            <h4>${role.designation}</h4>
            <p>${role.info}</p>
            `;

  display.innerHTML = displayContent;
}

const len = roles.length;

function next() {
  if (index < len && index != len - 1) {
    index++;
  } else if (index == len - 1) {
    index = 0;
  }
  showcase();
}

function previous() {
  if (index > 0) {
    index--;
  } else if (index == 0) {
    index += len - 1;
  }
  showcase();
}

const surprise = document.getElementById("surprise");
surprise.addEventListener("click", celebrate);
right.addEventListener("click", next);
left.addEventListener("click", previous);
showcase();
