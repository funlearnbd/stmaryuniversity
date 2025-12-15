document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. MOBILE MENU TOGGLE ---
    const hamburger = document.querySelector(".hamburger");
    const nav = document.querySelector("#main-nav");

    hamburger.addEventListener("click", () => {
        nav.classList.toggle("active");
    });

    // --- 2. DYNAMIC NEWS DATA (Real Content based on History) ---
    const newsData = [
        {
            title: "Faculty of Human Development Expands",
            date: "Dec 14, 2025",
            // Image: Students collaborating
            image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            excerpt: "Since its addition in 2019, the faculty has grown to serve hundreds of students in Juba."
        },
        {
            title: "Graduation Ceremony 2025",
            date: "Dec 10, 2025",
            // Image: Graduation / Success
            image: "https://images.unsplash.com/photo-1627556722098-b86e87a95e0e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            excerpt: "Celebrating the achievements of our graduates from the Faculty of Education."
        },
        {
            title: "Community Outreach Program",
            date: "Dec 05, 2025",
            // Image: Community work / Hands
            image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
            excerpt: "St. Mary's students continue the tradition of service in Central Equatoria."
        }
    ];

    const newsContainer = document.getElementById("news-container");

    newsData.forEach(item => {
        const newsCard = `
            <div class="news-card">
                <div class="news-img" style="background-image: url('${item.image}');"></div>
                <div class="news-content">
                    <span class="news-date">${item.date}</span>
                    <h3>${item.title}</h3>
                    <p>${item.excerpt}</p>
                    <br>
                    <a href="#" class="news-link">Read More &rarr;</a>
                </div>
            </div>
        `;
        newsContainer.innerHTML += newsCard;
    });

    // --- 3. DYNAMIC EVENTS DATA ---
    const eventsData = [
        {
            day: "18",
            month: "DEC",
            title: "Founder's Day Celebration",
            location: "Main Campus, Juba"
        },
        {
            day: "22",
            month: "DEC",
            title: "Rehabilitation Sciences Seminar",
            location: "Hall A"
        },
        {
            day: "10",
            month: "JAN",
            title: "New Semester Orientation",
            location: "Student Center"
        }
    ];

    const eventsContainer = document.getElementById("events-container");

    eventsData.forEach(event => {
        const eventItem = `
            <div class="event-item">
                <div class="event-date-box">
                    <span>${event.day}</span>
                    <small>${event.month}</small>
                </div>
                <div class="event-details">
                    <h3>${event.title}</h3>
                    <p><i class="fas fa-map-marker-alt"></i> ${event.location}</p>
                </div>
            </div>
        `;
        eventsContainer.innerHTML += eventItem;
    });
});