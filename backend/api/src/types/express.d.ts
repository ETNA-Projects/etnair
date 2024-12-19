// types/express.d.ts

import express from 'express';

declare global {
  namespace Express {
    interface User {
      id: number;
      // name: string;
      // email: string;
    }

    interface Request {
      user?: User;
    }
  }
}
