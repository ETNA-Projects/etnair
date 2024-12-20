// contactController.ts
import { Request, Response } from 'express';
import { sendContactEmail } from '../utils/email';

export class ContactController {
    
    async sendContactmail(req: Request, res: Response): Promise<void> {
        const user = (req as any).user;
        const data = req.body;
      
        const { name, email, message, subject } = req.body;
        await sendContactEmail(name, email, message, subject);
        res.status(200).json({ message: 'Message envoyé' });
    }
}

export const { sendContactmail } = ContactController.prototype;
