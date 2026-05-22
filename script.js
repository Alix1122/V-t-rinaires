// Nav shadow on scroll
window.addEventListener("scroll", () => {
    document
        .getElementById("mainNav")
        .classList.toggle("scrolled", window.scrollY > 30);
});

// Scroll reveal
const reveals = document.querySelectorAll(".reveal");
const io = new IntersectionObserver(
    (entries) => {
        entries.forEach((e, i) => {
            if (e.isIntersecting) {
                setTimeout(() => e.target.classList.add("visible"), i * 80);
            }
        });
    },
    { threshold: 0.12 },
);
reveals.forEach((r) => io.observe(r));

// Form submit
function handleSubmit() {
    const fname = document.getElementById("fname").value.trim();
    const phone = document.getElementById("phone").value.trim();
    if (!fname || !phone) {
        alert("Veuillez remplir au moins votre prénom et votre téléphone.");
        return;
    }
    const toast = document.getElementById("toast");
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 4000);
    document.getElementById("fname").value = "";
    document.getElementById("lname").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("animal").value = "";
    document.getElementById("msg").value = "";
}
