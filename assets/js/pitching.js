$(document).ready(function () {

    // Every season is a static JSON file in assets/json
    $('#dropdownContainer').html(`
      <select id="leagueSelect">
          <option value="assets/json/2026summerpitchingstats.json" selected>2026 Spring/Summer</option>
          <option value="assets/json/2025summerplayoffpitchingstats.json">2025 Spring/Summer Playoffs</option>
          <option value="assets/json/2025summerpitchingstats.json">2025 Spring/Summer</option>
          <option value="assets/json/2024summerplayoffpitchingstats.json">2024 Spring/Summer Playoffs</option>
          <option value="assets/json/2024summerpitchingstats.json">2024 Spring/Summer</option>
      </select>
    `);

    var whole = v => v ?? 0;
    var dec2 = v => Number(v ?? 0).toFixed(2);
    var avg = v => Number(v ?? 0).toFixed(3).replace(/^0+/, '');
    var innings = v => Number(v ?? 0).toFixed(1);

    // [JSON key, heading, format]. A column shows only if that season's file has it.
    var columns = [
        ['w', 'W', whole], ['l', 'L', whole], ['era', 'ERA', dec2], ['g', 'G', whole],
        ['gs', 'GS', whole], ['gf', 'GF', whole], ['sv', 'SV', whole], ['ip', 'IP', innings],
        ['h', 'H', whole], ['r', 'R', whole], ['er', 'ER', whole], ['hr', 'HR', whole],
        ['bb', 'BB', whole], ['ibb', 'IBB', whole], ['so', 'SO', whole], ['sol', 'SOL', whole],
        ['hbp', 'HBP', whole], ['bk', 'BK', whole], ['bf', 'BF', whole], ['fip', 'FIP', dec2],
        ['whip', 'WHIP', dec2], ['kbb', 'K/BB', dec2], ['k9', 'K/9', dec2], ['baa', 'BAA', avg],
        ['obp', 'OBP', avg], ['babip', 'BABIP', avg], ['ld', 'LD%', dec2], ['gb', 'GB%', dec2],
        ['fb', 'FB%', dec2], ['pu', 'PU%', dec2]
    ];

    var sortDirections = {};

    function fetchData() {
        var file = $('#leagueSelect').val();
        $.getJSON(file, function (data) {
            // Ignore a slow response if another season was picked meanwhile
            if (file === $('#leagueSelect').val()) showResults(data);
        }).fail(function () {
            alert('Unable to load pitching stats');
        });
    }

    function showResults(data) {
        sortDirections = {};

        var players = data.players.slice().sort((a, b) =>
            (a.last || '').localeCompare(b.last || '')
        );
        var shown = columns.filter(c => players.some(p => c[0] in p.stats));
        var row = (name, s) => '<tr><td>' + name + '</td>' +
            shown.map(c => '<td>' + c[2](s[c[0]]) + '</td>').join('') + '</tr>';

        var html = '<table><thead><tr>' +
            ['Name'].concat(shown.map(c => c[1]))
                .map((h, i) => '<th onclick="sortTable(' + i + ')">' + h + '</th>').join('') +
            '</tr></thead><tbody>' +
            players.map(p => row(p.last + ', ' + p.first, p.stats)).join('') + '</tbody>';

        if (data.totals) html += '<tfoot>' + row('Totals', data.totals) + '</tfoot>';

        $('#results').html(html + '</table>');
    }

    // First click sorts high to low, the next low to high. Totals stay at the bottom.
    window.sortTable = function (n) {
        var body = document.querySelector('#results table tbody');
        var dir = sortDirections[n] = sortDirections[n] === 'desc' ? 'asc' : 'desc';

        Array.from(body.rows).sort(function (a, b) {
            var x = a.cells[n].textContent, y = b.cells[n].textContent;
            var diff = n === 0 ? x.localeCompare(y) : parseFloat(x) - parseFloat(y);
            return dir === 'asc' ? diff : -diff;
        }).forEach(r => body.appendChild(r));
    };

    $('#leagueSelect').change(fetchData);
    fetchData();
});
