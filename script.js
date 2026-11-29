// ============================================
// 1. USER PROFILE DATA
// ============================================

// Default profile information
const defaultProfile = {
    fullName: "Lucky",
    email: "Lucky@example.com",
    phone: "9876543210",
    dob: "2004-05-15",
    gender: "Female",
    city: "Bengaluru",
    address: "MG Road, Bengaluru, Karnataka"
};

// Load profile from LocalStorage
function loadData(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        return fallback;
    }
}

let profile = loadData("stayEaseProfile", defaultProfile);


// Profile form elements
const profileForm = document.getElementById("profileForm");
const editButton = document.getElementById("editButton");
const cancelButton = document.getElementById("cancelButton");
const formActions = document.getElementById("formActions");
const profileMessage = document.getElementById("profileMessage");

const profileFields = [
    "fullName",
    "email",
    "phone",
    "dob",
    "gender",
    "city",
    "address"
];


// Display profile information
function displayProfile() {

    profileFields.forEach(function (field) {
        document.getElementById(field).value =
            profile[field] || "";
    });

    document.getElementById("profileDisplayName").textContent =
        profile.fullName;

    document.getElementById("navUserName").textContent =
        profile.fullName;

    document.getElementById("welcomeName").textContent =
        profile.fullName.split(" ")[0];

    document.getElementById("avatar").textContent =
        profile.fullName.charAt(0).toUpperCase();
}

displayProfile();


// Enable profile editing
editButton.addEventListener("click", function () {

    profileFields.forEach(function (field) {
        document.getElementById(field).disabled = false;
    });

    editButton.classList.add("hidden");
    formActions.classList.remove("hidden");

    profileMessage.textContent = "";

});


// Save profile information
profileForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const updatedProfile = {};

    profileFields.forEach(function (field) {

        updatedProfile[field] =
            document.getElementById(field).value.trim();

    });

    if (profileFields.some(field => !updatedProfile[field])) {
        profileMessage.textContent = "Please complete all profile fields.";
        return;
    }

    if (!/^[0-9]{10}$/.test(updatedProfile.phone)) {
        profileMessage.textContent = "Enter a valid 10-digit phone number.";
        return;
    }

    profile = updatedProfile;

    localStorage.setItem(
        "stayEaseProfile",
        JSON.stringify(profile)
    );

    displayProfile();

    profileFields.forEach(function (field) {
        document.getElementById(field).disabled = true;
    });

    editButton.classList.remove("hidden");
    formActions.classList.add("hidden");

    profileMessage.textContent =
        "Your profile has been updated successfully!";

});


// Cancel profile editing
cancelButton.addEventListener("click", function () {

    displayProfile();

    profileFields.forEach(function (field) {
        document.getElementById(field).disabled = true;
    });

    editButton.classList.remove("hidden");
    formActions.classList.add("hidden");

    profileMessage.textContent = "Your changes were discarded.";

});


// ============================================
// 2. HOTEL BOOKING INFORMATION
// ============================================

// Sample hotel booking records
const defaultBookings = [

    {
        id: "STY1001",
        hotel: "Royal Grand Palace Hotel",
        location: "Bengaluru, India",
        checkIn: "2026-12-10",
        checkOut: "2026-12-12",
        guests: 2,
        rooms: 1,
        amount: 8500,
        status: "Confirmed"
    },

    {
        id: "STY1002",
        hotel: "Royal Ocean View Resort",
        location: "Goa, India",
        checkIn: "2026-10-05",
        checkOut: "2026-10-08",
        guests: 3,
        rooms: 2,
        amount: 12000,
        status: "Pending"
    },

    {
        id: "STY1003",
        hotel: "Royal Comfort Inn",
        location: "Mysuru, India",
        checkIn: "2026-08-15",
        checkOut: "2026-08-17",
        guests: 2,
        rooms: 1,
        amount: 5000,
        status: "Cancelled"
    },

    {
        id: "STY1004",
        hotel: "Royal Sunshine Beach Hotel",
        location: "Mangaluru, India",
        checkIn: "2026-07-20",
        checkOut: "2026-07-23",
        guests: 4,
        rooms: 2,
        amount: 15000,
        status: "Confirmed"
    }

];


// Load previous bookings
let bookings = loadData("stayEaseBookings", defaultBookings);


// Save bookings
function saveBookings() {

    localStorage.setItem(
        "stayEaseBookings",
        JSON.stringify(bookings)
    );

}


// ============================================
// 3. HTML SAFE TEXT
// ============================================

// Escape text before displaying dynamic values in HTML
function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function (char) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];

    });

}


// ============================================
// 4. DATE AND PRICE FORMATTING
// ============================================

