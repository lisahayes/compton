
var E_RATE1 = 2.67;
var E_HCF = 748;
var etype = "faucet";

function eSetType(t) {
  etype = t;
  var panels = document.querySelectorAll(".e-panel");
  for (var i = 0; i < panels.length; i++) { panels[i].classList.add("is-hidden"); panels[i].classList.remove("show"); }
  var p = document.getElementById("ep-" + t);
  if (p) { p.classList.remove("is-hidden"); p.classList.add("show"); }
  var tabs = document.querySelectorAll(".e-tab");
  for (var j = 0; j < tabs.length; j++) {
    tabs[j].classList.toggle("on", tabs[j].dataset.t === t);
  }
  eCalc();
}

function eSetDrips(n) {
  document.getElementById("e-drips").value = n;
  eCalc();
}

function eCalc() {
  var count = Math.max(1, parseInt(document.getElementById("e-count").value, 10) || 1);
  var gpd = 0;
  if (etype === "faucet") {
    var d = parseFloat(document.getElementById("e-drips").value) || 60;
    gpd = (d * 60 * 24) / 15140;
  } else if (etype === "toilet") {
    var ov = parseFloat(document.getElementById("e-toilet").value);
    gpd = isNaN(ov) ? 480 : ov;
  } else if (etype === "trickle") {
    gpd = (parseFloat(document.getElementById("e-gph").value) || 0) * 24;
  } else {
    gpd = (parseFloat(document.getElementById("e-igph").value) || 60) * 24;
  }
  gpd *= count;
  var gpm = gpd * 30.44;
  var cost = (gpm / E_HCF) * E_RATE1;
  var r = document.getElementById("e-result");
  r.innerHTML = "<strong class='e-big'>" + Math.round(gpm) + " gal/month</strong>"
    + "<br><span class='e-mut'>Water bill impact: <strong class='e-hi'>$" + cost.toFixed(2) + "/month</strong> (City of Compton 2014 Tier 1 rate; check your bill)</span>"
    + "<br><span class='e-small'>Sewer also billed on same statement. Call for combined rate.</span>";
  r.classList.remove("is-hidden");
}

document.addEventListener("DOMContentLoaded", function () {
  var els = document.querySelectorAll("#e-drips,#e-toilet,#e-gph,#e-igph,#e-count");
  for (var i = 0; i < els.length; i++) { els[i].addEventListener("input", eCalc); }
  eCalc();
});

document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-call]"); if (!b) return;
  var a = b.getAttribute("data-arg"); var n = Number(a);
  var fn = window[b.getAttribute("data-call")]; if (typeof fn === "function") fn(a !== "" && !isNaN(n) ? n : a);
});
