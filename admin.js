// =========================
// EXPO INDIA ADMIN PANEL JS
// =========================

// TABLE BODY
const eventTable = document.getElementById("adminEventTable");

// DASHBOARD STATS
const totalEventsEl = document.querySelectorAll(".card-info h2")[0];
const pendingRequestsEl = document.querySelectorAll(".card-info h2")[1];

// =========================
// UPDATE STATS
// =========================

function updateStats() {
    const totalEvents = eventTable.querySelectorAll("tr").length;
    const pendingRequests = document.querySelectorAll(".request-card").length;

    totalEventsEl.textContent = totalEvents;
    pendingRequestsEl.textContent = pendingRequests;
}

// =========================
// ADD EVENT
// =========================

document.querySelector(".add-btn").addEventListener("click", () => {

    const name = prompt("Enter Event Name:");
    if (!name) return;

    const sector = prompt("Enter Sector:");
    if (!sector) return;

    const location = prompt("Enter Location:");
    if (!location) return;

    const date = prompt("Enter Date:");
    if (!date) return;

    const visitors = prompt("Visitors Count:", "5000+ Visitors");

    const newRow = document.createElement("tr");

    newRow.innerHTML = `
        <td>
            <div class="event-cell">
                <img src="https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop">
                <div>
                    <h4>${name}</h4>
                    <span>${visitors}</span>
                </div>
            </div>
        </td>

        <td>${sector}</td>

        <td>${location}</td>

        <td>${date}</td>

        <td>
            <span class="status upcoming">
                Upcoming
            </span>
        </td>

        <td>
            <div class="table-actions">

                <button class="edit-btn">
                    <i class="ph-fill ph-pencil-simple"></i>
                </button>

                <button class="delete-btn">
                    <i class="ph-fill ph-trash"></i>
                </button>

            </div>
        </td>
    `;

    eventTable.appendChild(newRow);

    attachTableActions();
    updateStats();
});

// =========================
// EDIT + DELETE EVENTS
// =========================

function attachTableActions() {

    // DELETE
    document.querySelectorAll(".delete-btn").forEach(button => {

        button.onclick = function () {

            const confirmDelete = confirm("Delete this event?");

            if (confirmDelete) {
                this.closest("tr").remove();
                updateStats();
            }
        };
    });

    // EDIT
    document.querySelectorAll(".edit-btn").forEach(button => {

        button.onclick = function () {

            const row = this.closest("tr");

            const title = row.querySelector("h4");
            const visitors = row.querySelector("span");
            const cells = row.querySelectorAll("td");

            const newName = prompt("Edit Event Name:", title.textContent);
            if (!newName) return;

            const newSector = prompt("Edit Sector:", cells[1].textContent);
            if (!newSector) return;

            const newLocation = prompt("Edit Location:", cells[2].textContent);
            if (!newLocation) return;

            const newDate = prompt("Edit Date:", cells[3].textContent);
            if (!newDate) return;

            const newVisitors = prompt(
                "Edit Visitors:",
                visitors.textContent
            );

            title.textContent = newName;
            visitors.textContent = newVisitors;
            cells[1].textContent = newSector;
            cells[2].textContent = newLocation;
            cells[3].textContent = newDate;
        };
    });
}

// INITIAL ATTACH
attachTableActions();

// =========================
// APPROVE / REJECT REQUESTS
// =========================

document.querySelectorAll(".approve-btn").forEach(button => {

    button.addEventListener("click", function () {

        const card = this.closest(".request-card");

        const title = card.querySelector("h3").textContent;
        const location =
            card.querySelector(".request-meta div").textContent.trim();

        const newRow = document.createElement("tr");

        newRow.innerHTML = `
            <td>
                <div class="event-cell">
                    <img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop">
                    <div>
                        <h4>${title}</h4>
                        <span>New Event</span>
                    </div>
                </div>
            </td>

            <td>Approved Sector</td>

            <td>${location}</td>

            <td>Coming Soon</td>

            <td>
                <span class="status live">
                    Live
                </span>
            </td>

            <td>
                <div class="table-actions">

                    <button class="edit-btn">
                        <i class="ph-fill ph-pencil-simple"></i>
                    </button>

                    <button class="delete-btn">
                        <i class="ph-fill ph-trash"></i>
                    </button>

                </div>
            </td>
        `;

        eventTable.appendChild(newRow);

        card.remove();

        attachTableActions();
        updateStats();

        alert("Event Approved!");
    });
});

// REJECT

document.querySelectorAll(".reject-btn").forEach(button => {

    button.addEventListener("click", function () {

        const confirmReject = confirm("Reject this request?");

        if (confirmReject) {

            this.closest(".request-card").remove();

            updateStats();

            alert("Request Rejected");
        }
    });
});

// =========================
// SIDEBAR ACTIVE STATE
// =========================

const navLinks = document.querySelectorAll(".sidebar-nav a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(nav => nav.classList.remove("active"));

        this.classList.add("active");
    });
});

// =========================
// LOGOUT
// =========================

document.querySelector(".logout-btn").addEventListener("click", () => {

    const confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {

        alert("Logged out successfully.");

        window.location.reload();
    }
});

// =========================
// INITIAL STATS UPDATE
// =========================

updateStats();
