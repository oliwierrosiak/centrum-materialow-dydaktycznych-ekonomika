import type { TypeForSvg } from "./typeForSvg";

function Loading(props:TypeForSvg)
{
    return(
        <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid" className={props.class}>
        <g>
        <circle cx="50" cy="50" fill="none" stroke="#298A81" stroke-width="10" r="35" stroke-dasharray="164.93361431346415 56.97787143782138">
        <animateTransform attributeName="transform" type="rotate" repeatCount="indefinite" dur="1s" values="0 50 50;360 50 50" keyTimes="0;1"/>
        </circle>
        <g/></g>
        </svg>
    )
}

export default Loading