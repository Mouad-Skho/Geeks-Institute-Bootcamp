const planets = [
    { name: "Mercury", color: "#8c7853", moons: [] },
    { name: "Venus",   color: "#e8b862", moons: [] },
    { name: "Earth",   color: "#2e7dd1", moons: ["Moon"] },
    { name: "Mars",    color: "#c1440e", moons: ["Phobos", "Deimos"] },
    { name: "Jupiter", color: "#d8ca9d", moons: ["Io", "Europa", "Ganymede", "Callisto"] },
    { name: "Saturn",  color: "#e3d9a6", moons: ["Titan", "Rhea", "Enceladus"] },
    { name: "Uranus",  color: "#a2d3de", moons: ["Titania", "Oberon"] },
    { name: "Neptune", color: "#3e5cd1", moons: ["Triton"] }
];

const section = document.querySelector(".listPlanets");

planets.forEach(planet => {
    const planetDiv = document.createElement("div");
    planetDiv.classList.add("planet");
    planetDiv.style.backgroundColor = planet.color;
    planetDiv.textContent = planet.name;

    planet.moons.forEach((moon, i) => {
        const moonDiv = document.createElement("div");
        moonDiv.classList.add("moon");
        moonDiv.textContent = moon;

        const angle = (360 / planet.moons.length) * i;
        moonDiv.style.transform = `rotate(${angle}deg) translate(80px) rotate(-${angle}deg)`;

        planetDiv.appendChild(moonDiv);
    });

    section.appendChild(planetDiv);
});