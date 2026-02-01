import {INewAPICountry, INewUICountry} from "../types/types";

const mapCountry = (country: INewAPICountry) => {
  return {
    name: country.name.common,
    capital: country.capital[0],
    region: country.region,
    population: country.population,
    flags: {
      svg: country.flags.svg,
      png: country.flags.png,
    },
  }
};

const compareCountryNames = (a: INewUICountry, b: INewUICountry,): number => {
  const nameA = a.name.toLowerCase();
  const nameB = b.name.toLowerCase();

  if (nameA < nameB) {
    return -1;
  }
  if (nameA > nameB) {
    return 1;
  }
  return 0;
};

const transformAllCountries = (countries: INewAPICountry[]) => {
  return countries.map(mapCountry).sort(compareCountryNames);
};

export default transformAllCountries;