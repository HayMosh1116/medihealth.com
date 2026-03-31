/* HAMBURGER */
const toggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

toggle.onclick = () => {
    navLinks.classList.toggle("active");
};

/* SCROLL */
function scrollToForm() {
    document.getElementById("contact").scrollIntoView({behavior:"smooth"});
}

/* FORM */
function book() {
    let name = document.getElementById("name").value;
    let date = document.getElementById("date").value;
    let issue = document.getElementById("issue").value;

    if(name === "" || date === "" || issue === "") {
        alert("Fill all fields!");
    } else {
        alert("Appointment booked successfully, " + name);
    }
}