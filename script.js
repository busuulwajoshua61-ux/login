const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

registerBtn.addEventListener('click', ()=>{
    container.classList.add("active");
});
loginBtn.addEventListener('click', ()=>{
    container.classList.remove("active");
});




const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function(e){
    e.preventDefault();

    const name = signupForm.querySelector("input[type='text']").value;
    const email = signupForm.querySelector("input[type='email']").value;
    const password = signupForm.querySelector("input[type='password']").value;

    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Password:", password);

    alert("Signup Successful!");


    signupForm.reset();
});




// Get the form
const signInForm = document.getElementById("signInForm");

signInForm.addEventListener("submit", function(e) {
    e.preventDefault(); // Prevent page reload

    const email = signInForm.querySelector("input[name='email']").value;
    const password = signInForm.querySelector("input[name='password']").value;

    // Example: check with dummy credentials
    const demoUser = {
        email: "test@example.com",
        password: "123456"
    };

    if(email === demoUser.email && password === demoUser.password) {
        alert("Login Successful!");
        // You can redirect: window.location.href = "dashboard.html";
    } else {
        alert("Incorrect Email or Password!");
    }
});