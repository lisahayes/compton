function rateOf(id) { var v = parseFloat(document.getElementById(id).value); return v > 0 ? v : NaN; }
function money(n, suf) { return isNaN(n) ? "Enter your rate" : "$" + n.toFixed(2) + suf; }

var POOL_GAL = 748;

function poolSetShape(s) {
  var panels = document.querySelectorAll(".shape-panel");
  for (var i = 0; i < panels.length; i++) { panels[i].classList.remove("active"); }
  var p = document.getElementById("sp-" + s);
  if (p) { p.classList.add("active"); }
  var btns = document.querySelectorAll(".shape-btn");
  for (var j = 0; j < btns.length; j++) {
    btns[j].classList.toggle("on", btns[j].dataset.s === s);
  }
  poolCalc();
}

function poolCalc() {
  var shape = "rectangular";
  var activeSp = document.querySelector(".shape-btn.on");
  if (activeSp) { shape = activeSp.dataset.s; }

  var sqft = 0;
  if (shape === "rectangular") {
    var l = parseFloat(document.getElementById("p-len").value) || 0;
    var w = parseFloat(document.getElementById("p-wid").value) || 0;
    sqft = l * w;
  } else if (shape === "oval") {
    var ol = parseFloat(document.getElementById("p-olen").value) || 0;
    var ow = parseFloat(document.getElementById("p-owid").value) || 0;
    sqft = ol * ow * 0.785;
  } else {
    sqft = parseFloat(document.getElementById("p-area").value) || 0;
  }

  var bucketDrop = parseFloat(document.getElementById("p-bucket").value);
  var poolDrop = parseFloat(document.getElementById("p-pool").value);

  var result = document.getElementById("pool-result");
  if (isNaN(bucketDrop) || isNaN(poolDrop) || sqft <= 0) {
    result.classList.remove("show"); result.classList.add("is-hidden");
    return;
  }

  var leakIn = Math.max(0, poolDrop - bucketDrop);
  var gpd = sqft * leakIn * 0.6233;
  var gpm = gpd * 30.44;
  var hcf = gpm / POOL_GAL;
  var cost = hcf * rateOf("p-rate");

  result.classList.add("show"); result.classList.remove("is-hidden");

  document.getElementById("p-bucket-out").textContent = bucketDrop.toFixed(2) + " inches (estimated evaporation rate)";
  document.getElementById("p-leak-out").textContent = leakIn > 0 ? (leakIn.toFixed(3) + " inches more than bucket") : "No excess loss beyond evaporation";
  document.getElementById("p-gpd-out").textContent = leakIn > 0 ? (gpd.toFixed(1) + " gallons/day") : "0 (no leak detected)";
  document.getElementById("p-cost-out").textContent = leakIn > 0 ? (money(cost, "/month at the rate entered")) : "$0";

  var verdict = document.getElementById("p-verdict");
  var verdictMsg, verdictCls;
  if (leakIn <= 0) {
    verdictCls = "t-sev-low";
    verdictMsg = "No leak detected. The difference is within normal evaporation. South LA pools can lose up to a quarter inch per day in summer. Retest on a cooler, calmer day if the level keeps dropping.";
  } else if (leakIn <= 0.25) {
    verdictCls = "t-sev-mod";
    verdictMsg = "Borderline. The difference is small enough to be weather or splash variation. Retest on a calm, no-swim day to confirm before calling a technician.";
  } else if (leakIn <= 0.5) {
    verdictCls = "t-sev-high";
    verdictMsg = "Possible leak. Your pool is losing more than evaporation accounts for. Retest on a calm day to confirm, then consider a professional pressure test of the plumbing lines.";
  } else {
    verdictCls = "t-sev-sev";
    verdictMsg = "Likely leak. This loss is well above normal evaporation. Call for professional pool leak detection. The sooner the source is confirmed, the less water and money are wasted.";
  }
  verdict.className = "t-severity " + verdictCls;
  verdict.textContent = verdictMsg;
}

document.addEventListener("DOMContentLoaded", function () {
  var inputs = document.querySelectorAll("#p-len,#p-wid,#p-olen,#p-owid,#p-area,#p-bucket,#p-pool,#p-rate");
  for (var i = 0; i < inputs.length; i++) {
    inputs[i].addEventListener("input", poolCalc);
  }
});

document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-call]"); if (!b) return;
  var a = b.getAttribute("data-arg"); var n = Number(a);
  var fn = window[b.getAttribute("data-call")]; if (typeof fn === "function") fn(a !== "" && !isNaN(n) ? n : a);
});
