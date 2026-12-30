// 衛教專欄分類篩選（純前端，無框架）
document.addEventListener('DOMContentLoaded', function () {
  var buttons = document.querySelectorAll('[data-filter]');
  var cards = document.querySelectorAll('[data-category]');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var f = btn.getAttribute('data-filter');
      cards.forEach(function (c) {
        c.style.display = (f === 'all' || c.getAttribute('data-category') === f) ? '' : 'none';
      });
      buttons.forEach(function (b) { b.classList.toggle('badge', true); });
    });
  });
});
