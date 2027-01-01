
const projects = [
    {
        number: "01",
        name: "RoboSwarmCpp",
        category: "MULTI-ROBOT SIMULATION",
        description:
            "A C++ swarm simulation exploring collective movement, obstacle avoidance and coordination between autonomous robots.",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=85",
        visual: "SWARM / 01",
        link: "https://github.com/boutalebimen317-stack/RoboSwarmCpp"
    },
    {
        number: "02",
        name: "RoboPilot",
        category: "ROBOTICS / NAVIGATION",
        description:
            "A robotics project focused on autonomous navigation, control, obstacle avoidance and simulation.",
        image: "https://images.unsplash.com/photo-1535378620166-273708d44e4c?auto=format&fit=crop&w=1200&q=85",
        visual: "MOTION / 02",
        link: "https://github.com/boutalebimen317-stack/Robopilot-"
    },
    {
        number: "03",
        name: "Chirou",
        category: "RUST / DESKTOP COMPANION",
        description:
            "A desktop companion built with Rust, bringing local interaction and a distinct personality into a small digital experience.",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
        visual: "COMPANION / 03",
        link: "https://github.com/boutalebimen317-stack/chirou_rob-"
    }
];

const projectList = document.querySelector("#project-list");

if (projectList) {
    projects.forEach((project) => {
        const card = document.createElement("article");
        card.className = "project-card";

        card.innerHTML = `
            <div class="project-image">
                <img
                    src="${project.image}"
                    alt="${project.name}"
                    loading="lazy"
                >

                <div class="project-overlay">
                    <span>${project.visual}</span>
                </div>
            </div>

            <div class="project-meta">
                <span>${project.category}</span>
                <span>NO. ${project.number}</span>
            </div>

            <h3>${project.name}</h3>

            <p>${project.description}</p>

            <a
                href="${project.link}"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View ${project.name} GitHub repository"
            >
                VIEW REPOSITORY <span>↗</span>
            </a>
        `;

        projectList.appendChild(card);
    });
}

/* TRANSPARENT SCROLLING NAVIGATION */

const header = document.querySelector(".header");

if (header) {
    const updateHeader = () => {
        header.classList.toggle("scrolled", window.scrollY > 40);
    };

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();
}
