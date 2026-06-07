const roles = [
  "Frontend Developer",
  "Backend Developer",
  "UI/UX Designer",
  "Data Analyst",
  "Software Engineer"
];

const userImage = document.querySelector("#userImage");
const userName = document.querySelector("#userName");
const userRole = document.querySelector("#userRole");
const userEmail = document.querySelector("#userEmail");
const userLocation = document.querySelector("#userLocation");
const userPhone = document.querySelector("#userPhone");
let btn = document.querySelector("button");
btn.addEventListener("click", function () {
  fetch("https://randomuser.me/api/")
    .then((raw) => raw.json())
    .then(function (data) {
      userImage.src = `${data.results[0].picture.large}`;
      userName.textContent = data.results[0].name.first+" "+ data.results[0].name.last;
      userRole.textContent = roles[Math.floor(Math.random() * roles.length)];;
      userEmail.textContent = data.results[0].email;
      userLocation.textContent = data.results[0].location.country;
      userPhone.textContent = data.results[0].phone;
    });
});
