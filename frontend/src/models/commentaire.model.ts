export default class CommentaireModel {
    id: number;
    contenu: string;
    note: number;
    utilisateur_id: number;
    annonce_id: number;
    date_creation: string;
    user_creation: number;
    date_modification?: string;
    user_modification?: number;
  
    constructor(
      id: number,
      contenu: string,
      note: number,
      utilisateur_id: number,
      annonce_id: number,
      date_creation: string,
      user_creation: number,
      date_modification?: string,
      user_modification?: number
    ) {
      this.id = id;
      this.contenu = contenu;
      this.note = note;
      this.utilisateur_id = utilisateur_id;
      this.annonce_id = annonce_id;
      this.date_creation = date_creation;
      this.user_creation = user_creation;
      this.date_modification = date_modification;
      this.user_modification = user_modification;
    }
  
    getFormattedCreationDate(): string {
      return new Date(this.date_creation).toLocaleDateString('fr-FR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    }
  
    getFormattedModificationDate(): string | null {
      return this.date_modification ? new Date(this.date_modification).toLocaleDateString('fr-FR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }) : null;
    }
  }
