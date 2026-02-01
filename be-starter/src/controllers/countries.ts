import {NextFunction, Request, Response} from 'express';
import transformCountry from "../converters/transform-country";
import {NotFoundError} from "../errors/not-found-error";
import {BASE_URL} from "../constants/urls";
import getNeighbors from "../services/get-neighbors";
import transformAllCountries from "../converters/transform-all-countries";

export const getAllCountries = async (req: Request, res: Response) => {
  const response = await fetch(BASE_URL + 'all?fields=name,capital,flags,population,region', {});

  const data = await response.json();

  // res.setHeader('Cache-Control', 'public, max-age=86400');

  return res.status(200).send(transformAllCountries(data));
};

export const getCountryByName = async (req: Request, res: Response, next: NextFunction) => {
  const name = req.params.name;

  const response = await fetch(BASE_URL + 'name/' + name, {});
  const data = await response.json();

  const country = data[0];

  if (!country) return next(new NotFoundError('Country Not Found'));

  const codes = country.borders?.join(',');
  let neighbors = [] as string[];

  if (codes) {
    neighbors = await getNeighbors(codes);
  }

  const preparedCountry = transformCountry(country);

  preparedCountry.neighbors = neighbors;

  return res.status(200).send(preparedCountry);
}