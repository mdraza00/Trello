export interface IReqUser {
  id: number;
  email: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: IReqUser;
    }
  }
}
