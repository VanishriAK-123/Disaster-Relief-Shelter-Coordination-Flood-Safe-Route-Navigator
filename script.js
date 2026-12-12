// 1. Emergency Help Button
function showEmergency() {
    alert("Emergency Help System Activated! For emergency assistance in India, call 112.");
}


// 2. Website Feature Navigation
function openFeature(feature) {

    if (feature === 'Crisis Map') {
        document.getElementById('crisis-map').scrollIntoView({
            behavior: 'smooth'
        });
    }

    else if (feature === 'Report Hazard') {
        document.getElementById('report-hazard').scrollIntoView({
            behavior: 'smooth'
        });
    }
    else if (feature === 'Safe Route') {
    document.getElementById('safe-route').scrollIntoView({
        behavior: 'smooth'
    });
    }

    else if (feature === 'Relief Shelters') {
        document.getElementById('shelters').scrollIntoView({
            behavior: 'smooth'
        });
    }
}


// 3. Interactive Crisis Map
var map = L.map('map').setView([15.3647, 75.1240], 13);


// 4. Display OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);


// 5. Add Relief Shelter Location
L.marker([15.3647, 75.1240])
    .addTo(map)
    .bindPopup('Community Relief Centre - 35 Available Beds');


// 6. Add Flood-Affected Area
L.circle([15.3700, 75.1300], {
    color: 'red',
    fillColor: '#ff0000',
    fillOpacity: 0.4,
    radius: 300
})
.addTo(map)
.bindPopup('Flood-Affected Area');


// 7. Add Safe Zone
L.marker([15.3550, 75.1150])
    .addTo(map)
    .bindPopup('Sample Safe Zone');
    // Report Hazard Form
const hazardForm = document.getElementById("hazardForm");

if (hazardForm) {

    hazardForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Collect form details
        const category = document.getElementById("category").value;
        const severity = document.getElementById("severity").value;
        const location = document.getElementById("location").value;
        const description = document.getElementById("description").value;

        // Create report
        const report = {
            category: category,
            severity: severity,
            location: location,
            description: description,
            status: "Pending Verification"
        };

        // Save report in browser
        let reports = JSON.parse(localStorage.getItem("hazardReports")) || [];

        reports.push(report);

        localStorage.setItem("hazardReports", JSON.stringify(reports));

        // Display confirmation
        document.getElementById("reportResult").textContent =
            "Hazard report submitted successfully! Status: Pending Verification.";

        // Clear form
        hazardForm.reset();

        // Display saved reports
        displayReports();
    });
}


// Display submitted reports
function displayReports() {

    const result = document.getElementById("reportResult");

    if (!result) return;

    let reports = JSON.parse(localStorage.getItem("hazardReports")) || [];

    result.innerHTML = "";

    reports.forEach(function(report, index) {

        const card = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = report.category;

        const details = document.createElement("p");
        details.textContent =
            "Severity: " + report.severity +
            " | Location: " + report.location +
            " | Description: " + report.description;

        const status = document.createElement("p");
        status.textContent = "Status: " + report.status;

        const verifyButton = document.createElement("button");
        verifyButton.textContent = "Admin Verify";

        verifyButton.addEventListener("click", function() {

            reports[index].status = "Verified";

            localStorage.setItem("hazardReports", JSON.stringify(reports));

            displayReports();
        });

        card.appendChild(heading);
        card.appendChild(details);
        card.appendChild(status);

        if (report.status === "Pending Verification") {
            card.appendChild(verifyButton);
        }

        result.appendChild(card);
    });
}

// Load previously saved reports
displayReports();
// Safe Route Finder
function findSafeRoute() {

    const location = document.getElementById("userLocation").value.trim();
    const result = document.getElementById("routeResult");

    if (location === "") {
        result.textContent = "Please enter your location.";
        return;
    }

    if (typeof map === "undefined") {
        result.textContent = "Map is not available.";
        return;
    }

    result.textContent = "Showing sample route from Hubballi to the relief shelter.";

    if (window.routeControl) {
        map.removeControl(window.routeControl);
    }

    window.routeControl = L.Routing.control({
        waypoints: [
            L.latLng(15.3550, 75.1150),
            L.latLng(15.3647, 75.1240)
        ],
        routeWhileDragging: false,
        show: true
    }).addTo(map);

    document.getElementById("crisis-map").scrollIntoView({
        behavior: "smooth"
    });
}
// Admin Dashboard
/* Admin Dashboard Design */

.admin-section {
    padding: 40px 20px;
    text-align: center;
    background: #eef5f8;
}

#adminReports {
    max-width: 750px;
    margin: 25px auto;
}

.admin-card {
    background: white;
    padding: 20px;
    margin: 15px 0;
    border-radius: 12px;
    text-align: left;
    box-shadow: 0 3px 10px rgba(0,0,0,0.10);
    border-left: 5px solid #087e8b;
}

.admin-card h3 {
    color: #123b5d;
    margin-bottom: 12px;
}

.admin-card p {
    margin: 8px 0;
    color: #333;
}

.admin-card button {
    background: #087e8b;
    color: white;
    border: none;
    padding: 10px 18px;
    border-radius: 6px;
    cursor: pointer;
    margin-top: 10px;
}

.admin-card button:hover {
    background: #065c66;
}

.status-pending {
    color: #b7791f;
    font-weight: bold;
}

.status-verified {
    color: #16803c;
    font-weight: bold;
}
    
