
var RISK_WEIGHTS = {
  "ck-bill": 3,
  "ck-sound": 3,
  "ck-warm": 3,
  "ck-meter": 3,
  "ck-floor": 2,
  "ck-pressure": 2,
  "ck-cracks": 2,
  "ck-yard": 2,
  "ck-age": 1
};

function calcRisk() {
  var sum = 0;
  var ids = Object.keys(RISK_WEIGHTS);
  for (var i = 0; i < ids.length; i++) {
    var el = document.getElementById(ids[i]);
    if (el && el.checked) { sum += RISK_WEIGHTS[ids[i]]; }
  }

  var bar = document.getElementById("risk-bar");
  var scoreEl = document.getElementById("risk-score");
  var result = document.getElementById("risk-result");
  var bandEl = document.getElementById("risk-band");
  var noteEl = document.getElementById("risk-note");
  var comNote = document.getElementById("risk-compton");
  var ctaEl = document.getElementById("risk-cta");

  if (bar) { bar.style.width = ((sum / 21) * 100) + "%"; }
  if (scoreEl) { scoreEl.textContent = sum + " / 21 points"; }

  var band, note, cls;
  if (sum <= 2) {
    cls = "t-sev-low";
    band = "Low Risk";
    note = "Likely not a slab leak. Check simpler sources first (toilet flapper, dripping faucet) and run the hidden water leak detector test.";
  } else if (sum <= 6) {
    cls = "t-sev-mod";
    band = "Moderate Risk";
    note = "Some signs present. A professional check is worthwhile before the leak worsens and costs more to repair.";
  } else if (sum <= 12) {
    cls = "t-sev-high";
    band = "High Risk";
    note = "Multiple strong indicators. Acoustic or electronic detection is recommended soon. The sooner a slab leak is confirmed, the smaller the opening needed to repair it.";
  } else {
    cls = "t-sev-sev";
    band = "Very High Risk";
    note = "Strong indicators of an active slab leak. If you hear running water with everything off, shut off your main water valve now and call.";
  }

  if (bandEl) { bandEl.textContent = band; }
  if (noteEl) { noteEl.textContent = note; }
  if (comNote) {
    comNote.classList.toggle("is-hidden", !(sum >= 3));
  }
  if (ctaEl) {
    ctaEl.classList.toggle("is-hidden", !(sum >= 3));
  }
  if (result) { result.classList.add("show"); result.classList.remove("is-hidden"); }
  var sev = document.getElementById("risk-sev");
  if (sev) { sev.className = "t-severity " + cls; }
}

document.addEventListener("DOMContentLoaded", function () {
  var checks = document.querySelectorAll(".risk-check");
  for (var i = 0; i < checks.length; i++) {
    checks[i].addEventListener("change", calcRisk);
  }
  calcRisk();
});
