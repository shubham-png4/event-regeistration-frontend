function openLogin() {
    document.getElementById("loginModal").style.display = "flex";
}

function openSignup() {
    document.getElementById("signupModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("loginModal").style.display = "none";
    document.getElementById("signupModal").style.display = "none";
}

function switchToSignup() {
    closeModal();
    openSignup();
}

function switchToLogin() {
    closeModal();
    openLogin();
}

function login() {
    let email = document.getElementById("loginEmail").value;
    let pass = document.getElementById("loginPassword").value;

    if(email === "" || pass === "") {
        alert("Fill all fields!");
    } else {
        alert("Login Successful!");
        closeModal();
    }
}

function signup() {
    let name = document.getElementById("signupName").value;
    let email = document.getElementById("signupEmail").value;
    let pass = document.getElementById("signupPassword").value;

    if(name === "" || email === "" || pass === "") {
        alert("Fill all fields!");
    } else {
        alert("Account Created!");
        closeModal();
    }
}