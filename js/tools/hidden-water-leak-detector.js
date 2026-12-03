function rateOf(id) { var v = parseFloat(document.getElementById(id).value); return v > 0 ? v : NaN; }
function money(n, suf) { return isNaN(n) ? "Enter your rate" : "$" + n.toFixed(2) + suf; }

var HCF_GAL = 748;
var leakUnit = "gallons";

function t1SetUnit(u) {
  leakUnit = u;
  var btns = document.querySelectorAll(".t1-unit-btn");
  for (var i = 0; i < btns.length; i++) {
    btns[i].classList.toggle("on", btns[i].dataset.u === u);
  }
  t1Calc();
}

function t1Calc() {
  var r1 = parseFloat(document.getElementById("t1-r1").value);
  var r2 = parseFloat(document.getElementById("t1-r2").value);
  var hrs = parseFloat(document.getElementById("t1-hrs").value) || 0;
  var mins = parseFloat(document.getElementById("t1-mins").value) || 0;
  var elapsed = hrs + mins / 60;
  var result = document.getElementById("t1-result");
  var noLeak = document.getElementById("t1-no-leak");
  var hasLeak = document.getElementById("t1-has-leak");

  if (isNaN(r1) || isNaN(r2) || elapsed <= 0) {
    result.classList.remove("show"); result.classList.add("is-hidden");
    return;
  }

  var diff = r2 - r1;
  var gallons = leakUnit === "hcf" ? diff * HCF_GAL : diff;

  result.classList.add("show"); result.classList.remove("is-hidden");

  if (gallons <= 0) {
    noLeak.classList.remove("is-hidden");
    hasLeak.classList.add("is-hidden");
    return;
  }

  noLeak.classList.add("is-hidden");
  hasLeak.classList.remove("is-hidden");

  var gph = gallons / elapsed;
  var gpd = gph * 24;
  var gpm = gpd * 30.44;
  var gpy = gpd * 365;
  var hcf = gpm / HCF_GAL;
  var cost = hcf * rateOf("t1-rate");

  document.getElementById("t1-gph").textContent = gph.toFixed(2) + " gal/hr";
  document.getElementById("t1-gpd").textContent = gpd.toFixed(1) + " gal/day";
  document.getElementById("t1-gpm").textContent = Math.round(gpm) + " gal/month";
  document.getElementById("t1-cost").textContent = money(cost, "/month");

  var sevEl = document.getElementById("t1-severity");
  var sevMsg, sevCls;
  if (gph <= 1) {
    sevCls = "t-sev-low";
    sevMsg = "Minor leak (under 1 gal/hr). Most likely a dripping faucet, worn supply line, or slow toilet flapper. Check the easiest suspects first.";
  } else if (gph <= 8) {
    sevCls = "t-sev-mod";
    sevMsg = "Moderate leak (1 to 8 gal/hr). A running toilet can waste 2 to 8 gallons per hour. Check all toilets with the dye test before looking deeper.";
  } else if (gph <= 40) {
    sevCls = "t-sev-high";
    sevMsg = "Significant leak (8 to 40 gal/hr). This rate points to a slab leak, main water line, or irrigation failure. In older Compton homes with original copper plumbing, a pipe failure under the slab is the most common cause at this rate. Turn off your main and call.";
  } else {
    sevCls = "t-sev-sev";
    sevMsg = "Severe active leak (over 40 gal/hr). Shut off your main water valve immediately, then call.";
  }
  sevEl.className = "t-severity " + sevCls;
  sevEl.textContent = sevMsg;
}

document.addEventListener("DOMContentLoaded", function () {
  var inputs = document.querySelectorAll("#t1-r1,#t1-r2,#t1-hrs,#t1-mins,#t1-rate");
  for (var i = 0; i < inputs.length; i++) {
    inputs[i].addEventListener("input", t1Calc);
  }
});

document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-call]"); if (!b) return;
  var a = b.getAttribute("data-arg"); var n = Number(a);
  var fn = window[b.getAttribute("data-call")]; if (typeof fn === "function") fn(a !== "" && !isNaN(n) ? n : a);
});
