import { createContext, type Dispatch, type SetStateAction } from "react";

type LoginContextType = {
    logged:boolean,
    setLogged:Dispatch<SetStateAction<boolean>>
}

const LoginContext = createContext<LoginContextType>({
    logged:false,
    setLogged:()=>{}
})

export default LoginContext