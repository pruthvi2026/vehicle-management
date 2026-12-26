
document.getElementById("vehicleForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get input values
    const owner = document.getElementById("owner").value;
    const vehicle = document.getElementById("vehicle").value;
    const date = document.getElementById("date").value;
    const entry = document.getElementById("entry").value;
    const exit = document.getElementById("exit").value;

    // Convert entry and exit time
    const entryTime = new Date(date + "T" + entry);
    const exitTime = new Date(date + "T" + exit);

    // Handle overnight parking
    if (exitTime <= entryTime) {
        exitTime.setDate(exitTime.getDate() + 1);
    }

    // Calculate parking duration
    const duration =
        (exitTime - entryTime) / (1000 * 60 * 60);

    // Vehicle hourly rates
    const rates = {
        Bike: 10,
        Car: 20,
        Bus: 30
    };

    // Calculate total charges
    const hours = Math.ceil(duration);
    const total = hours * rates[vehicle];

    // Display result
    document.getElementById("result").innerHTML =
        "<hr>" +
        "Owner Name: " + owner + "<br>" +
        "Vehicle Type: " + vehicle + "<br>" +
        "Entry Date: " + date + "<br>" +
        "Parking Duration: " + duration.toFixed(2) +
        " Hours<br>" +
        "Total Charges: ₹" + total;
});

// Reset result when form is cleared
document.getElementById("vehicleForm")
.addEventListener("reset", function() {
    document.getElementById("result").innerHTML = "";
});
