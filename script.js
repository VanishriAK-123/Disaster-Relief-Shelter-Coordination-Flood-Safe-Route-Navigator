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
let shelters = JSON.parse(localStorage.getItem("shelters")) || [];

const shelterForm = document.getElementById("shelterForm");

if (shelterForm) {
    shelterForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("shelterName").value;
        let location = document.getElementById("shelterLocation").value;

        let total = Number(document.getElementById("totalBeds").value);
        let occupied = Number(document.getElementById("occupiedBeds").value);

        let food = Number(document.getElementById("foodStock").value);
        let medical = Number(document.getElementById("medicalStock").value);

        if (total <= 0 || occupied < 0 || occupied > total ||
            food < 0 || medical < 0) {
            alert("Please enter valid shelter details.");
            return;
        }

        let shelter = {
            name: name,
            location: location,
            totalBeds: total,
            availableBeds: total - occupied,
            food: food,
            medical: medical
        };

        shelters.push(shelter);
        localStorage.setItem("shelters", JSON.stringify(shelters));

        displayShelters();

        shelterForm.reset();
    });
}

function displayShelters() {
    const shelterList = document.getElementById("shelterList");

    if (!shelterList) {
        return;
    }

    shelterList.textContent = "";

    if (shelters.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "No shelters have been added yet.";
        shelterList.appendChild(emptyMessage);
    }

    shelters.forEach(function(shelter, index) {
        const card = document.createElement("article");
        card.className = "shelter-card";

        const heading = document.createElement("h3");
        heading.textContent = shelter.name;
        card.appendChild(heading);

        [
            "Location: " + shelter.location,
            "Total Beds: " + shelter.totalBeds,
            "Available Beds: " + shelter.availableBeds,
            "Food Stock: " + shelter.food,
            "Medical Supplies: " + shelter.medical
        ].forEach(function(detail) {
            const paragraph = document.createElement("p");
            paragraph.textContent = detail;
            card.appendChild(paragraph);
        });

        const updateButton = document.createElement("button");
        updateButton.type = "button";
        updateButton.textContent = "Update";
        updateButton.addEventListener("click", function() {
            updateShelter(index);
        });
        card.appendChild(updateButton);

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", function() {
            deleteShelter(index);
        });
        card.appendChild(deleteButton);

        shelterList.appendChild(card);
    });

    updateShelterDashboard();
    displaySheltersOnMap();
}

function searchShelters() {
    const query = document.getElementById("searchLocation").value.trim().toLowerCase();
    const searchResults = document.getElementById("searchResults");

    searchResults.textContent = "";

    if (!query) {
        searchResults.textContent = "Enter a location to search for shelters.";
        return;
    }

    const matches = shelters.filter(function(shelter) {
        return String(shelter.location || "").toLowerCase().includes(query);
    });

    if (matches.length === 0) {
        searchResults.textContent = "No shelters found for that location.";
        return;
    }

    matches.forEach(function(shelter) {
        const card = document.createElement("article");
        card.className = "shelter-search-card";

        const heading = document.createElement("h3");
        heading.textContent = shelter.name;
        card.appendChild(heading);

        [
            "Location: " + shelter.location,
            "Available Beds: " + shelter.availableBeds,
            "Food Stock: " + shelter.food,
            "Medical Supplies: " + shelter.medical
        ].forEach(function(detail) {
            const paragraph = document.createElement("p");
            paragraph.textContent = detail;
            card.appendChild(paragraph);
        });

        searchResults.appendChild(card);
    });
}

function deleteShelter(index) {

    let confirmDelete = confirm(
        "Are you sure you want to delete this shelter?"
    );

    if (confirmDelete) {

        shelters.splice(index, 1);

        localStorage.setItem(
            "shelters",
            JSON.stringify(shelters)
        );

        displayShelters();

        alert("Shelter deleted successfully!");
    }
}function updateShelter(index) {

    let shelter = shelters[index];

    let newName = prompt(
        "Enter new shelter name:",
        shelter.name
    );

    if (newName === null || newName.trim() === "") {
        return;
    }

    let newLocation = prompt(
        "Enter new location:",
        shelter.location
    );

    if (newLocation === null || newLocation.trim() === "") {
        return;
    }

    shelter.name = newName.trim();
    shelter.location = newLocation.trim();

    localStorage.setItem(
        "shelters",
        JSON.stringify(shelters)
    );

    displayShelters();
    updateEmergencyDashboard();
    displaySheltersOnMap();

    alert("Shelter updated successfully!");
}// Load saved hazard reports
let hazardReports = JSON.parse(
    localStorage.getItem("hazardReports")
) || [];

