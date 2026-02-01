export interface IAPICountry {
  name: {
    common: string;
    nativeName: {
      spa: {
        official: string;
        common: string;
      }
    };
  };
  flags: {
    svg: string;
  };
  capital: string;
  population: number;
  region: string;
  subregion: string;
  tld: string[];
  currencies: {
    EUR: {
      symbol: string,
      name: string
    }
  };
  languages: {
    spa: string,
    cat: string,
    eus: string,
    glc: string
  };
  borders: string[];
  neighbors: string[];
}

// export interface ICountry {
//   name: string;
//   nativeName: string;
//   flag: string;
//   capital: string;
//   population: number;
//   region: string;
//   subregion: string;
//   topLevelDomain: string[];
//   currencies: { name: string }[];
//   languages: { name: string }[];
//   borders: string[];
//   neighbors: string[];
// }


export interface INewAPICountry {
  name: {
    common: string,
  };
  capital: string[];
  region: string;
  population: number;
  flags: {
    svg: string;
    png: string;
  };
}

export interface INewUICountry {
  name: string,
  capital: string;
  region: string;
  population: number;
  flags: {
    svg: string;
    png: string;
  };
}