//Functionality in js



/* ===============================
   STUDENT HUB - JAVASCRIPT
================================ */

// Wait for the page to load
document.addEventListener("DOMContentLoaded", function () {

    // Select important elements
    const exploreBtn = document.querySelector(".hero .btn");
    const cards = document.querySelectorAll(".card");
    const navLinks = document.querySelectorAll("nav a");

    // Welcome message
    console.log("Welcome to Student Hub!");

    // --------------------------------
    // 1. EXPLORE RESOURCES BUTTON
    // --------------------------------

    if (exploreBtn) {
        exploreBtn.addEventListener("click", function () {
            document.getElementById("resources").scrollIntoView({
                behavior: "smooth"
            });

            showToast("Welcome to Study Resources!");
        });
    }

    // --------------------------------
    // 2. STUDY MATERIALS
    // --------------------------------

    cards.forEach(function (card) {

        card.addEventListener("click", function (event) {

            const title = card.querySelector("h3").textContent.trim();


            // // Study Materials


            // if (title === "Study Materials") {
            //     event.preventDefault();

            //     showModal(
            //         "📚 Study Materials",
            //         "Access your study notes, PDFs, syllabus and learning resources here."
            //     );
            // }

             if (title === "Study Materials") {
                event.preventDefault();
                showStudyMaterials();
             }


             //   New section at the end




            //     // Notice Board


            // else if (title === "Notice Board") {
            //     event.preventDefault();

            //     showModal(
            //         "🔔 Notice Board",
            //         "No new notices at the moment. College updates will appear here."
            //     );
            // }

            
            else if (title === "Notice Board") {
                event.preventDefault();
                showNoticeBoard();
            }


            //      New section at the end



            //        //Events


            // else if (title === "Events") {
            //     event.preventDefault();

            //     showModal(
            //         "📅 Upcoming Events",
            //         "• Seminar\n• Cultural Program\n• Sports Day\n• Workshop"
            //     );
            // }


            else if (title === "Events") {
                event.preventDefault();
                showEvents();
            }

            //  New  section at the end



            

            // Student Dashboard



            // else if (title === "Student Dashboard") {
            //     event.preventDefault();

            //     showLogin();
            // }

            // new dash board ............


            else if (title === "Student Dashboard") {
                 event.preventDefault();
                openStudentDashboard();
            }




        });

    });

    // --------------------------------
    // 3. LOGIN NAVIGATION
    // --------------------------------

    navLinks.forEach(function (link) {

        if (link.textContent.trim() === "Login") {

            link.addEventListener("click", function (event) {
                event.preventDefault();
                showLogin();
            });

        }

    });

    // --------------------------------
    // 4. FEEDBACK
    // --------------------------------

    const feedbackLink = document.querySelector(
        '.contact a[href="#feedback"]'
    );

    if (feedbackLink) {
        feedbackLink.addEventListener("click", function (event) {
            event.preventDefault();

            const feedback = prompt("Please enter your feedback:");

            if (feedback && feedback.trim() !== "") {
                showToast("Thank you for your feedback!");
                console.log("Feedback:", feedback);
            } else if (feedback !== null) {
                showToast("Feedback cannot be empty.");
            }
        });
    }

    // --------------------------------
    // 5. EMAIL LINK
    // --------------------------------

    const emailLink = document.querySelector(
        '.contact a[href^="mailto:"]'
    );

    if (emailLink) {
        emailLink.addEventListener("click", function () {
            showToast("Opening your email application...");
        });
    }

    // --------------------------------
    // 6. NAVIGATION SMOOTH SCROLL
    // --------------------------------

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            const href = link.getAttribute("href");

            if (href && href.startsWith("#") && href.length > 1) {

                const target = document.querySelector(href);

                if (target) {
                    target.scrollIntoView({
                        behavior: "smooth"
                    });
                }

            }

        });

    });

});


// Replace the show model function for security


// =================================
// CREATE A POPUP MODAL
// =================================

// function showModal(title, message) {

//     closeModal();

