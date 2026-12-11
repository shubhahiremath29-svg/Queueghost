// QueueGhost: beginner-friendly local prototype. Data is saved in this browser only.
const STORAGE_KEY = "queueghost_demo_v1";
const DEFAULT_SERVICE_MINUTES = 4;

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : { nextNumber: 1, waiting: [], serving: null, completed: [] };
  } catch (error) {
    return { nextNumber: 1, waiting: [], serving: null, completed: [] };
  }
}
let data = loadData();
let myTicketId = localStorage.getItem("queueghost_my_ticket") || "";

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  render();
}
function averageServiceMinutes() {
  if (data.completed.length === 0) return DEFAULT_SERVICE_MINUTES;
  const recent = data.completed.slice(-10);
  const total = recent.reduce((sum, item) => sum + item.duration, 0);
  return Math.max(1, total / recent.length);
}
function formatMinutes(value) {
  if (value <= 0) return "Your turn now";
  return Math.ceil(value) + " min";
}
function estimateForPosition(position) {
  return position * averageServiceMinutes();
}
function confidence() {
  if (data.completed.length >= 8) return "High";
  if (data.completed.length >= 3) return "Medium";
  return "Low";
}
function makeTicketId(number) {
  return "QG-" + String(number).padStart(3, "0");
}
function joinQueue(name, service) {
  const ticket = {
    id: makeTicketId(data.nextNumber++),
    name: name.trim() || "Guest",
    service,
    joinedAt: Date.now(),
    status: "Waiting"
  };
  data.waiting.push(ticket);
  myTicketId = ticket.id;
  localStorage.setItem("queueghost_my_ticket", myTicketId);
  saveData();
  showMyTicket();
}
function showMyTicket() {
  const all = [...data.waiting, ...(data.serving ? [data.serving] : [])];
  const ticket = all.find(item => item.id === myTicketId);
  const number = document.getElementById("ticketNumber");
  const status = document.getElementById("ticketStatus");
  const wait = document.getElementById("visitorWait");
  const qr = document.getElementById("ticketQr");
  if (!ticket) {
    number.textContent = "---";
    status.textContent = myTicketId ? "This ticket is no longer active." : "Your ticket will appear here.";
    wait.textContent = "--";
    qr.innerHTML = "";
    return;
  }
  number.textContent = ticket.id;
  status.textContent = ticket.status === "Serving" ? "You are being served." : "You are in the queue.";
  const position = ticket.status === "Serving" ? 0 : data.waiting.findIndex(item => item.id === ticket.id) + (data.serving ? 0 : 0);
  wait.textContent = ticket.status === "Serving" ? "Your turn now" : formatMinutes(Math.max(0, position) * averageServiceMinutes());
  qr.innerHTML = "";
  if (window.QRCode) new QRCode(qr, { text: location.href.split("?")[0] + "?ticket=" + encodeURIComponent(ticket.id), width: 110, height: 110 });
}
function render() {
  const avg = averageServiceMinutes();
  const count = data.waiting.length;
  document.getElementById("visitorQueueCount").textContent = count + (count === 1 ? " person waiting" : " people waiting");
  document.getElementById("visitorAverage").textContent = avg.toFixed(1) + " min/person";
  document.getElementById("nowServing").textContent = data.serving ? data.serving.id : "---";
  document.getElementById("servingName").textContent = data.serving ? data.serving.name + " · " + data.serving.service : "No visitor is being served.";
  document.getElementById("staffCount").textContent = count + " waiting";
  document.getElementById("statWaiting").textContent = count;
  document.getElementById("statCompleted").textContent = data.completed.length;
  document.getElementById("statAverage").textContent = data.completed.length ? avg.toFixed(1) + " min" : "Starter: 4 min";
  document.getElementById("statConfidence").textContent = confidence();
  document.getElementById("confidenceNote").textContent = "Confidence is " + confidence().toLowerCase() + " because " + data.completed.length + " visits have been completed. More completed visits can make the average more representative.";
  const table = document.getElementById("queueTable");
  if (!count) table.innerHTML = '<tr><td colspan="5" class="empty">No visitors waiting.</td></tr>';
  else table.innerHTML = data.waiting.map((item, index) => `<tr><td><strong>${escapeHtml(item.id)}</strong></td><td>${escapeHtml(item.name)}</td><td>${escapeHtml(item.service)}</td><td>${new Date(item.joinedAt).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</td><td><span class="pill warning">Waiting · ~${Math.ceil((index + (data.serving ? 0 : 0)) * avg)} min</span></td></tr>`).join("");
  const history = document.getElementById("historyList");
  history.innerHTML = data.completed.length ? data.completed.slice(-8).reverse().map(item => `<div class="history-item"><span>${escapeHtml(item.id)} · ${escapeHtml(item.name)}</span><strong>${item.duration.toFixed(1)} min</strong></div>`).join("") : '<p class="muted">No completed visits yet.</p>';
  showMyTicket();
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
document.getElementById("joinBtn").addEventListener("click", () => {
  joinQueue(document.getElementById("visitorName").value, document.getElementById("serviceType").value);
});
document.getElementById("callNextBtn").addEventListener("click", () => {
  if (data.serving) { alert("Complete the current visitor before calling the next one."); return; }
  if (!data.waiting.length) { alert("The queue is empty."); return; }
  data.serving = data.waiting.shift();
  data.serving.status = "Serving";
  data.serving.startedAt = Date.now();
  saveData();
});
document.getElementById("completeBtn").addEventListener("click", () => {
  if (!data.serving) { alert("There is no active visitor."); return; }
  const duration = Math.max(0.5, (Date.now() - data.serving.startedAt) / 60000);
  data.completed.push({ id: data.serving.id, name: data.serving.name, duration, completedAt: Date.now() });
  data.serving = null;
  saveData();
});
document.getElementById("addDemoBtn").addEventListener("click", () => {
  joinQueue("Demo visitor " + data.nextNumber, "General enquiry");
});
document.getElementById("resetBtn").addEventListener("click", () => {
  if (!confirm("Reset all QueueGhost demo data in this browser?")) return;
  data = { nextNumber: 1, waiting: [], serving: null, completed: [] };
  myTicketId = "";
  localStorage.removeItem("queueghost_my_ticket");
  saveData();
});
document.getElementById("copyLinkBtn").addEventListener("click", async () => {
  const link = location.href.split("?")[0];
  try { await navigator.clipboard.writeText(link); document.getElementById("copyMessage").textContent = "Page link copied."; }
  catch (error) { document.getElementById("copyMessage").textContent = "Copy unavailable. Copy the address from your browser bar."; }
});
document.querySelectorAll(".tab").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".tab").forEach(tab => tab.classList.remove("active"));
  document.querySelectorAll(".panel").forEach(panel => panel.classList.remove("active"));
  button.classList.add("active");
  document.getElementById(button.dataset.tab).classList.add("active");
}));
if (window.QRCode) {
  new QRCode(document.getElementById("joinQr"), { text: location.href.split("?")[0], width: 130, height: 130 });
}
const params = new URLSearchParams(location.search);
if (params.has("ticket")) myTicketId = params.get("ticket");
render();
// Refresh this page when another tab on this same browser changes local demo data.
window.addEventListener("storage", event => {
  if (event.key === STORAGE_KEY) { data = loadData(); render(); }
});
