
var T2_RATE1 = 2.67;
var T2_RATE2 = 3.09;
var T2_TIER_BREAK = 20;
var HCF_GAL2 = 748;
var ltype = "faucet";
var dripsPerMin = 60;

function t2SetType(t) {
  ltype = t;
  var panels = document.querySelectorAll(".ltype-panel");
  for (var i = 0; i < panels.length; i++) { panels[i].classList.remove("show"); panels[i].classList.add("is-hidden"); }
  var active = document.getElementById("t2-panel-" + t);
  if (active) { active.classList.add("show"); active.classList.remove("is-hidden"); }
  var tabs = document.querySelectorAll(".t2-tab");
  for (var j = 0; j < tabs.length; j++) {
    tabs[j].classList.toggle("on", tabs[j].dataset.t === t);
  }
  t2Calc();
}

function t2SetDrips(n) {
  dripsPerMin = n;
  document.getElementById("t2-drips").value = n;
  var btns = document.querySelectorAll(".t2-drip-btn");
  for (var i = 0; i < btns.length; i++) {
    btns[i].classList.toggle("on", parseInt(btns[i].dataset.d, 10) === n);
  }
  t2Calc();
}

function t2Calc() {
  var count = Math.max(1, parseInt(document.getElementById("t2-count").value, 10) || 1);
  var gpd = 0;

  if (ltype === "faucet") {
    var d = parseFloat(document.getElementById("t2-drips").value) || 60;
    dripsPerMin = d;
    gpd = (d * 60 * 24) / 15140;
  } else if (ltype === "toilet") {
    var ov = parseFloat(document.getElementById("t2-toilet-ov").value);
    gpd = isNaN(ov) ? 480 : ov;
  } else if (ltype === "trickle") {
    var gph = parseFloat(document.getElementById("t2-gph").value) || 0;
    gpd = gph * 24;
  } else if (ltype === "irrigation") {
    var igph = parseFloat(document.getElementById("t2-igph").value) || 60;
    gpd = igph * 24;
  }

  gpd = gpd * count;

  var gpm = gpd * 30.44;
  var gpy = gpd * 365;
  var hcf = gpm / HCF_GAL2;
  var cost = hcf * (parseFloat(document.getElementById("t2-rate").value) || T2_RATE1);
  var costY = cost * 12;

  var result = document.getElementById("t2-result");
  result.classList.add("show"); result.classList.remove("is-hidden");

  document.getElementById("t2-gpd").textContent = gpd.toFixed(1) + " gal/day";
  document.getElementById("t2-gpm").textContent = Math.round(gpm) + " gal/month";
  document.getElementById("t2-gpy").textContent = Math.round(gpy) + " gal/year";
  document.getElementById("t2-cost-m").textContent = "$" + cost.toFixed(2) + "/month";
  document.getElementById("t2-cost-y").textContent = "$" + costY.toFixed(2) + "/year";

  var tierNote = document.getElementById("t2-tier-note");
  if (hcf >= T2_TIER_BREAK) {
    tierNote.textContent = "At this rate your monthly use may enter Tier 2 ($" + T2_RATE2.toFixed(2) + "/HCF). City of Compton Tier 2 begins at 20 HCF (14,960 gallons) per month. Check your own bill for current rates.";
    tierNote.classList.remove("is-hidden");
  } else {
    tierNote.classList.add("is-hidden");
  }

  var irrigNote = document.getElementById("t2-irrig-note");
  irrigNote.classList.toggle("is-hidden", !(ltype === "irrigation"));

  var eqv = document.getElementById("t2-equiv");
  if (gpy > 1000) {
    eqv.textContent = "That is equivalent to " + Math.round(gpy / 1000) + " bathtubs of water wasted every year.";
  } else {
    eqv.textContent = "That is " + Math.round(gpy) + " gallons wasted per year.";
  }
}

document.addEventListener("DOMContentLoaded", function () {
  var inputs = document.querySelectorAll("#t2-drips,#t2-toilet-ov,#t2-gph,#t2-igph,#t2-count,#t2-rate");
  for (var i = 0; i < inputs.length; i++) {
    inputs[i].addEventListener("input", t2Calc);
  }
  t2Calc();
});

document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-call]"); if (!b) return;
  var a = b.getAttribute("data-arg"); var n = Number(a);
  var fn = window[b.getAttribute("data-call")]; if (typeof fn === "function") fn(a !== "" && !isNaN(n) ? n : a);
});
