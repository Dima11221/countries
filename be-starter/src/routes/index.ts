import { Router, Response, Request } from 'express';
import countriesRouter from './countries';

const router = Router();

router.use('/countries', countriesRouter);

router.all('*', async (req: Request, res: Response) => {
  res.status(404).send('Not Found');
})

export default router;