//     const modal = document.createElement("div");
//     modal.className = "hub-modal-overlay";
//     modal.id = "hubModal";

//     modal.innerHTML = `
//         <div class="hub-modal">
//             <button class="hub-close" aria-label="Close">&times;</button>
//             <h2>${title}</h2>
//             <p>${message.replace(/\n/g, "<br>")}</p>
//             <button class="hub-ok">OK</button>
//         </div>
//     `;

//     document.body.appendChild(modal);

//     modal.querySelector(".hub-close").addEventListener("click", closeModal);
//     modal.querySelector(".hub-ok").addEventListener("click", closeModal);

//     // Close when clicking outside the popup
//     modal.addEventListener("click", function (event) {
//         if (event.target === modal) {
//             closeModal();
//         }
//     });

//        // Close using Escape key

//     document.addEventListener("keydown", handleEscape);
// }


// function closeModal() {

//     const modal = document.getElementById("hubModal");

//     if (modal) {
//         modal.remove();
//     }

//     document.removeEventListener("keydown", handleEscape);
// }

// function handleEscape(event) {

//     if (event.key === "Escape") {
//         closeModal();
//     }
// }




// New show model function


//Security 



function showModal(title, message) {

    closeModal();

    const modal = document.createElement("div");
    modal.className = "hub-modal-overlay";
    modal.id = "hubModal";

    modal.innerHTML = `
        <div class="hub-modal">
            <button class="hub-close" aria-label="Close">&times;</button>
            <h2></h2>
            <p></p>
            <button class="hub-ok">OK</button>
        </div>
    `;

    // Safely insert text
    modal.querySelector("h2").textContent = title;
    modal.querySelector("p").textContent = message;

    document.body.appendChild(modal);

    modal.querySelector(".hub-close").addEventListener("click", closeModal);
    modal.querySelector(".hub-ok").addEventListener("click", closeModal);

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeModal();
        }
    });
     // close using escape key
    document.addEventListener("keydown", handleEscape);
}

function closeModal() {

    const modal = document.getElementById("hubModal");

    if (modal) {
        modal.remove();
    }

    document.removeEventListener("keydown", handleEscape);
}

function handleEscape(event) {

    if (event.key === "Escape") {
        closeModal();
    }
}


// //////////////

// // =================================
// // LOGIN POPUP
// // =================================

// function showLogin() {

//     closeModal();

//     const modal = document.createElement("div");
//     modal.className = "hub-modal-overlay";
//     modal.id = "hubModal";

//     modal.innerHTML = `
//         <div class="hub-modal">
//             <button class="hub-close" aria-label="Close">&times;</button>

//             <h2>🎓 Student Login</h2>

//             <form id="loginForm">
//                 <input
//                     type="text"
//                     id="studentName"
//                     placeholder="Enter your name"
//                     required
//                 >

//                 <input
//                     type="email"
//                     id="studentEmail"
//                     placeholder="Enter your email"
//                     required
//                 >

//                 <input
//                     type="password"
//                     id="studentPassword"
//                     placeholder="Enter password"
//                     required
//                 >

//                 <button type="submit" class="hub-ok">
//                     Login
//                 </button>
//             </form>

//             <p class="login-note">
//                 Demo login form — no real account authentication.
//             </p>
//         </div>
//     `;

//     document.body.appendChild(modal);

//     modal.querySelector(".hub-close").addEventListener("click", closeModal);

//     modal.addEventListener("click", function (event) {
//         if (event.target === modal) {
//             closeModal();
//  /



//     new login function ..........................................................###########




function openStudentDashboard() {
    const profile = JSON.parse(
        localStorage.getItem("studentHubProfile") || "null"
    );

    if (profile) {
        showDashboard(profile);
    } else {
        showLogin();
    }
}

