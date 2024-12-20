import { ContactForm } from '@/interfaces/contact.interface';
import { API_ROUTES } from '../constants/routes';

import api from '../services/api';
import { ResultMessage } from '@/interfaces/resultContact.interface';

export class ContactService {
    async sendContactForm(formData: ContactForm): Promise<ResultMessage> {
        const response = await api.post<ResultMessage>(API_ROUTES.CONTACT.SEND, formData);
        return response.data;
    }
}

export const contactService = new ContactService();