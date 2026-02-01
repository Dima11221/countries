import {IAPICountry} from "../types/types";

const extractNativeName = (nativeName: Record<string, { official: string, common: string }>) => (Object.values(nativeName)[0]).common;

const extractCurrencies = (currencies: Record<string, { symbol: string, name: string }>) => Object.values(currencies).map((el) => el.name);

const extractValues = (obj: Record<string, string>) => Object.values(obj);

const transformCountry = (country: IAPICountry) => {
  return {
    name: country.name.common,
    nativeName: extractNativeName(country.name.nativeName),
    flag: country.flags.svg,
    capital: country.capital[0],
    population: country.population,
    region: country.region,
    subregion: country.subregion,
    topLevelDomain: country.tld,
    currencies: extractCurrencies(country.currencies),
    languages: extractValues(country.languages),
    borders: country.borders,
    neighbors: country.neighbors,
  }
}

export default transformCountry;