function showLogin() {
    closeModal();

    const modal = document.createElement("div");
    modal.className = "hub-modal-overlay";
    modal.id = "hubModal";

    modal.innerHTML = `
        <div class="hub-modal">
            <button class="hub-close" aria-label="Close">&times;</button>

            <h2>🎓 Student Login</h2>

            <form id="loginForm">
                <input type="text" id="studentName"
                    placeholder="Enter your name" required>

                <input type="email" id="studentEmail"
                    placeholder="Enter your email" required>

                <input type="password" id="studentPassword"
                    placeholder="Enter password" required>

                <button type="submit" class="hub-ok">Login</button>
            </form>

            <p class="login-note">
                Demo login only — no real account authentication.
            </p>
        </div>
    `;

    document.body.appendChild(modal);

    modal.querySelector(".hub-close")
        .addEventListener("click", closeModal);

    modal.addEventListener("click", function(event) {
        if (event.target === modal) closeModal();
    });

    modal.querySelector("#loginForm")
        .addEventListener("submit", function(event) {
            event.preventDefault();

            const profile = {
                name: modal.querySelector("#studentName").value.trim(),
                email: modal.querySelector("#studentEmail").value.trim()
            };

            if (!profile.name || !profile.email) return;

            localStorage.setItem(
                "studentHubProfile",
                JSON.stringify(profile)
            );

            showDashboard(profile);
        });

    document.addEventListener("keydown", handleEscape);
}

