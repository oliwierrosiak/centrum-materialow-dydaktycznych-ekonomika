import { createContext, type Dispatch, type SetStateAction } from "react";

type SelectedLinkContextType = {
    id: number,
    setId:Dispatch<SetStateAction<number>>

}

const SelectedLinkContext = createContext<SelectedLinkContextType>({
    id:0,
    setId:()=>{},
})

export default SelectedLinkContext