function formatDate(date) {

    const parsedDate = new Date(date + "T00:00:00");

    if (Number.isNaN(parsedDate.getTime())) {
        return "Not available";
    }

    return parsedDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

}


function formatPrice(amount) {

    return "₹" + Number(amount).toLocaleString("en-IN");

}


// ============================================
// 5. BOOKING SUMMARY
// ============================================

function updateSummary() {

    const total = bookings.length;

    const confirmed = bookings.filter(
        booking => booking.status === "Confirmed"
    ).length;

    const pending = bookings.filter(
        booking => booking.status === "Pending"
    ).length;

    document.getElementById("totalBookings").textContent = total;

    document.getElementById("confirmedBookings").textContent =
        confirmed;

    document.getElementById("pendingBookings").textContent =
        pending;

}


// ============================================
// 6. DISPLAY BOOKING HISTORY
// ============================================

const bookingList = document.getElementById("bookingList");

const searchInput = document.getElementById("searchInput");

const statusFilter = document.getElementById("statusFilter");


function displayBookings() {

    const searchText = searchInput.value.toLowerCase().trim();

    const selectedStatus = statusFilter.value;


    // Search and filter bookings
    const filteredBookings = bookings.filter(function (booking) {

        const matchesSearch =
            booking.hotel.toLowerCase().includes(searchText) ||
            booking.location.toLowerCase().includes(searchText) ||
            booking.id.toLowerCase().includes(searchText);

        const matchesStatus =
            selectedStatus === "All" ||
            booking.status === selectedStatus;

        return matchesSearch && matchesStatus;

    });


    bookingList.innerHTML = "";


    // Display message if no bookings exist
    if (filteredBookings.length === 0) {

        bookingList.innerHTML = `
            <div class="empty-message">
                <h3>No Bookings Found</h3>
                <p>Try changing your search or filter.</p>
            </div>
        `;

        return;

    }


    // Create booking cards
    filteredBookings.forEach(function (booking) {

        const card = document.createElement("div");

        card.className = "booking-card";

        card.innerHTML = `

            <div class="booking-top">

                <div class="hotel-info">

                    <h3>🏨 ${escapeHTML(booking.hotel)}</h3>

                    <p>📍 ${escapeHTML(booking.location)}</p>

                    <p class="booking-id">
                        Booking ID: ${escapeHTML(booking.id)}
                    </p>

                </div>

                <span class="status ${booking.status}">
                    ${booking.status}
                </span>

            </div>


            <div class="booking-details">

                <div class="detail-item">
                    <small>Check-in</small>
                    <strong>${formatDate(booking.checkIn)}</strong>
                </div>

                <div class="detail-item">
                    <small>Check-out</small>
                    <strong>${formatDate(booking.checkOut)}</strong>
                </div>

                <div class="detail-item">
                    <small>Guests</small>
                    <strong>${booking.guests} Guests</strong>
                </div>

                <div class="detail-item">
                    <small>Rooms</small>
                    <strong>${booking.rooms} Rooms</strong>
                </div>

            </div>


            <div class="booking-bottom">

                <div>
                    <p class="amount-label">Total Booking Amount</p>

                    <p class="booking-price">
                        ${formatPrice(booking.amount)}
                    </p>
                </div>

                <button
                    class="cancel-btn"
                    data-id="${escapeHTML(booking.id)}"
                    ${booking.status === "Cancelled" ? "disabled" : ""}
                >

                    ${booking.status === "Cancelled"
                        ? "Booking Cancelled"
                        : "Cancel Booking"}

                </button>

            </div>

        `;


        bookingList.appendChild(card);

    });

}


// ============================================
// 7. SEARCH HOTEL BOOKINGS
// ============================================

searchInput.addEventListener("input", function () {

    displayBookings();

});


// ============================================
// 8. FILTER BOOKINGS BY STATUS
// ============================================

statusFilter.addEventListener("change", function () {

    displayBookings();

});


// ============================================
// 9. CANCEL HOTEL BOOKING
// ============================================

bookingList.addEventListener("click", function (event) {

    if (!event.target.classList.contains("cancel-btn")) {
        return;
    }

    const bookingId = event.target.dataset.id;

    const booking = bookings.find(
        item => item.id === bookingId
    );

    if (!booking || booking.status === "Cancelled") {
        return;
    }


    const confirmCancel = confirm(
        "Are you sure you want to cancel this hotel booking?"
    );


    if (!confirmCancel) {
        return;
    }


    // Update booking status
    booking.status = "Cancelled";


    // Save updated booking information
    saveBookings();


    // Refresh the screen
    displayBookings();

    updateSummary();


    alert("Booking cancelled successfully!");

});


// ============================================
// 10. INITIALIZE WEBSITE
// ============================================

displayProfile();

displayBookings();

updateSummary();