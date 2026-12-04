// Shows the site-wide visit total from GoatCounter. Stays hidden if the request fails.
fetch('https://cy-kong.goatcounter.com/counter/TOTAL.json')
  .then(function (res) {
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  })
  .then(function (data) {
    var el = document.getElementById('visits');
    el.textContent = 'Visits: ' + data.count;
    el.hidden = false;
  })
  .catch(function () {});