function showDashboard(profile) {
    closeModal();

    const modal = document.createElement("div");
    modal.className = "hub-modal-overlay";
    modal.id = "hubModal";

    modal.innerHTML = `
        <div class="hub-modal student-dashboard">
            <button class="hub-close" aria-label="Close">&times;</button>

            <h2>🎓 Student Dashboard</h2>
            <p class="dashboard-welcome">Welcome back!</p>

            <div class="dashboard-profile">
                <div class="dashboard-avatar">👤</div>
                <div>
                    <h3 id="dashboardName"></h3>
                    <p id="dashboardEmail"></p>
                </div>
            </div>

            <div class="dashboard-stats">
                <div class="dashboard-stat">
                    <h3 id="eventCount">0</h3>
                    <p>Events</p>
                </div>

                <div class="dashboard-stat">
                    <h3 id="noticeCount">0</h3>
                    <p>Notices</p>
                </div>

                <div class="dashboard-stat">
                    <h3>4</h3>
                    <p>Study Subjects</p>
                </div>
            </div>

            <div class="dashboard-section">
                <h3>📅 Upcoming Events</h3>
                <div id="dashboardEvents"></div>
            </div>

            <div class="dashboard-section">
                <h3>🔔 Recent Notices</h3>
                <div id="dashboardNotices"></div>
            </div>

            <div class="dashboard-actions">
                <button id="openEvents">View Events</button>
                <button id="openMaterials">Study Materials</button>
                <button id="logoutButton" class="logout-btn">Logout</button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    modal.querySelector("#dashboardName").textContent = profile.name;
    modal.querySelector("#dashboardEmail").textContent = profile.email;

    const events = getEvents();
    const notices = getNotices();
    const today = new Date().toLocaleDateString("en-CA");

    const upcomingEvents = events
        .filter(event => event.date >= today)
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, 3);

    modal.querySelector("#eventCount").textContent = events.length;
    modal.querySelector("#noticeCount").textContent = notices.length;

    const eventContainer = modal.querySelector("#dashboardEvents");

    if (upcomingEvents.length === 0) {
        eventContainer.textContent = "No upcoming events.";
    } else {
        upcomingEvents.forEach(event => {
            const item = document.createElement("p");
            item.textContent = "📌 " + event.title + " — " + event.date;
            eventContainer.appendChild(item);
        });
    }

    const noticeContainer = modal.querySelector("#dashboardNotices");

    if (notices.length === 0) {
        noticeContainer.textContent = "No recent notices.";
    } else {
        notices.slice(0, 3).forEach(notice => {
            const item = document.createElement("p");
            item.textContent = "🔔 " + notice.title;
            noticeContainer.appendChild(item);
        });
    }

    modal.querySelector(".hub-close")
        .addEventListener("click", closeModal);

    modal.addEventListener("click", function(event) {
        if (event.target === modal) closeModal();
    });

    modal.querySelector("#openEvents").addEventListener("click", showEvents);

    modal.querySelector("#openMaterials")
        .addEventListener("click", showStudyMaterials);

    modal.querySelector("#logoutButton")
        .addEventListener("click", function() {
            localStorage.removeItem("studentHubProfile");
            closeModal();
            showToast("You have logged out successfully.");
        });

    document.addEventListener("keydown", handleEscape);
}










// =================================
// TOAST NOTIFICATION
// =================================

function showToast(message) {

    // Remove previous toast
    const oldToast = document.getElementById("hubToast");

    if (oldToast) {
        oldToast.remove();
    }

    const toast = document.createElement("div");
    toast.id = "hubToast";
    toast.className = "hub-toast";
    toast.textContent = message;

    document.body.appendChild(toast);

    setTimeout(function () {
        toast.classList.add("show");
    }, 10);

    setTimeout(function () {
        toast.classList.remove("show");

        setTimeout(function () {
            toast.remove();
        }, 300);

    }, 3000);
}


 // New study materials


/* =================================
   STUDY MATERIALS SECTION 2
================================= */

function showStudyMaterials() {

    closeModal();

    const materials = [
        {
            subject: "Mathematics",
            description: "Formulas, chapter notes and solved problems.",
            file: "materials/math-notes.pdf",
            // file: "   .pdf",
            icon: "📐"
        },
        {
            subject: "Physics",
            description: "Physics concepts, equations and notes.",
            file: "materials/physics-notes.pdf",
            icon: "⚛️"
        },
        {
            subject: "Programming",
            description: "Programming basics, examples and practical notes.",
            file: "materials/programming-notes.pdf",
            icon: "💻"
        },
        {
            subject: "English",
            description: "Grammar, writing skills and literature notes.",
            file: "materials/english-notes.pdf",
            icon: "📝"
        }
    ];

    const modal = document.createElement("div");
    modal.className = "hub-modal-overlay";
    modal.id = "hubModal";

    modal.innerHTML = `
        <div class="hub-modal resource-modal">

            <button class="hub-close" aria-label="Close">&times;</button>

            <h2>📚 Study Materials</h2>
            <p>Find your notes and study resources below.</p>

            <input
                type="search"
                id="resourceSearch"
                placeholder="🔍 Search subjects..."
            >

            <div id="resourceList"></div>

        </div>
    `;

    document.body.appendChild(modal);

    const resourceList = modal.querySelector("#resourceList");
    const searchInput = modal.querySelector("#resourceSearch");

    // Display resources
    function displayMaterials(list) {

        resourceList.innerHTML = "";

        if (list.length === 0) {
            resourceList.innerHTML = `
                <p class="no-results">No subjects found.</p>
            `;
            return;
        }

        list.forEach(function (item) {

            const card = document.createElement("div");
            card.className = "resource-card";

            card.innerHTML = `
                <div class="resource-icon">${item.icon}</div>
                <div class="resource-info">
                    <h3></h3>
                    <p></p>
                    <a class="download-btn" download>
                        ⬇ Download Notes
                    </a>
                </div>
            `;

            // Insert text safely
            card.querySelector("h3").textContent = item.subject;
            card.querySelector("p").textContent = item.description;

            const downloadLink = card.querySelector(".download-btn");
            downloadLink.href = item.file;

            resourceList.appendChild(card);
        });
    }

    // Show all materials initially
    displayMaterials(materials);

    // Search materials
    searchInput.addEventListener("input", function () {

        const query = searchInput.value.toLowerCase().trim();

        const filteredMaterials = materials.filter(function (item) {
            return (
                item.subject.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query)
            );
        });

        displayMaterials(filteredMaterials);
    });

    // Close popup
    modal.querySelector(".hub-close").addEventListener("click", closeModal);

    // Close when clicking outside
    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Close with Escape key
    document.addEventListener("keydown", handleEscape);
}



//     New Notice 2



/* =================================
   STUDENT HUB - NOTICE BOARD  2
================================= */

// Sample notices
const defaultNotices = [
    {
        id: 1,
        title: "Semester Examination Notice",
        category: "Exam",
        message: "Semester examination form submission is now open. Students should complete the process before the deadline.",
        date: "2026-12-03"
    },
    {
        id: 2,
        title: "College Holiday Announcement",
        category: "Holiday",
        message: "Please check the official college calendar for holiday details.",
        date: "2026-12-02"
    },
    {
        id: 3,
        title: "Assignment Submission",
        category: "Assignment",
        message: "Students are requested to submit their pending assignments to their respective departments.",
        date: "2026-12-01"
    }
];

// Load notices from browser storage
function getNotices() {
    try {
        const saved = localStorage.getItem("studentHubNotices");

        if (saved === null) {
            return defaultNotices;
        }

        const parsed = JSON.parse(saved);

        return Array.isArray(parsed) ? parsed : defaultNotices;

    } catch (error) {
        console.error("Unable to load notices:", error);
        return defaultNotices;
    }
}

// Save notices
function saveNotices(notices) {
    localStorage.setItem(
        "studentHubNotices",
        JSON.stringify(notices)
    );
}

// Open Notice Board
function showNoticeBoard() {

    closeModal();

    let notices = getNotices();

    const modal = document.createElement("div");
    modal.className = "hub-modal-overlay";
    modal.id = "hubModal";

    modal.innerHTML = `
        <div class="hub-modal notice-modal">

            <button class="hub-close" aria-label="Close">&times;</button>

            <h2>🔔 Notice Board</h2>

            <p>Latest college announcements and updates.</p>

            <input
                type="search"
                id="noticeSearch"
                placeholder="🔍 Search notices..."
            >

            <select id="noticeFilter">
                <option value="All">All Categories</option>
                <option value="Exam">Examination</option>
                <option value="Holiday">Holiday</option>
                <option value="Assignment">Assignment</option>
                <option value="Event">Events</option>
                <option value="Other">Other</option>
            </select>

            <div id="noticeList"></div>

            <hr>

            <h3 class="add-notice-heading">➕ Add New Notice</h3>

            <form id="noticeForm">

                <input
                    type="text"
                    id="noticeTitle"
                    placeholder="Notice title"
                    max_length="100"
                    required
                >

                <select id="noticeCategory" required>
                    <option value="Exam">Examination</option>
                    <option value="Holiday">Holiday</option>
                    <option value="Assignment">Assignment</option>
                    <option value="Event">Event</option>
                    <option value="Other">Other</option>
                </select>

                <textarea
                    id="noticeMessage"
                    placeholder="Write your notice here..."
                    max_length ="1000"
                    rows="3"
                    required
                ></textarea>

                <input
                    type="date"
                    id="noticeDate"
                    required
                >

                <button type="submit" class="hub-ok">
                    Publish Notice
                </button>

            </form>

            <p class="notice-demo-note">
                Demo feature: notices are saved in this browser.
            </p>

        </div>
    `;

    document.body.appendChild(modal);

    const noticeList = modal.querySelector("#noticeList");
    const searchInput = modal.querySelector("#noticeSearch");
    const filterSelect = modal.querySelector("#noticeFilter");
    const noticeForm = modal.querySelector("#noticeForm");

    // Set today's date
    modal.querySelector("#noticeDate").value =
        new Date().toLocaleDateString("en-CA");

    // Display notices
    function displayNotices() {

        noticeList.innerHTML = "";

        const searchText = searchInput.value.toLowerCase();
        const category = filterSelect.value;

        const filtered = notices.filter(function(notice) {

            const matchesSearch =
                notice.title.toLowerCase().includes(searchText) ||
                notice.message.toLowerCase().includes(searchText);

            const matchesCategory =
                category === "All" ||
                notice.category === category;

            return matchesSearch && matchesCategory;
        });

        if (filtered.length === 0) {
            const empty = document.createElement("p");
            empty.className = "no-notices";
            empty.textContent = "No notices found.";
            noticeList.appendChild(empty);
            return;
        }

        filtered.forEach(function(notice) {

            const card = document.createElement("div");
            card.className = "notice-card";

            const heading = document.createElement("h3");
            heading.textContent = notice.title;

            const categoryBadge = document.createElement("span");
            categoryBadge.className =
                "notice-category " +
                notice.category.toLowerCase();

            categoryBadge.textContent = notice.category;

            const message = document.createElement("p");
            message.textContent = notice.message;

            const date = document.createElement("small");
            date.textContent = "📅 " + notice.date;

            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-notice";
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", function() {

                const confirmed = confirm(
                    "Are you sure you want to delete this notice?"
                );

                if (confirmed) {

                    notices = notices.filter(function(item) {
                        return item.id !== notice.id;
                    });

                    saveNotices(notices);
                    displayNotices();
                }
            });

            card.appendChild(heading);
            card.appendChild(categoryBadge);
            card.appendChild(message);
            card.appendChild(date);
            card.appendChild(deleteButton);

            noticeList.appendChild(card);
        });
    }

    // Search notices
    searchInput.addEventListener("input", displayNotices);

    // Filter notices
    filterSelect.addEventListener("change", displayNotices);

    // Add a new notice
    noticeForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const title = modal.querySelector("#noticeTitle").value.trim();
        const category = modal.querySelector("#noticeCategory").value;
        const message = modal.querySelector("#noticeMessage").value.trim();
        const date = modal.querySelector("#noticeDate").value;

        if (!title || !message || !date) {
            alert("Please fill in all notice details.");
            return;
        }

        const newNotice = {
            id: Date.now(),
            title: title,
            category: category,
            message: message,
            date: date
        };

        notices.unshift(newNotice);

        saveNotices(notices);

        noticeForm.reset();

        modal.querySelector("#noticeDate").value =
            new Date().toLocaleDateString("en-CA");

        filterSelect.value = "All";
        searchInput.value = "";

        displayNotices();

        alert("Your notice has been published!");
    });

    // Close popup
    modal.querySelector(".hub-close").addEventListener(
        "click",
        closeModal
    );

    modal.addEventListener("click", function(event) {

        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", handleEscape);

    // Initial display
    displayNotices();
}



//      New  Event 2



// STUDENT HUB - EVENTS CALENDAR  2

const defaultEvents = [
    {
        id: 1,
        title: "Annual Sports Day",
        date: "2026-12-15",
        time: "10:00",
        category: "Sports",
        description: "A day full of exciting sports competitions."
    },
    {
        id: 2,
        title: "Web Development Workshop",
        date: "2026-12-20",
        time: "11:00",
        category: "Workshop",
        description: "Learn the basics of modern web development."
    },
    {
        id: 3,
        title: "Cultural Fest",
        date: "2026-12-25",
        time: "09:00",
        category: "Cultural",
        description: "Enjoy music, dance and cultural performances."
    }
];

function getEvents() {
    try {
        const saved = localStorage.getItem("studentHubEvents");
        if (saved === null) return defaultEvents;

        const events = JSON.parse(saved);
        return Array.isArray(events) ? events : defaultEvents;
    } catch (error) {
        return defaultEvents;
    }
}

function saveEvents(events) {
    localStorage.setItem("studentHubEvents", JSON.stringify(events));
}

function showEvents() {
    closeModal();

    // const modal = document.createElement("div");
    // modal.id = "hubModal";
    // modal.className = "modal";

    // modal.innerHTML = `
    //     <div class="modal-content events-modal">
    //<span class="close-modal" onclick="closeModal()">&times;</span>

    // new changes for popup prblam

            const modal = document.createElement("div");
        modal.id = "hubModal";
        modal.className = "hub-modal-overlay";

        modal.innerHTML = `
            <div class="hub-modal events-modal">
            <button class="hub-close" aria-label="Close">&times;</button>


            



            <h2>📅 Events Calendar</h2>
            <p>Discover and manage upcoming college events.</p>

            <input
                type="text"
                id="eventSearch"
                placeholder="Search events..."
            >

            <select id="eventFilter">
                <option value="All">All Categories</option>
                <option value="Sports">Sports</option>
                <option value="Workshop">Workshop</option>
                <option value="Cultural">Cultural</option>
                <option value="Academic">Academic</option>
                <option value="Other">Other</option>
            </select>

            <div id="eventList"></div>

            <hr>

            <h3>Add a New Event</h3>

            <form id="eventForm">
                <input
                    type="text"
                    id="eventTitle"
                    placeholder="Event name"
                    required
                >

                <input
                    type="date"
                    id="eventDate"
                    required
                >

                <input
                    type="time"
                    id="eventTime"
                    required
                >

                <select id="eventCategory" required>
                    <option value="">Choose category</option>
                    <option value="Sports">Sports</option>
                    <option value="Workshop">Workshop</option>
                    <option value="Cultural">Cultural</option>
                    <option value="Academic">Academic</option>
                    <option value="Other">Other</option>
                </select>

                <textarea
                    id="eventDescription"
                    placeholder="Event description"
                    required
                ></textarea>

                <button type="submit">Add Event</button>
            </form>
        </div>
    `;

    document.body.appendChild(modal);



//   new added for new button  :   This ensures the close button works consistently with your other popups

    modal.querySelector(".hub-close")
    .addEventListener("click", closeModal);




    const eventList = document.getElementById("eventList");
    const searchInput = document.getElementById("eventSearch");
    const filterInput = document.getElementById("eventFilter");
    const eventForm = document.getElementById("eventForm");

    function renderEvents() {
        const search = searchInput.value.toLowerCase();
        const category = filterInput.value;

        const events = getEvents();

        const filtered = events.filter(event => {
            const matchesSearch =
                event.title.toLowerCase().includes(search) ||
                event.description.toLowerCase().includes(search);

            const matchesCategory =
                category === "All" || event.category === category;

            return matchesSearch && matchesCategory;
        });

        eventList.innerHTML = "";

        if (filtered.length === 0) {
            eventList.innerHTML = "<p>No events found.</p>";
            return;
        }

        filtered.sort((a, b) =>
            (a.date + a.time).localeCompare(b.date + b.time)
        );

        filtered.forEach(event => {
            const card = document.createElement("div");
            card.className = "event-card";

            const title = document.createElement("h3");
            title.textContent = event.title;

            const date = document.createElement("p");
            date.textContent = "📅 " + event.date;

            const time = document.createElement("p");
            time.textContent = "🕒 " + event.time;

            const categoryText = document.createElement("p");
            categoryText.textContent = "Category: " + event.category;

            const description = document.createElement("p");
            description.textContent = event.description;

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete Event";
            deleteButton.className = "delete-event";

            deleteButton.addEventListener("click", () => {
                if (confirm("Delete this event?")) {
                    const updated = getEvents().filter(
                        item => item.id !== event.id
                    );

                    saveEvents(updated);
                    renderEvents();
                }
            });

            card.append(
                title,
                date,
                time,
                categoryText,
                description,
                deleteButton
            );

            eventList.appendChild(card);
        });
    }

    searchInput.addEventListener("input", renderEvents);
    filterInput.addEventListener("change", renderEvents);

    eventForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const newEvent = {
            id: Date.now(),
            title: document.getElementById("eventTitle").value.trim(),
            date: document.getElementById("eventDate").value,
            time: document.getElementById("eventTime").value,
            category: document.getElementById("eventCategory").value,
            description: document.getElementById("eventDescription").value.trim()
        };

        if (!newEvent.title || !newEvent.date ||
            !newEvent.time || !newEvent.description) {
            alert("Please fill in all event details.");
            return;
        }

        const events = getEvents();
        events.push(newEvent);
        saveEvents(events);

        eventForm.reset();
        renderEvents();

        alert("Event added successfully!");
    });

    renderEvents();
}



















