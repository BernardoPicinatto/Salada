
export interface SaladCardProps {
  image: string;
  title: string;
  conservation: string;
  calories: string;
}

export interface BonusCardProps {
  id: number;
  image: string;
  title: string;
  recipesCount: string;
  oldPrice: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
