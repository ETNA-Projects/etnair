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

    static objectToFormData(obj: Record<string, any>, form?: FormData, namespace?: string): FormData {
        const formData = form || new FormData();

        Object.entries(obj).forEach(([key, value]) => {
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