function showPage(pageId) {

    let pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.add("hidden");
    });

    document.getElementById(pageId).classList.remove("hidden");
}


function registerStudent(event) {

    event.preventDefault();

    document.getElementById("registerMessage").innerText =
        "Registration successful!";

}


function studentLogin(event) {

    event.preventDefault();

    document.getElementById("loginMessage").innerText =
        "Login successful!";

    setTimeout(function() {
        showPage("dashboard");
    }, 500);

}


function applyInternship(event) {

    event.preventDefault();

    document.getElementById("applicationMessage").innerText =
        "Application submitted successfully!";

}


function adminLogin(event) {

    event.preventDefault();

    let username =
        document.getElementById("adminUsername").value;

    let password =
        document.getElementById("adminPassword").value;

    if (username === "admin" && password === "admin123") {

        document.getElementById("adminMessage").innerText =
            "Admin login successful!";

        setTimeout(function() {
            showPage("adminDashboard");
        }, 500);

    } else {

        document.getElementById("adminMessage").innerText =
            "Invalid username or password.";

    }

}