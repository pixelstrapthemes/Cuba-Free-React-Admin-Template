import { dynamicImage } from "../../CommonComponent/CommonImage";

export const owlCarouselData = [
  { id: 1, image: `${dynamicImage(`slider/11.jpg`)}` },
  { id: 2, image: `${dynamicImage(`slider/9.jpg`)}` },
  { id: 3, image: `${dynamicImage(`slider/6.jpg`)}` },
];
export const controlCarouselData = [
  { id: 1, image: `${dynamicImage(`slider/6.jpg`)}` },
  { id: 2, image: `${dynamicImage(`slider/7.jpg`)}` },
  { id: 3, image: `${dynamicImage(`slider/10.jpg`)}` },
  { id: 4, image: `${dynamicImage(`slider/4.jpg`)}` },
  { id: 5, image: `${dynamicImage(`slider/1.jpg`)}` },
];
export const indicatorCarouselData = [
  { id: 1, image: `${dynamicImage(`slider/3.jpg`)}` },
  { id: 2, image: `${dynamicImage(`slider/8.jpg`)}` },
  { id: 3, image: `${dynamicImage(`slider/10.jpg`)}` },
];
export const captionCarouselData = [
  { id: 1, image: `${dynamicImage(`slider/9.jpg`)}`, captionHeader: 'The area in the house that is most comfortable.', captionText: "You can watch folks you wouldn't have in your house amuse you in your living room thanks to the development of television." },
  { id: 2, image: `${dynamicImage(`slider/1.jpg`)}`, captionHeader: 'Drawing Room', captionText: 'Regardless of how big or tiny your home is, think about hiring an interior designer. They give you a calm living atmosphere in addition to decorating your home.' },
  { id: 3, image: `${dynamicImage(`slider/2.jpg`)}`, captionHeader: 'House Interior', captionText: "If you want to alter your way of life, start with redesigning your house's interior." },
];
export const crossFadeCarouselData = [
  { id: 1, image: `${dynamicImage(`slider/1.jpg`)}` },
  { id: 2, image: `${dynamicImage(`slider/11.jpg`)}` },
  { id: 3, image: `${dynamicImage(`slider/7.jpg`)}` },
  { id: 4, image: `${dynamicImage(`slider/10.jpg`)}` },
];
export const individualCarouselData = [
  { id: 1, image: `${dynamicImage(`slider/5.jpg`)}`, interval: '10000' },
  { id: 2, image: `${dynamicImage(`slider/2.jpg`)}`, interval: '2000' },
  { id: 3, image: `${dynamicImage(`slider/10.jpg`)}` },
];
export const disableTouchSwipingData = [
  { id: 1, image: `${dynamicImage(`slider/4.jpg`)}` },
  { id: 2, image: `${dynamicImage(`slider/8.jpg`)}` },
  { id: 3, image: `${dynamicImage(`slider/6.jpg`)}` },
];
export const darkVariantData = [
  { id: 1, image: `${dynamicImage(`slider/1.jpg`)}`, captionHeader: 'We decorate our homes', captionText: 'If you have been dreaming about bringing your living room together, our designers are here to help. Come see what we can do for your space.' },
  { id: 2, image: `${dynamicImage(`slider/3.jpg`)}`, captionHeader: 'This couch is a great topic of conversation.', captionText: 'A sofa is the ideal spot to enjoy a movie, nod off, and wake up.' },
  { id: 3, image: `${dynamicImage(`slider/6.jpg`)}`, captionHeader: 'Sometimes all you really need to unwind is a comfortable couch.', captionText: 'A house you can create with your friends is a great place.' },
];
export const autoPlayVariantData = [
  { id: 1, image: `${dynamicImage(`slider/1.jpg`)}` },
  { id: 2, image: `${dynamicImage(`slider/2.jpg`)}` },
  { id: 3, image: `${dynamicImage(`slider/3.jpg`)}` },
  { id: 4, image: `${dynamicImage(`slider/4.jpg`)}` },
  { id: 5, image: `${dynamicImage(`slider/5.jpg`)}` },
  { id: 6, image: `${dynamicImage(`slider/6.jpg`)}` },
  { id: 7, image: `${dynamicImage(`slider/7.jpg`)}` },
  { id: 8, image: `${dynamicImage(`slider/8.jpg`)}` },
  { id: 9, image: `${dynamicImage(`slider/9.jpg`)}` },
  { id: 10, image: `${dynamicImage(`slider/10.jpg`)}` },
  { id: 11, image: `${dynamicImage(`slider/11.jpg`)}` },
];

// slider options
export const autoPlaySliderOptions = {
  dots: true,
  infinite: true,
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 1000,
  arrows: false,
  adaptiveHeight: true,
  centerPadding: '10px',
  draggable: false,
  responsive: [
    {
      breakpoint: 320,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};

export const mouseWheelSliderOptions = {
  dots: true,
  infinite: true,
  slidesToShow: 3,
  slidesToScroll: 3,
  autoplay: false,
  arrows: false,
  adaptiveHeight: true,
  centerPadding: '10px',
  draggable: true,
  responsive: [
    {
      breakpoint: 0,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 4,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
      },
    },
    {
      breakpoint: 960,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
};
