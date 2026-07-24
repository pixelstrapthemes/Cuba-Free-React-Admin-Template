import { dynamicImage } from "../../CommonComponent/CommonImage";

export const sizesCardData = [
  {
    id: 2,
    image: `${dynamicImage(`avtar/4.jpg`)}`,
    imageClass: '90',
  },
  {
    id: 3,
    image: `${dynamicImage(`avtar/7.jpg`)}`,
    imageClass: '80',
  },
  {
    id: 4,
    image: `${dynamicImage(`avtar/11.jpg`)}`,
    imageClass: '70',
  },
];
export const statusCardData = [
  {
    id: 2,
    image: `${dynamicImage(`avtar/16.jpg`)}`,
    imageClass: '90',
    statusClass: 'warning',
  },
  {
    id: 3,
    image: `${dynamicImage(`avtar/7.jpg`)}`,
    imageClass: '80',
    statusClass: 'danger',
  },
  {
    id: 4,
    image: `${dynamicImage(`avtar/3.jpg`)}`,
    imageClass: '70',
    statusClass: 'success',
  },
];
export const shapesCardData = [
  {
    id: 2,
    image: `${dynamicImage(`avtar/16.jpg`)}`,
    imageClass: '90',
    border: '30',
  },
  {
    id: 3,
    image: `${dynamicImage(`avtar/3.jpg`)}`,
    imageClass: '80',
    border: '35',
  },
  {
    id: 4,
    image: `${dynamicImage(`avtar/11.jpg`)}`,
    imageClass: '70',
    roundClass: 'rounded-circle',
  },
];
export const ratioCardData = [
  {
    id: 2,
    image: `${dynamicImage(`avtar/4.jpg`)}`,
    imageClass: '90',
  },
  {
    id: 3,
    image: `${dynamicImage(`user/1.jpg`)}`,
    imageClass: '80',
  },
  {
    id: 4,
    image: `${dynamicImage(`avtar/16.jpg`)}`,
    imageClass: '70',
  },
  {
    id: 5,
    image: `${dynamicImage(`avtar/7.jpg`)}`,
    imageClass: '50',
  },
];
export const groupingCardData = [
  {
    id: 1,
    child: [
      { image: `${dynamicImage(`avtar/4.jpg`)}`, imageClass: '100', border: '8' },
      { image: `${dynamicImage(`avtar/16.jpg`)}`, imageClass: '80', border: '30' },
      { image: `${dynamicImage(`avtar/3.jpg`)}`, imageClass: '50', border: '35' },
    ],
  },
  {
    id: 2,
    child: [
      { image: `${dynamicImage(`avtar/16.jpg`)}`, imageClass: '60', roundClass: 'rounded-circle' },
      { image: `${dynamicImage(`user/1.jpg`)}`, imageClass: '80', border: '8' },
      { image: `${dynamicImage(`avtar/16.jpg`)}`, imageClass: '60', roundClass: 'rounded-circle' },
    ],
  },
  {
    id: 3,
    child: [
      { image: `${dynamicImage(`user/3.jpg`)}`, imageClass: '40', roundClass: 'rounded-circle' },
      { image: `${dynamicImage(`user/5.jpg`)}`, imageClass: '40', roundClass: 'rounded-circle' },
      { image: `${dynamicImage(`user/1.jpg`)}`, imageClass: '40', roundClass: 'rounded-circle' },
    ],
  },
];