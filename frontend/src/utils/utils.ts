export class Utils {


    /**
     * Format a date to a human-readable string.
     * @param isoDate The date to format (ISO 8601 format).
     * @returns The formatted date (e.g. "13 décembre 2024").
     */
    static formatDate = (isoDate: string): string => {
        if (!isoDate) return "Non spécifié";

        const date = new Date(isoDate);
        if (isNaN(date.getTime())) return "Date invalide";

        const options: Intl.DateTimeFormatOptions = {
            day: "2-digit",
            month: "long",
            year: "numeric",
        };

        // Cette locale ("fr-FR") devrait donner "13 décembre 2024"
        // La première lettre du mois sera généralement en minuscule, 
        // vous pouvez mettre la première lettre en majuscule si nécessaire.
        let formattedDate = date.toLocaleDateString("fr-FR", options);

        // Mettre la première lettre du mois en majuscule (optionnel)
        // On découpe la date, exemple "13 décembre 2024"
        // pour capitaliser le mois (d -> D dans "Décembre")
        const parts = formattedDate.split(" ");
        if (parts.length === 3) {
            parts[1] = parts[1].charAt(0).toUpperCase() + parts[1].slice(1);
            formattedDate = parts.join(" ");
        }

        return formattedDate;
    };

    /**
     * Capitalize the first letter of a string.
     * @param str The string to capitalize.
     * @returns The capitalized string.
     */
    static capitalize(str: string): string {
        if (!str) return "";
        return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    }

    static toSnakeCase(obj: Record<string, any>): Record<string, any> { // A Supprimer plus tard
        const snakeCaseObject: Record<string, any> = {};

        Object.entries(obj).forEach(([key, value]) => {
            // Convertit chaque clé de camelCase à snake_case
            const snakeCaseKey = key.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);

            if (Array.isArray(value)) {
                // Si la valeur est un tableau, applique récursivement sur chaque élément
                snakeCaseObject[snakeCaseKey] = value.map((item) =>
                    typeof item === "object" && item !== null ? Utils.toSnakeCase(item) : item
                );
            } else if (value && typeof value === "object" && !(value instanceof Date)) {
                // Si la valeur est un objet (et pas une date), applique récursivement
                snakeCaseObject[snakeCaseKey] = Utils.toSnakeCase(value);
            } else {
                // Sinon, ajoute la valeur telle quelle (y compris les dates)
                snakeCaseObject[snakeCaseKey] = value;
            }
        });
        return snakeCaseObject;
    }

    static objectToFormData(obj: Record<string, any>, form?: FormData, namespace?: string): FormData {
        const formData = form || new FormData();

        // Convertir les clés en snake_case
        const dataInSnakeCase = Utils.toSnakeCase(obj);

        Object.entries(dataInSnakeCase).forEach(([key, value]) => {
            const formKey = namespace ? `${namespace}[${key}]` : key;

            if (value instanceof Date) {
                // Convertir les dates en ISO string
                formData.append(formKey, value.toISOString());
            } else if (value instanceof File || value instanceof Blob) {
                // Ajouter directement les fichiers
                formData.append(formKey, value);
            } else if (Array.isArray(value)) {
                if (value.every((item) => typeof item === "object" && item !== null)) {
                    // Sérialiser les tableaux d'objets en JSON
                    formData.append(key, JSON.stringify(value));
                } else {
                    // Gérer les tableaux de primitives
                    value.forEach((item, index) => {
                        const arrayKey = `${formKey}[${index}]`;
                        formData.append(arrayKey, item.toString());
                    });
                }
            } else if (value && typeof value === "object") {
                // Gérer les objets imbriqués
                Utils.objectToFormData(value, formData, formKey);
            } else if (value !== undefined && value !== null) {
                // Ajouter les champs simples
                formData.append(formKey, value.toString());
            }
        });

        return formData;
    }
} 