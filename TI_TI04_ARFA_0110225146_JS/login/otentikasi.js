const submit_btn = document.getElementById("submit");
const toogle = document.getElementById("toggle")

toggle.addEventListener("click", () => {
    const password_inp = document.getElementById("password");
    if (password_inp.type == "password") {
        password_inp.type = "text";
    }
    else
    {
        password_inp.type = "password";
    }
    })

    submit_btn.addEventListener("click", () => {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    if (username == "ahmad2017" && password == "integrity")
    {
        window.location.href = "home.html";
        alert("Login Berhasi");
    }
    else
    {
        alert("Username dan Password Salah!");
    }
})