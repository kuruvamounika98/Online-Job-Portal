
function searchJobs() {
    let searchValue = document
        .getElementById("jobSearch")
        .value.toLowerCase();

    let jobs = document.querySelectorAll(".job-card");

    jobs.forEach(function(job) {
        let jobTitle = job.querySelector("h3")
            .innerText.toLowerCase();

        if (jobTitle.includes(searchValue)) {
            job.style.display = "block";
        } else {
            job.style.display = "none";
        }
    });
}

function applyJob(jobName) {
    alert("You selected " + jobName +
        ". Please login to apply for this job.");
}

function registerUser(event) {
    event.preventDefault();

    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;
    let confirm = document.getElementById("confirmPassword").value;

    if (password !== confirm) {
        alert("Passwords do not match!");
        return;
    }

    alert("Registration Successful! Welcome " + name);

    window.location.href = "login.html";
}

function loginUser(event) {
    event.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    if (email && password) {
        alert("Login form submitted successfully!");
        window.location.href = "index.html";
    }
}
