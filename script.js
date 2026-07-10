document.getElementById("studentform").addEventListener("submit", function (e) {
    e.preventDefault(); // stop the page from reloading on submit

    const student = {
        name: document.getElementById("name").value,
        studentclass: document.getElementById("studentclass").value,
        rollno: document.getElementById("rollno").value
    };

    fetch("https://laughing-cod-pjrq5rg9ggvpf77xw-3000.app.github.dev/students", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    })
        .then(function (res) {
            return res.text();
        })
        .then(function (data) {
            console.log("Server response:", data);
            alert(data);
        })
        .catch(function (err) {
            console.error("Error sending data:", err);
        });
});