// Display reports
function displayHazards() {

    let output = "";

    hazardReports.forEach(function(report, index) {

        output += `
        <div class="hazard-card">

            <h3>${report.hazard}</h3>

            <p>Location: ${report.location}</p>

            <p>Severity: ${report.severity}</p>

            <p>Status: ${report.status}</p>

            <button onclick="verifyHazard(${index})">
                Verify
            </button>

            <button onclick="rejectHazard(${index})">
                Reject
            </button>

        </div>
        `;
    });

    document.getElementById("hazardList").innerHTML = output;
}

// Verify report
function verifyHazard(index) {

    hazardReports[index].status = "Verified";

    saveHazards();
    displayHazardsOnMap();

    alert("Hazard report verified!");
}

// Reject report
function rejectHazard(index) {

    hazardReports[index].status = "Rejected";

    saveHazards();

    alert("Hazard report rejected!");
}

// Save reports
function saveHazards() {

    localStorage.setItem(
        "hazardReports",
        JSON.stringify(hazardReports)
    );

    displayHazards();
updateEmergencyDashboard();
}
// Add additional emergency locations to the map initialized above.
let hubballiMarker = L.marker([15.3647, 75.1240])
    .addTo(map);

hubballiMarker.bindPopup(
    "Hubballi - Disaster Relief Area"
);// Mark flooded road
L.circleMarker([15.3700, 75.1200], {
    radius: 10,
    color: "red",
    fillColor: "red",
    fillOpacity: 0.8
}).addTo(map)
.bindPopup("Flooded Road - Hubballi");

// Mark blocked bridge
L.circleMarker([15.3600, 75.1300], {
    radius: 10,
    color: "orange",
    fillColor: "orange",
    fillOpacity: 0.8
}).addTo(map)
.bindPopup("Blocked Bridge - Hubballi");

// Mark relief shelter
L.marker([15.3650, 75.1150])
.addTo(map)
.bindPopup("Relief Shelter - Hubballi");
// Display route between two locations

// Starting locations
const locations = {
    hubballi: [15.3647, 75.1240],
    gadag: [15.4290, 75.6290]
};

// Relief shelters
const destinations = {
    shelter1: [15.3650, 75.1150],
    shelter2: [15.3700, 75.1300]
};

// Store route control
let routeControl = null;

// Find route button
document.getElementById("findRoute")
.addEventListener("click", function() {

    let start = document.getElementById("startLocation").value;

    let destination = document.getElementById("destination").value;

    if (routeControl) {
        map.removeControl(routeControl);
    }

    routeControl = L.Routing.control({

        waypoints: [
            L.latLng(...locations[start]),
            L.latLng(...destinations[destination])
        ],

        addWaypoints: false,

        routeWhileDragging: false

    }).addTo(map);

    document.getElementById("routeMessage").innerText =
        "Finding route...";

    routeControl.on("routesfound", function() {
        document.getElementById("routeMessage").innerText =
            "Route displayed successfully!";
    });

    routeControl.on("routingerror", function() {
        document.getElementById("routeMessage").innerText =
            "Unable to find route. Please try again.";
    });

});function displayHazardsOnMap() {

    // Remove old hazard markers
    if (window.hazardMarkers) {
        window.hazardMarkers.forEach(function(marker) {
            map.removeLayer(marker);
        });
    }

    window.hazardMarkers = [];

    // Demonstration locations
    const hazardLocations = {
        "Hubballi": [15.3700, 75.1200],
        "Gadag": [15.4290, 75.6290]
    };

    hazardReports.forEach(function(report) {

        // Show only verified reports
        if (report.status !== "Verified") {
            return;
        }

        let position = hazardLocations[report.location];

        if (!position) {
            return;
        }

        let markerColor =
            report.hazard.toLowerCase().includes("bridge")
            ? "orange"
            : "red";

        let marker = L.circleMarker(position, {
            radius: 10,
            color: markerColor,
            fillColor: markerColor,
            fillOpacity: 0.8
        }).addTo(map);

        marker.bindPopup(
            "Hazard: " + report.hazard +
            "<br>Location: " + report.location +
            "<br>Severity: " + report.severity +
            "<br>Status: " + report.status
        );

        window.hazardMarkers.push(marker);

    });
}function displaySheltersOnMap() {

    // Remove previous shelter markers
    if (window.shelterMarkers) {
        window.shelterMarkers.forEach(function(marker) {
            map.removeLayer(marker);
        });
    }

    window.shelterMarkers = [];

    // Demonstration coordinates
    const shelterLocations = {
        "Hubballi": [15.3650, 75.1150],
        "Gadag": [15.4300, 75.6200]
    };

    shelters.forEach(function(shelter) {

        let position = shelterLocations[shelter.location];

        if (!position) {
            return;
        }

        let marker = L.marker(position).addTo(map);
        const popup = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = shelter.name;
        popup.appendChild(heading);

        [
            "Location: " + shelter.location,
            "Available Beds: " + shelter.availableBeds,
            "Food Stock: " + shelter.food,
            "Medical Supplies: " + shelter.medical
        ].forEach(function(detail) {
            const paragraph = document.createElement("p");
            paragraph.textContent = detail;
            popup.appendChild(paragraph);
        });

        marker.bindPopup(popup);

        window.shelterMarkers.push(marker);

    });
}

