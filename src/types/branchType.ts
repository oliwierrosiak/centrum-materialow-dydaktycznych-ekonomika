export type categoriesType = {
    name:string,
    id:number
}

export type BranchType = {
    name:string,
    categories:categoriesType[],
}