// script.js

// Simulated energy data
let usage = 120; // kWh
let renewable = 35; // %
let communitySaved = 200; // kWh

// Update dashboard
document.getElementById("usage").textContent = `Current Usage: ${usage} kWh`;
document.getElementById("renewable").textContent = `Renewable Contribution: ${renewable}%`;
document.getElementById("progress").value = communitySaved;

// Energy tips (10 points)
const tips = [
  "Switch off lights when not in use.",
  "Use energy-efficient LED bulbs.",
  "Unplug chargers and devices when not charging.",
  "Run washing machines with full loads.",
  "Use solar panels to generate clean energy.",
  "Turn off appliances instead of leaving them on standby.",
  "Insulate your home to reduce heating/cooling needs.",
  "Use ceiling fans instead of air conditioning when possible.",
  "Cook with energy-efficient appliances like pressure cookers.",
  "Harvest rainwater and use gravity-fed systems to save pump energy."
];

const tipsList = document.getElementById("tips-list");
const showTipsBtn = document.getElementById("showTipsBtn");

// Toggle tips on button click
let tipsVisible = false;

showTipsBtn.addEventListener("click", () => {
  if (!tipsVisible) {
    tipsList.innerHTML = "";
    tips.forEach(tip => {
      const li = document.createElement("li");
      li.textContent = tip;
      tipsList.appendChild(li);
    });
    tipsList.style.display = "block";
    showTipsBtn.textContent = "Hide Tips";
    tipsVisible = true;
  } else {
    tipsList.style.display = "none";
    showTipsBtn.textContent = "Show Tips";
    tipsVisible = false;
  }
});
