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

    static toSnakeCase(obj: Record<string, any>): Record<string, any> {
        const snakeCaseObject: Record<string, any> = {};

        Object.entries(obj).forEach(([key, value]) => {
            // Convertit chaque clé de camelCase à snake_case
            const snakeCaseKey = key.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);

            if (value instanceof File || value instanceof Blob) {
                // Si la valeur est un fichier, on la laisse telle quelle
                snakeCaseObject[snakeCaseKey] = value;
            } else if (value instanceof Date) {
                // Convertir les dates en ISO string
                snakeCaseObject[snakeCaseKey] = value.toISOString();
            } else if (Array.isArray(value)) {
                // Si c'est un tableau, on vérifie le type de chaque élément
                if (value.every(item => item instanceof File || item instanceof Blob)) {
                    // Si tous les éléments sont des files, on les laisse tels quels
                    snakeCaseObject[snakeCaseKey] = value;
                } else {
                    // Sinon, on applique récursivement si objet, ou on laisse la valeur telle quelle si primitif
                    snakeCaseObject[snakeCaseKey] = value.map(item => {
                        if (item instanceof File || item instanceof Blob) {
                            return item;
                        } else if (item instanceof Date) {
                            return item.toISOString();
                        } else if (Array.isArray(item)) {
                            // Si on a un tableau dans un tableau, on réapplique la logique
                            return Utils.toSnakeCase({ temp: item }).temp;
                        } else if (item && typeof item === "object") {
                            return Utils.toSnakeCase(item);
                        } else {
                            return item;
                        }
                    });
                }
            } else if (value && typeof value === "object" && !(value instanceof Date)) {
                // Si la valeur est un objet (et pas une date, ni un fichier)
                snakeCaseObject[snakeCaseKey] = Utils.toSnakeCase(value);
            } else {
                // Sinon, valeur primitif ou null/undefined, on laisse tel quel
                snakeCaseObject[snakeCaseKey] = value;
            }
        });

        return snakeCaseObject;
    }

    static objectToFormData(obj: Record<string, any>, form?: FormData, namespace?: string): FormData {
        const formData = form || new FormData();
        const dataInSnakeCase = Utils.toSnakeCase(obj);

        console.log("dataInSnakeCase:", dataInSnakeCase);

        Object.entries(dataInSnakeCase).forEach(([key, value]) => {
            const formKey = namespace ? `${namespace}[${key}]` : key;

            if (value instanceof Date) {
                // Dates converties en ISO
                formData.append(formKey, value.toISOString());

            } else if (value instanceof File || value instanceof Blob) {
                // Un seul fichier
                formData.append(formKey, value);

            } else if (Array.isArray(value)) {
                // Gérer les tableaux
                const allFiles = value.length > 0 && value.every((item: any) => item instanceof File || item instanceof Blob);

                if (allFiles) {
                    // Tableau de fichiers : ajouter chaque fichier sous le nom 'images'
                    // sans indexer, juste plusieurs `append('images', file)`
                    value.forEach((file: File | Blob) => {
                        formData.append(formKey, file);
                    });
                } else {
                    // Pour les autres tableaux, on les envoie sous forme de JSON
                    // (pour le backend, les champs complexes sont souvent en JSON)
                    formData.append(formKey, JSON.stringify(value));
                }

            } else if (value && typeof value === "object") {
                // Objet imbriqué : réappliquer récursivement
                Utils.objectToFormData(value, formData, formKey);

            } else if (value !== undefined && value !== null) {
                // Champ primitif ou string
                formData.append(formKey, value.toString());
            }
        });

        return formData;
    }
} 