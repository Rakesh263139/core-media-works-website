document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const lead = {
    name: document.getElementById("name").value,
    service: document.getElementById("service").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    status: "Pending"
  };

  let leads = JSON.parse(localStorage.getItem("leads")) || [];
  leads.push(lead);
  localStorage.setItem("leads", JSON.stringify(leads));

  alert("Your request has been saved!");
  this.reset();
});


let leads = JSON.parse(localStorage.getItem("leads")) || [];
leads.push({
  name: "Rakesh Upreti",
  service: "Web Development",
  status: "Pending"
});
localStorage.setItem("leads", JSON.stringify(leads));



firebase.auth().onAuthStateChanged(function(user) {
  if (!user) {
    window.location.href = "/main_page/signup_login/login.html";
  }
});
