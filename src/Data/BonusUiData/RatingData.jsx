import { EyeIcon, MouthIcon } from "../../CommonComponent/SvgIcons";

export const getMovieRating = (rating) => {
  switch (rating) {
    case 1:
      return 'Bad';
    case 2:
      return 'Mediocre';
    case 3:
      return 'Good';
    case 4:
      return 'Awesome';
  }
};

export const getReversedRating = (rating) => {
  switch (rating) {
    case 5:
      return 'Strongly Agree';
    case 4:
      return 'Agree';
    case 3:
      return 'Neither Agree or Disagree';
    case 2:
      return 'Disagree';
    case 1:
      return 'Strongly Disagree';
  }
};

export const getAnimatedRating = [
  { id: 1, mainClass: 'angry', eyeLeft: 'eye left', eyeRight: 'eye right', eyeIcon: <EyeIcon />, mouthIcon: <MouthIcon />, mouthClass: 'mouth' },
  { id: 2, mainClass: 'sad', eyeLeft: 'eye left', eyeRight: 'eye right', eyeIcon: <EyeIcon />, mouthIcon: <MouthIcon />, mouthClass: 'mouth' },
  { id: 3, mainClass: 'ok' },
  { id: 4, mainClass: 'good', eyeLeft: 'eye left', eyeRight: 'eye right', eyeIcon: <EyeIcon />, mouthIcon: <MouthIcon />, mouthClass: 'mouth' },
  { id: 5, mainClass: 'happy', eyeLeft: 'eye left', eyeRight: 'eye right', eyeIcon: <EyeIcon /> },
];
