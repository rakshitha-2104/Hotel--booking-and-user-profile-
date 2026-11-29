const userProfiles = {
    lucky: {
        fullName: "Lucky",
        email: "lucky@example.com",
        phone: "9876543210",
        dob: "2004-05-15",
        gender: "Female",
        city: "Bengaluru",
        address: "MG Road, Bengaluru, Karnataka"
    },

    sam: {
        fullName: "Sam",
        email: "sam@example.com",
        phone: "9876501234",
        dob: "2003-08-20",
        gender: "Male",
        city: "Mysuru",
        address: "Vijayanagar, Mysuru, Karnataka"
    }
};


// 2. LUCKY AND SAM BOOKING DETAILS
const defaultBookingsByUser = {

    lucky: [
        {
            id: "LCK1001",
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
            id: "LCK1002",
            hotel: "Royal Ocean View Resort",
            location: "Goa, India",
            checkIn: "2026-12-20",
            checkOut: "2026-12-23",
            guests: 3,
            rooms: 2,
            amount: 12000,
            status: "Pending"
        },
        {
            id: "LCK1003",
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
            id: "LCK1004",
            hotel: "Royal Emperial resort",
            location: "Kochi, India",
            checkIn: "2026-01-15",
            checkOut: "2026-01-17",
            guests: 2,
            rooms: 1,
            amount: 50000,
            status: "Pending" 
        }
    ],

    sam: [
        {
            id: "SAM2001",
            hotel: "Royal Mountain View Resort",
            location: "Ooty, India",
            checkIn: "2026-12-20",
            checkOut: "2026-12-23",
            guests: 2,
            rooms: 1,
            amount: 9500,
            status: "Confirmed"
        },
        {
            id: "SAM2002",
            hotel: "Royal Sunshine Beach Hotel",
            location: "Mangaluru, India",
            checkIn: "2026-12-25",
            checkOut: "2026-12-27",
            guests: 4,
            rooms: 2,
            amount: 15000,
            status: "Pending"
        },
        {
            id: "SAM2003",
            hotel: "Royal City Park Hotel",
            location: "Chennai, India",
            checkIn: "2026-09-10",
            checkOut: "2026-09-12",
            guests: 2,
            rooms: 1,
            amount: 6500,
            status: "Cancelled"
        }
    ]
};


// 3. LOCAL STORAGE FUNCTIONS
function loadData(key, fallback) {
    try {
        const savedData = localStorage.getItem(key);

        if (savedData !== null) {
            return JSON.parse(savedData);
        }
    } catch (error) {
        console.error("Error loading data:", error);
    }

    return fallback;
}


// Use versioned keys to avoid old empty demo data
// from previous versions of the project.
let currentUser =
    localStorage.getItem("royalHotelCurrentUser") || "lucky";

if (!userProfiles[currentUser]) {
    currentUser = "lucky";
}

const profileKey = () => "royalHotelProfile_v2_" + currentUser;
const bookingKey = () => "royalHotelBookings_v2_" + currentUser;


// 4. LOAD SELECTED USER PROFILE AND BOOKINGS
let profile = loadData(
    profileKey(),
    { ...userProfiles[currentUser] }
);

let bookings = loadData(
    bookingKey(),
    defaultBookingsByUser[currentUser].map(booking => ({ ...booking }))
);


// 5. HTML ELEMENT HELPER
function getElement(...ids) {
    for (const id of ids) {
        const element = document.getElementById(id);

        if (element) {
            return element;
        }
    }

    return null;
}


// 6. DISPLAY PROFILE INFORMATION
function displayProfile() {

    const fields = {
        fullName: profile.fullName,
        email: profile.email,
        phone: profile.phone,
        dob: profile.dob,
        gender: profile.gender,
        city: profile.city,
        address: profile.address
    };

    Object.entries(fields).forEach(([id, value]) => {
        const element = document.getElementById(id);

        if (element) {
            element.value = value;
        }
    });

    const firstName = profile.fullName.split(" ")[0];

    const welcomeName = getElement("welcomeName");

    if (welcomeName) {
        welcomeName.textContent = firstName;
    }

    const welcomeMessage = getElement("welcomeMessage");

    if (welcomeMessage) {
        welcomeMessage.textContent = "Welcome, " + firstName + "!";
    }

    const profileName = getElement("profileName","profileDisplayName");

    if (profileName) {
        profileName.textContent = profile.fullName;
    }

    const navUserName = getElement("navUserName");

    if (navUserName) {
        navUserName.textContent = profile.fullName;
    }

    const avatarInitial = getElement("avatarInitial","avatar");

    if (avatarInitial) {
        avatarInitial.textContent =
            profile.fullName.charAt(0).toUpperCase();
    }
}