function updateShelterDashboard() {

    let totalShelters = shelters.length;

    let availableBeds = 0;
    let totalFood = 0;
    let totalMedical = 0;

    shelters.forEach(function(shelter) {

        availableBeds += Number(shelter.availableBeds);
        totalFood += Number(shelter.food);
        totalMedical += Number(shelter.medical);

    });

    document.getElementById("totalShelters").innerText =
        totalShelters;

    document.getElementById("availableBeds").innerText =
        availableBeds;

    document.getElementById("totalFood").innerText =
        totalFood;

    document.getElementById("totalMedical").innerText =
        totalMedical;
}

// Display saved shelters and the dashboard when the website opens.
displayShelters();
function updateEmergencyDashboard() {

    // Total hazard reports
    let total = hazardReports.length;

    // Count verified reports
    let verified = hazardReports.filter(function(report) {
        return report.status === "Verified";
    }).length;

    // Count pending reports
    let pending = hazardReports.filter(function(report) {
        return report.status === "Pending" ||
            report.status === "Pending Verification";
    }).length;

    // Total shelters
    let totalShelters = shelters.length;

    // Calculate available beds
    let beds = shelters.reduce(function(total, shelter) {
        return total + Number(shelter.availableBeds);
    }, 0);

    // Display values
    document.getElementById("totalReports").innerText = total;

    document.getElementById("verifiedReports").innerText = verified;

    document.getElementById("pendingReports").innerText = pending;

    document.getElementById("emergencyShelters").innerText =
        totalShelters;

    document.getElementById("emergencyBeds").innerText = beds;
}

// Update dashboard
updateEmergencyDashboard();
// Emergency Alert System

let emergencyAlerts = JSON.parse(
    localStorage.getItem("emergencyAlerts")
) || [];

function displayAlerts() {
    const alertList = document.getElementById("alertList");

    alertList.innerHTML = "";

    emergencyAlerts.forEach(function(alert) {
        const card = document.createElement("div");

        card.className =
            "alert-card " + alert.level.toLowerCase();

        const title = document.createElement("h3");
        title.textContent = alert.title;

        const message = document.createElement("p");
        message.textContent = alert.message;

        const level = document.createElement("strong");
        level.textContent = "Level: " + alert.level;

        card.appendChild(title);
        card.appendChild(message);
        card.appendChild(level);

        alertList.appendChild(card);
    });
}

document.getElementById("alertForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document.getElementById("alertTitle").value;
    const message = document.getElementById("alertMessage").value;
    const level = document.getElementById("alertLevel").value;

    const newAlert = {
        title: title,
        message: message,
        level: level
    };

    emergencyAlerts.unshift(newAlert);

    localStorage.setItem(
        "emergencyAlerts",
        JSON.stringify(emergencyAlerts)
    );

    displayAlerts();

    document.getElementById("alertForm").reset();

    alert("Emergency alert published successfully!");
});

displayAlerts();