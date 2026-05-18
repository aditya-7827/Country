const countriesContainer = document.querySelector(".countries-container");
const filterByRegion = document.querySelector(".filter-by-region");
const searchInput = document.querySelector(".search-container input");
const themeChanger = document.querySelector(".theme-changer");

let allCountriesData = [];

/* ========================= */
/* Theme Load */
/* ========================= */

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");

  themeChanger.innerHTML =
    '<i class="fa-regular fa-sun"></i>&nbsp;&nbsp;Light Mode';
}

/* ========================= */
/* Theme Toggle */
/* ========================= */

themeChanger.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");

    themeChanger.innerHTML =
      '<i class="fa-regular fa-sun"></i>&nbsp;&nbsp;Light Mode';
  } else {
    localStorage.setItem("theme", "light");

    themeChanger.innerHTML =
      '<i class="fa-regular fa-moon"></i>&nbsp;&nbsp;Dark Mode';
  }
});

/* ========================= */
/* Loading */
/* ========================= */

countriesContainer.innerHTML = `
  <h2 style="text-align:center; width:100%; margin-top:40px;">
    Loading Countries...
  </h2>
`;

/* ========================= */
/* Fetch Countries */
/* ========================= */

async function getCountries() {
  try {
    const response = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital"
    );

    const data = await response.json();

    allCountriesData = data;

    renderCountries(data);
  } catch (error) {
    console.log(error);

    countriesContainer.innerHTML = `
      <h2 style="text-align:center; color:red; width:100%; margin-top:40px;">
        Internet Connection Problem
      </h2>
    `;
  }
}

getCountries();

/* ========================= */
/* Render Countries */
/* ========================= */

function renderCountries(data) {
  countriesContainer.innerHTML = "";

  data.forEach((country) => {
    const countryCard = document.createElement("a");

    countryCard.classList.add("country-card");

    countryCard.href = `country.html?name=${country.name.common}`;

    countryCard.innerHTML = `
      <img src="${country.flags.svg}" alt="${country.name.common}" />

      <div class="card-text">
        <h3 class="card-title">${country.name.common}</h3>

        <p>
          <b>Population: </b>
          ${country.population.toLocaleString("en-IN")}
        </p>

        <p>
          <b>Region: </b>
          ${country.region}
        </p>

        <p>
          <b>Capital: </b>
          ${country.capital?.[0] || "N/A"}
        </p>
      </div>
    `;

    countriesContainer.append(countryCard);
  });
}

/* ========================= */
/* Search */
/* ========================= */

searchInput.addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();

  const filteredCountries = allCountriesData.filter((country) =>
    country.name.common.toLowerCase().includes(value)
  );

  renderCountries(filteredCountries);
});

/* ========================= */
/* Region Filter */
/* ========================= */

filterByRegion.addEventListener("change", (e) => {
  const region = e.target.value;

  const filteredCountries = allCountriesData.filter(
    (country) => country.region === region
  );

  renderCountries(filteredCountries);
});