console.log("JS working");
const daysSlider = document.getElementById("days");
const daysValue = document.getElementById("daysValue");

daysSlider.addEventListener("input", function () {
    daysValue.textContent = "Days: " + daysSlider.value;
});

document.getElementById("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let gender = document.querySelector('input[name="gender"]:checked');

    if (name === "" || email === "" || !gender) {
        alert("Please fill in all fields!");
    } else {
        alert("Booking Successful! 🎉");
    }
});