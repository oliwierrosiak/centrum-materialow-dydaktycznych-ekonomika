import type { TypeForSvg } from "./typeForSvg";


function Arrow(props:TypeForSvg)
{
    return(
        <svg className={props.class} viewBox="0 0 1024 1024"><path d="M338.752 104.704a64 64 0 000 90.496l316.8 316.8-316.8 316.8a64 64 0 0090.496 90.496l362.048-362.048a64 64 0 000-90.496L429.248 104.704a64 64 0 00-90.496 0z"/></svg>
    )
}

export default Arrow