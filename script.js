// script.js — підключається до index.html рядком <script src="script.js"></script>
document.addEventListener('DOMContentLoaded', function () {
  var count = 0;
  var counter = document.getElementById('counter');
  var btn = document.getElementById('btn');

  btn.addEventListener('click', function () {
    count += 1;
    counter.textContent = String(count);
  });

  document.getElementById('stamp').textContent =
    'Сторінку завантажено: ' + new Date().toLocaleString('uk-UA');
});
