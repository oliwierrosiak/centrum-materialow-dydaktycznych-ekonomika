import type { TypeForSvg } from "./typeForSvg";

type PathProps = {
    pathClass:string
}

type Props = TypeForSvg & PathProps

function Heart(props:Props)
{
    return(
        <svg className={props.class} viewBox="-0.72 -0.72 25.44 25.44" version="1.1" stroke-width="2.4">

<g id="SVGRepo_bgCarrier" stroke-width="0"/>

<g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"/>

<g id="SVGRepo_iconCarrier">

 <g transform="translate(0 -1028.4)"> <path d="m7 1031.4c-1.5355 0-3.0784 0.5-4.25 1.7-2.3431 2.4-2.2788 6.1 0 8.5l9.25 9.8 9.25-9.8c2.279-2.4 2.343-6.1 0-8.5-2.343-2.3-6.157-2.3-8.5 0l-0.75 0.8-0.75-0.8c-1.172-1.2-2.7145-1.7-4.25-1.7z" className={props.pathClass}/> </g> </g>

</svg>
    )
}

export default Heart