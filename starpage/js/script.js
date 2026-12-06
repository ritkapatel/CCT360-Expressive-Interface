const stars = document.querySelectorAll(".star");

for (let i = 0; i < stars.length; i++) {
  const starbtn = stars[i];

  const x = Math.random() * (window.innerWidth - starbtn.offsetWidth);
  const y = Math.random() * (window.innerHeight - starbtn.offsetHeight);

  starbtn.style.left = x + "px";
  starbtn.style.top = y + "px";
}

message = document.getElementById("revealquote");
wish = document.getElementById("addwish");
counter = 0;
newstardisplay = document.getElementById("newstar");
wishsent = document.getElementById("sentwish");
final = document.getElementById("ending");
let text = "";

function show() {

    if (counter >= 5)
        return;

  message.style.visibility = "visible";

  randomtext = [
    '"I wish for happiness and success!"',
    '"I wish I was rich"',
    '"I wish I was famous"',
    '"I wish I was someone else"',
    '"I wish I was stable"',
    '"I wish I was prettier"',
    '"I wish to travel the world"',
    '"I wish it was Saturday already"',
    '"I wish everyone is happy and achieves their dreams"',
    '"I wish I had better friends"',
    '"I wish I was young again"',
    '"I wish I was living in Italy"', '"I wish I could go back to yesterday"',
    '"I wish that I succeed"',
  ];

  const getrandom = Math.floor(Math.random() * randomtext.length);
  const displaymsg = randomtext[getrandom];

  document.getElementById("randommsg").innerHTML = displaymsg;

  counter += 1;

  if (counter == 5) {
    message.style.visibility = "hidden";
    wish.style.visibility = "visible";
  }
}

function float() {
    text = document.getElementById("wish").value;

    if (text !== ""){
      wish.classList.add("float");
      newstardisplay.style.visibility = "visible";
      wishsent.style.visibility = "visible";
      wishsent.classList.add("fadein");
    }
}

function yourwish(){
    wishsent.style.visibility = "hidden";
    message.style.visibility = "visible";
    document.getElementById("randommsg").innerHTML = '"' + text + '"';
    final.style.visibility = "visible";
    final.classList.add("fadein");
}

document.getElementById("restart").addEventListener("click", function () {
  window.location.href = "../homepage/index.html";
});
