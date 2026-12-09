type FileType = {
    name:string,
    file:string
}

export type LessonType = {
    id:number,
    title:string,
    content:string,
    imgs:string[],
    files:FileType[]
}