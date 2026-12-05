import styles from './main.module.css'
import Subject from './subject/subject'
import type { SubjectType } from '../../../../types/subjectType'
import math from '../../../../assets/img/math.png'
import physics from '../../../../assets/img/physics.png'
import biology from '../../../../assets/img/biology.png'
import chemistry from '../../../../assets/img/chemistry.png'
import english from '../../../../assets/img/english.png'
import german from '../../../../assets/img/german.png'
import polish from '../../../../assets/img/polish.png'
import geography from '../../../../assets/img/geography.png'
import history from '../../../../assets/img/history.png'
import it from '../../../../assets/img/it.png'

const subjects:SubjectType[] = [
    {name:'Matematyka',img:math},
    {name:'Fizyka',img:physics},
    {name:'Biologia',img:biology},
    {name:'Chemia',img:chemistry},
    {name:'Język Angielski',img:english},
    {name:'Język Niemiecki',img:german},
    {name:'Język Polski',img:polish},
    {name:'Geografia',img:geography},
    {name:'Historia',img:history},
    {name:'Informatyka',img:it},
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