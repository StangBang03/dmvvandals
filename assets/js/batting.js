$(document).ready(function() {

  var dropdownHtml = `
      <select id="leagueSelect">
          <!-- <option value="ALL">Cumulative Stats</option> -->

          <option value="assets/json/2026summerbattingstats.json" selected>2026 Spring/Summer</option>
          <option value="assets/json/2025fallbattingstats.json">2025 Fall</option>
          <option value="assets/json/2025summerplayoffbattingstats.json">2025 Spring/Summer Playoffs</option>
          <option value="assets/json/2025summerbattingstats.json">2025 Spring/Summer</option>
          <option value="assets/json/2024fallbattingstats.json">2024 Fall</option>
          <option value="assets/json/2024summerplayoffbattingstats.json">2024 Spring/Summer Playoffs</option>
          <option value="assets/json/2024summerbattingstats.json">2024 Spring/Summer</option>
      </select>
  `;

  $('#dropdownContainer').html(dropdownHtml);

  var league = $('#leagueSelect').val();

  fetchData();

  $('#leagueSelect').change(function() {
    league = $(this).val();
    fetchData();
  });

  // Every season is a static JSON file in assets/json
  function fetchData() {

    fetch(league)
      .then(response => response.json())
      .then(data => {
        showResults(data);
      })
      .catch(error => {
        console.error(error);
        alert("Failed to load batting stats");
      });
  }

  function showResults(data) {

    var players = data.players;

    players = players.filter(player =>
      (player.stats.g || 0) > 0
    );

    players.sort((a, b) =>
      (a.last || '').localeCompare(b.last || '')
    );

    var html = '<table>';

    html += `
      <thead>
        <tr>
          <th onclick="sortTable(0)">Name</th>
          <th onclick="sortTable(1)">G</th>
          <th onclick="sortTable(2)">PA</th>
          <th onclick="sortTable(3)">AB</th>
          <th onclick="sortTable(4)">R</th>
          <th onclick="sortTable(5)">H</th>
          <th onclick="sortTable(6)">2B</th>
          <th onclick="sortTable(7)">3B</th>
          <th onclick="sortTable(8)">HR</th>
          <th onclick="sortTable(9)">RBI</th>
          <th onclick="sortTable(10)">SB</th>
          <th onclick="sortTable(11)">CS</th>
          <th onclick="sortTable(12)">BB</th>
          <th onclick="sortTable(13)">SO</th>
          <th onclick="sortTable(14)">SOL</th>
          <th onclick="sortTable(15)">BA</th>
          <th onclick="sortTable(16)">OBP</th>
          <th onclick="sortTable(17)">SLG</th>
          <th onclick="sortTable(18)">OPS</th>
          <th onclick="sortTable(19)">TB</th>
          <th onclick="sortTable(20)">GDP</th>
          <th onclick="sortTable(21)">XBH</th>
          <th onclick="sortTable(22)">HBP</th>
          <th onclick="sortTable(23)">SAC</th>
          <th onclick="sortTable(24)">ROE</th>
          <th onclick="sortTable(25)">LOB</th>
          <th onclick="sortTable(26)">BARISP</th>
          <th onclick="sortTable(27)">BABIP</th>
        </tr>
      </thead>
      <tbody>
    `;

    players.forEach(player => {

      var s = player.stats;

      html += '<tr>';

      html += `<td>${player.last}, ${player.first}</td>`;
      html += `<td>${s.g || 0}</td>`;
      html += `<td>${s.pa || 0}</td>`;
      html += `<td>${s.ab || 0}</td>`;
      html += `<td>${s.r || 0}</td>`;
      html += `<td>${s.h || 0}</td>`;
      html += `<td>${s["2b"] || 0}</td>`;
      html += `<td>${s["3b"] || 0}</td>`;
      html += `<td>${s.hr || 0}</td>`;
      html += `<td>${s.rbi || 0}</td>`;
      html += `<td>${s.sb || 0}</td>`;
      html += `<td>${s.cs || 0}</td>`;
      html += `<td>${s.bb || 0}</td>`;
      html += `<td>${s.so || 0}</td>`;
      html += `<td>${s.sol || 0}</td>`;
      html += `<td>${Number(s.ba || 0).toFixed(3).replace(/^0+/, '')}</td>`;
      html += `<td>${Number(s.obp || 0).toFixed(3).replace(/^0+/, '')}</td>`;
      html += `<td>${Number(s.slg || 0).toFixed(3).replace(/^0+/, '')}</td>`;
      html += `<td>${Number(s.ops || 0).toFixed(3).replace(/^0+/, '')}</td>`;
      html += `<td>${s.tb || 0}</td>`;
      html += `<td>${s.gdp || 0}</td>`;
      html += `<td>${s.xbh || 0}</td>`;
      html += `<td>${s.hbp || 0}</td>`;
      html += `<td>${s.sac || 0}</td>`;
      html += `<td>${s.roe || 0}</td>`;
      html += `<td>${s.lob || 0}</td>`;
      html += `<td>${Number(s.barisp || 0).toFixed(3).replace(/^0+/, '')}</td>`;
      html += `<td>${Number(s.babip || 0).toFixed(3).replace(/^0+/, '')}</td>`;

      html += '</tr>';
    });

    html += '</tbody></table>';

    $('#results').html(html);
  }

  /*
  ==========================================
  SORTING
  ==========================================
  */

  var sortDirections = {};

  window.sortTable = function(n) {

    var table, rows, switching, i, x, y, shouldSwitch;
    var dir, switchcount = 0;

    table = document.querySelector("#results table");

    switching = true;

    dir = sortDirections[n] === 'desc' ? 'asc' : 'desc';

    sortDirections[n] = dir;

    while (switching) {

      switching = false;

      rows = table.rows;

      for (i = 1; i < (rows.length - 1); i++) {

        shouldSwitch = false;

        x = rows[i].getElementsByTagName("TD")[n];
        y = rows[i + 1].getElementsByTagName("TD")[n];

        var xContent = isNaN(parseFloat(x.innerHTML))
          ? x.innerHTML.toLowerCase()
          : parseFloat(x.innerHTML);

        var yContent = isNaN(parseFloat(y.innerHTML))
          ? y.innerHTML.toLowerCase()
          : parseFloat(y.innerHTML);

        if (dir == "asc") {

          if (xContent > yContent) {
            shouldSwitch = true;
            break;
          }

        } else if (dir == "desc") {

          if (xContent < yContent) {
            shouldSwitch = true;
            break;
          }
        }
      }

      if (shouldSwitch) {

        rows[i].parentNode.insertBefore(rows[i + 1], rows[i]);

        switching = true;

        switchcount++;

      } else {

        if (switchcount == 0 && dir == "asc") {

          dir = "desc";
          switching = true;
        }
      }
    }
  };

});