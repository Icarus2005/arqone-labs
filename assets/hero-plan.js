// ArqOne Labs — homepage floor-plan hero: room selection and live activity line.
(function () {
  var plan = document.getElementById('plan');
  if (!plan) return;
  var rooms = Array.prototype.slice.call(plan.querySelectorAll('.room'));
  var log = document.getElementById('plan-log');
  var detail = document.getElementById('plan-detail');

  function select(i) {
    rooms.forEach(function (room, j) { room.setAttribute('aria-pressed', String(i === j)); });
    detail.textContent = rooms[i].dataset.name + ': ' + rooms[i].dataset.hand;
  }
  rooms.forEach(function (room, i) {
    room.addEventListener('click', function () { select(i); });
  });

  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var k = 0;
  setInterval(function () {
    if (document.hidden) return;
    k = (k + 1) % rooms.length;
    log.textContent = rooms[k].dataset.log;
    log.classList.remove('plan-fade');
    void log.offsetWidth;
    log.classList.add('plan-fade');
  }, 2400);
})();
