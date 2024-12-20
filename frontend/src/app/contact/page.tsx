'use client';

import Form from './form/form';

const ContactPage = () => {
    return (
        <div>
            <div className="bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
                <p className="text-center text-gray-700 text-lg">
                    Contactez-nous pour toute question ou demande d'informations.
                </p>
            </div>
            <Form />
        </div>
    );
};

export default ContactPage;