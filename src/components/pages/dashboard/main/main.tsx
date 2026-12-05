import styles from './main.module.css'
import math from '../../../../assets/img/math.png'
import Subject from './subject/subject'
import type { SubjectType } from '../../../../types/subjectType'

const subjects:SubjectType[] = [
    {name:'Matematyka dfdfsdf sdf sdfsdf sdf dfdfsd fsdfsdfsdsdf',img:math},
    {name:'Matematyka',img:math},
    {name:'Matematyka',img:math},
    {name:'Matematyka',img:math},
    {name:'Matematyka',img:math},
    {name:'Matematyka',img:math},
    {name:'Matematyka',img:math},
    {name:'Matematyka',img:math},
    {name:'Matematyka',img:math},
]

function Main()
{
    return(
        <main className={styles.main}>

            <h1>Witaj Oliwier Rosiak, czego się dziś uczymy?</h1>

            {subjects.map((x)=><Subject {...x}/>)}

        </main>
    )
}

export default Main