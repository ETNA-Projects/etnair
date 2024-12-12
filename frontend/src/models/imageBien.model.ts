import ImageBien from './imageBien.interface';

class ImageBienImpl implements ImageBien {
  url: string;
  description: string;
  ordre: number;
  date_ajout: string;

  constructor(
    url: string,
    description: string,
    ordre: number,
    date_ajout: string
  ) {
    this.url = url;
    this.description = description;
    this.ordre = ordre;
    this.date_ajout = date_ajout;
  }
}

export default ImageBienImpl;
