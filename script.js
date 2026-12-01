const buses = [
    {id:1, route: "มหาวิทยาลัย ไป สถานีรถไฟฟ้า", time: "08:00", seats: 20},
    {id:2, route: "สถานีรถไฟฟ้า ไป มหาวิทยาลัย", time: "09:30", seats: 12},
    {id:3, route: "มหาวิทยาลัย ไป หอพัก", time: "12:00", seats: 0},
    {id:4, route: "หอพัก ไป สถานีรถไฟฟ้า", time: "16:30", seats: 8},
    {id:5, route: "สถานีรถไฟฟ้า ไป bigC", time: "16:30", seats: 0}
];

const scheduleList = document.getElementById("schedule-list");

for (const bus of buses) {
    const card = document.createElement("div");
    card.className = "bus-card";

    let seatText = bus.seats;
    if (bus.seats === 0) {
        seatText = "เต็มแล้ว";
        card.classList.add("full");
    }

    card.innerHTML = `
        <h3>${bus.time}</h3>
        <p>สาย: ${bus.route}</p>
        <p>ที่นั่งว่าง: ${seatText}</p>
    `;

    scheduleList.appendChild(card);
}