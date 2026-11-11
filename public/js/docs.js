// Mounts BLine path replays wherever a page has <div data-replay="...">. Each replays BLine Web Beta 3's own
// preview simulation of the BLine Fundamentals practice path (sim-data.js), looping just the part a section
// is about. Replays pause while off screen and stay still for reduced motion (replay.js).
(function () {
  "use strict";
  if (!window.BLineReplay || !window.BLINE_SIM) return;
  var h = window.BLINE_SIM.fundamentals.handoffs; // the two moments the follower switches targets
  var FIGS = {
    hero: { bounds: [3.6, 0.6, 16.4, 7.4], restTime: 3.6,
      label: "A robot follows a path from Start through two translation targets to End, turning to face up and firing a startIntake event on the way." },
    steer: { hl: "robot anchors seg", range: [0, h[0] - 0.1],
      label: "The robot drives from Start toward the first translation target, with a dashed line to the target it is steering at." },
    handoff: { hl: "handoff robot anchors", range: [h[0] - 0.9, h[0] + 0.6],
      label: "The robot enters the first target's dashed handoff circle and turns toward the next target." },
    rotation: { hl: "rotation robot", range: [h[0], h[1]],
      label: "Along the middle segment, the robot turns to face up while it keeps driving right." },
    event: { hl: "event robot seg", range: [h[0] + 0.8, h[1]],
      label: "The robot passes the purple event marker and the startIntake event fires." }
  };
  document.querySelectorAll("[data-replay]").forEach(function (el, i) {
    var f = FIGS[el.getAttribute("data-replay")];
    if (!f) return;
    var r = window.BLineReplay.mount(el, {
      data: "fundamentals", bounds: f.bounds || [3.6, 0.9, 16.4, 7.3], id: "replay-" + i,
      autoplay: !f.range, restTime: f.range ? f.range[0] : f.restTime, ariaLabel: f.label
    });
    if (!r || !f.range) return;
    r.highlight(f.hl);
    r.playRange(f.range[0], f.range[1], true);
  });
})();
