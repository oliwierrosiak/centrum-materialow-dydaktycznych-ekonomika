import { createContext, type Dispatch, type SetStateAction } from "react";

type CurrentLessonType = {
    currentLesson:string,
    setCurrentLesson:Dispatch<SetStateAction<string>>
}

const CurrentLessonContext = createContext<CurrentLessonType>({
    currentLesson:'',
    setCurrentLesson:()=>{}
})  

export default CurrentLessonContext