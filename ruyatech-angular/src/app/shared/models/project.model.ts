/**
 * Represents a project entity from the RuyaTech API.
 */
export interface Project {
  id: number;
  name: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  image: string;
  link: string;
}
