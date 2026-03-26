let tickets = [
  { title: "Login issue", desc: "Cannot login", priority: "High" },
  { title: "Bug report", desc: "UI glitch", priority: "Medium" },
  { title: "Feature request", desc: "Add dark mode", priority: "Low" },
  { title: "Payment error", desc: "Transaction failed", priority: "High" },
  { title: "Slow loading", desc: "Dashboard slow", priority: "Medium" }
];

const ticketList = document.getElementById("ticketList");
const createBtn = document.getElementById("createBtn");
const errorDiv = document.getElementById("error");

function renderTickets() {
  ticketList.innerHTML = "";

  tickets.forEach((ticket, index) => {
    const div = document.createElement("div");
    div.className = "ticket";

    div.innerHTML = `
      <strong>${ticket.title}</strong><br>
      ${ticket.desc}<br>
      Priority: ${ticket.priority}<br>
      <button onclick="deleteTicket(${index})">Delete</button>
    `;

    ticketList.appendChild(div);
  });
}

function addTicket() {
  const title = document.getElementById("title").value.trim();
  const desc = document.getElementById("description").value;
  const priority = document.getElementById("priority").value;

  if (title === "") {
    errorDiv.textContent = "Ticket subject is required.";
    return;
  }

  errorDiv.textContent = "";

  tickets.push({ title, desc, priority });

  document.getElementById("title").value = "";
  document.getElementById("description").value = "";

  renderTickets();
}

function deleteTicket(index) {
  tickets.splice(index, 1);
  renderTickets();
}

createBtn.addEventListener("click", addTicket);

renderTickets();
