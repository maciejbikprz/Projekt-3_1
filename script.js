async function getCountryByCapital(capital) {
  const resultDiv = document.getElementById('result');
  resultDiv.innerHTML = '<p class="loading">Loading...</p>';

  const url = `https://restcountries.com/v3.1/capital/${encodeURIComponent(capital)}`;

  try {
    const resp = await fetch(url);

    if (!resp.ok) {
      if (resp.status === 404) {
        resultDiv.innerHTML = '<p class="error">No country found with this capital.</p>';
      } else {
        resultDiv.innerHTML = `<p class="error">HTTP error: ${resp.status}</p>`;
      }
      return;
    }

    const data = await resp.json();
    const country = data[0];

    const tableHTML = `
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Capital</th>
            <th>Population</th>
            <th>Region</th>
            <th>Subregion</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>${country.name.common}</td>
            <td>${country.capital?.[0] || 'N/A'}</td>
            <td>${country.population.toLocaleString()}</td>
            <td>${country.region}</td>
            <td>${country.subregion || 'N/A'}</td>
          </tr>
        </tbody>
      </table>
    `;

    resultDiv.innerHTML = tableHTML;

  } catch (error) {
    console.error('Error fetching data:', error);
    resultDiv.innerHTML = '<p class="error">Error fetching data. Please try again.</p>';
  }
}

document.getElementById('capital-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const capital = document.getElementById('capitalInput').value.trim();
  if (capital) {
    getCountryByCapital(capital);
  }
});

// Load Warsaw by default on page load
window.addEventListener('load', function() {
  getCountryByCapital('Warsaw');
});