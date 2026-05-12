import type { StaticImageData } from 'next/image';
import categoryImage1 from '@/assets/images/home/catalogCategories/categoryImage1.webp';
import categoryImage2 from '@/assets/images/home/catalogCategories/categoryImage2.webp';
import categoryImage3 from '@/assets/images/home/catalogCategories/categoryImage3.webp';
import categoryImage4 from '@/assets/images/home/catalogCategories/categoryImage4.webp';
import categoryImage5 from '@/assets/images/home/catalogCategories/categoryImage5.webp';
import categoryImage6 from '@/assets/images/home/catalogCategories/categoryImage6.webp';
import { EXTERNAL_LINKS, INTERNAL_LINKS } from '@/shared/config';

export type CatalogCategoryItem = {
  label: string;
  picturePath: StaticImageData;
  sizes: string;
  href: string;
};

export const catalogCategoryItems: CatalogCategoryItem[] = [
  {
    label: 'catalogCategories.item1Label',
    picturePath: categoryImage1,
    sizes: '(max-width: 740px) 216px, (max-width: 1100px) 179px, 222px',
    href: INTERNAL_LINKS.catalogCategory('suxoi-korm-dlya-sobak'),
  },
  {
    label: 'catalogCategories.item2Label',
    picturePath: categoryImage2,
    sizes: '(max-width: 740px) 211px, (max-width: 1100px) 210px, 233px',
    href: INTERNAL_LINKS.catalogCategory('lezanki-i-matrasy'),
  },
  {
    label: 'catalogCategories.item3Label',
    picturePath: categoryImage3,
    sizes: '(max-width: 740px) 199px, (max-width: 1100px) 165px, 217px',
    href: INTERNAL_LINKS.catalogCategory('aksessuary'),
  },
  {
    label: 'catalogCategories.item4Label',
    picturePath: categoryImage4,
    sizes: '(max-width: 740px) 142px, (max-width: 1100px) 146px, 162px',
    href: INTERNAL_LINKS.catalogCategory('povodki-i-oseiniki'),
  },
  {
    label: 'catalogCategories.item5Label',
    picturePath: categoryImage5,
    sizes: '(max-width: 740px) 185px, (max-width: 1100px) 169px, 209px',
    href: INTERNAL_LINKS.catalogCategory('sredstva-dlya-uxoda'),
  },
  {
    label: 'catalogCategories.item6Label',
    picturePath: categoryImage6,
    sizes: '(max-width: 740px) 209px, (max-width: 1100px) 198px, 220px',
    href: EXTERNAL_LINKS.puppies,
  },
];
