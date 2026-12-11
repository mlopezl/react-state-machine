export const fetchCountries = () =>
  fetch('https://countries.dev/countries?fields=name')
  .then(response => response.json())