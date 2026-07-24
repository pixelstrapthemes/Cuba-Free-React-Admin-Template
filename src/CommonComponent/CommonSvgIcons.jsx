export const SVG = (props) => {
  return (
    <svg className={props.className} style={props.style} onClick={props.onClick} width={props.width} height={props.height}>
      <use href={`${import.meta.env.BASE_URL}assets/svg/icon-sprite.svg#${props.iconId}`}></use>
    </svg>
  );
};
export default SVG;