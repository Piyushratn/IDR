// Simple confirmation for assignment requirement

console.log("IDR Website Loaded Successfully");

// Contact form interaction
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thank you! Your interest has been registered.");
});