// 7. SAVE PROFILE INFORMATION
function saveProfile() {

    const fields = [
        "fullName",
        "email",
        "phone",
        "dob",
        "gender",
        "city",
        "address"
    ];

    const updatedProfile = {};

    fields.forEach(id => {
        const element = document.getElementById(id);

        if (element) {
            updatedProfile[id] = element.value.trim();
        }
    });

    if (!updatedProfile.fullName ||
        !updatedProfile.email ||
        !updatedProfile.phone) {

        alert("Please fill in your name, email and phone number.");
        return;
    }

    if (!/^\d{10}$/.test(updatedProfile.phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    profile = updatedProfile;

    localStorage.setItem(
        profileKey(),
        JSON.stringify(profile)
    );

    displayProfile();

    alert("Profile updated successfully!");
    setProfileEditing(false);
}


// 8. EDIT PROFILE
function setProfileEditing(enabled) {

    const fields = [
        "fullName",
        "email",
        "phone",
        "dob",
        "gender",
        "city",
        "address"
    ];

    fields.forEach(id => {
        const element = document.getElementById(id);

        if (element) {
            element.disabled = !enabled;
        }
    });

    const saveBtn = getElement("saveBtn", "saveProfileBtn","saveButton");
    const cancelBtn = getElement("cancelBtn", "cancelEditBtn" ,"cancelButton");

    if (saveBtn) {
        saveBtn.hidden = !enabled;
    }

    if (cancelBtn) {
        cancelBtn.hidden = !enabled;
    }
}


// 9. CANCEL PROFILE EDITING
function cancelProfileEdit() {
    displayProfile();
    setProfileEditing(false);
}


// 10. SAVE BOOKINGS
function saveBookings() {

    localStorage.setItem(
        bookingKey(),
        JSON.stringify(bookings)
    );
}


// 11. FORMAT DATE
function formatDate(dateString) {

    const date = new Date(dateString + "T00:00:00");

    return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
}


// 12. FORMAT PRICE
function formatPrice(amount) {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(amount);
}


// 13. PREVENT HTML INJECTION IN BOOKING TEXT
function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}


// 14. UPDATE BOOKING SUMMARY
function updateSummary() {

    const total = bookings.length;

    const confirmed = bookings.filter(
        booking => booking.status === "Confirmed"
    ).length;

    const pending = bookings.filter(
        booking => booking.status === "Pending"
    ).length;

    const cancelled = bookings.filter(
        booking => booking.status === "Cancelled"
    ).length;

    const totalElement = getElement("totalBookings");
    const confirmedElement = getElement("confirmedBookings");
    const pendingElement = getElement("pendingBookings");
    const cancelledElement = getElement("cancelledBookings");

    if (totalElement) {
        totalElement.textContent = total;
    }

    if (confirmedElement) {
        confirmedElement.textContent = confirmed;
    }

    if (pendingElement) {
        pendingElement.textContent = pending;
    }

    if (cancelledElement) {
        cancelledElement.textContent = cancelled;
    }
}


// 15. DISPLAY BOOKING HISTORY
function displayBookings() {

    const bookingList = document.getElementById("bookingList");

    if (!bookingList) {
        console.error("bookingList element not found in HTML.");
        return;
    }

    const searchInput = getElement("searchInput", "bookingSearch");
    const statusFilter = getElement("statusFilter");

    const searchText = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const selectedStatus = statusFilter
        ? statusFilter.value
        : "All";

    const filteredBookings = bookings.filter(booking => {

        const matchesSearch =
            booking.hotel.toLowerCase().includes(searchText) ||
            booking.location.toLowerCase().includes(searchText) ||
            booking.id.toLowerCase().includes(searchText);

        const matchesStatus =
            selectedStatus === "All" ||
            booking.status === selectedStatus;

        return matchesSearch && matchesStatus;
    });

    if (filteredBookings.length === 0) {

        bookingList.innerHTML = `
            <div class="no-bookings">
                <h3>No bookings found</h3>
                <p>Try another search or booking status.</p>
            </div>
        `;

        return;
    }

    bookingList.innerHTML = filteredBookings.map(booking => {

        const statusClass = booking.status.toLowerCase();

        return `
            <div class="booking-card">

                <div class="booking-info">

                    <h3>${escapeHTML(booking.hotel)}</h3>

                    <p>
                        ${escapeHTML(booking.location)}
                    </p>

                    <p>
                        <strong>Booking ID:</strong>
                        ${escapeHTML(booking.id)}
                    </p>

                    <p>
                        <strong>Check-in:</strong>
                        ${formatDate(booking.checkIn)}
                    </p>

                    <p>
                        <strong>Check-out:</strong>
                        ${formatDate(booking.checkOut)}
                    </p>

                    <p>
                        <strong>Guests:</strong>
                        ${Number(booking.guests)}
                    </p>

                    <p>
                        <strong>Rooms:</strong>
                        ${Number(booking.rooms)}
                    </p>

                    <h4>${formatPrice(Number(booking.amount))}</h4>

                </div>

                <div class="booking-actions">

                    <span class="booking-status ${statusClass}">
                        ${escapeHTML(booking.status)}
                    </span>

                    ${
                        booking.status !== "Cancelled"
                        ? `
                            <button
                                class="cancel-booking-btn"
                                data-booking-id="${escapeHTML(booking.id)}"
                                type="button">
                                Cancel Booking
                            </button>
                        `
                        : ""
                    }

                </div>

            </div>
        `;

    }).join("");
}


// 16. CANCEL A BOOKING
function cancelBooking(bookingId) {

    const booking = bookings.find(
        item => item.id === bookingId
    );

    if (!booking || booking.status === "Cancelled") {
        return;
    }

    const confirmCancel = confirm(
        "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) {
        return;
    }

    booking.status = "Cancelled";

    saveBookings();
    displayBookings();
    updateSummary();

    alert("Booking cancelled successfully!");
}


// 17. USER SWITCHING
const userSwitcher = document.getElementById("userSwitcher");

if (userSwitcher) {

    userSwitcher.value = currentUser;

    userSwitcher.addEventListener("change", function () {

        currentUser = this.value;

        if (!userProfiles[currentUser]) {
            currentUser = "lucky";
        }

        localStorage.setItem(
            "royalHotelCurrentUser",
            currentUser
        );

        // Load selected user's profile
        profile = loadData(
            profileKey(),
            { ...userProfiles[currentUser] }
        );

        // Load selected user's bookings
        bookings = loadData(
            bookingKey(),
            defaultBookingsByUser[currentUser].map(
                booking => ({ ...booking })
            )
        );

        // Clear search and reset filter
        const searchInput = getElement("searchInput", "bookingSearch");
        const statusFilter = getElement("statusFilter");

        if (searchInput) {
            searchInput.value = "";
        }

        if (statusFilter) {
            statusFilter.value = "All";
        }

        // Refresh complete dashboard
        displayProfile();
        displayBookings();
        updateSummary();

        setProfileEditing(false);
    });
}


// 18. SEARCH BOOKINGS
const searchInput = getElement("searchInput", "bookingSearch");

if (searchInput) {
    searchInput.addEventListener("input", displayBookings);
}


// 19. FILTER BOOKINGS
const statusFilter = document.getElementById("statusFilter");

if (statusFilter) {
    statusFilter.addEventListener("change", displayBookings);
}


// 20. BOOKING CANCEL BUTTON EVENT
const bookingList = document.getElementById("bookingList");

if (bookingList) {

    bookingList.addEventListener("click", function(event) {

        const button = event.target.closest(".cancel-booking-btn");

        if (button) {
            cancelBooking(button.dataset.bookingId);
        }
    });
}


// 21. PROFILE BUTTON EVENTS

const editBtn = getElement("editBtn", "editProfileBtn", "editButton");
const profileForm = document.getElementById("profileForm");

if (editBtn) {
    editBtn.addEventListener("click", function () {
        setProfileEditing(true);
    });
}

if (profileForm) {
    profileForm.addEventListener("submit", function(event) {
        event.preventDefault();
        saveProfile();
    });
}

const cancelBtn = getElement("cancelBtn", "cancelEditBtn", "cancelButton");

if (cancelBtn) {
    cancelBtn.addEventListener("click", cancelProfileEdit);
}

// 22. INITIAL WEBSITE DISPLAY
displayProfile();
displayBookings();
updateSummary();
setProfileEditing(false);

console.log("RoyalHotel loaded successfully!");
console.log("Current user:", currentUser);