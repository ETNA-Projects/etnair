import { Response, Request, NextFunction } from 'express';

export function responseTransformer(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const oldJson = res.json;
  res.json = function (data: any) {
    // Fonction récursive pour transformer les données
    const transformData = (item: any): any => {
      if (Array.isArray(item)) {
        return item.map(transformData);
      } else if (item && typeof item === 'object') {
        if (item.Utilisateurs_Commentaires_utilisateur_idToUtilisateurs) {
          item.user =
            item.Utilisateurs_Commentaires_utilisateur_idToUtilisateurs;
          delete item.Utilisateurs_Commentaires_utilisateur_idToUtilisateurs;
        }
        // Appliquer la transformation aux objets imbriqués
        for (const key in item) {
          if (item.hasOwnProperty(key)) {
            item[key] = transformData(item[key]);
          }
        }
        return item;
      } else {
        return item;
      }
    };

    const transformedData = transformData(data);
    return oldJson.call(this, transformedData);
  };
  next();
}
