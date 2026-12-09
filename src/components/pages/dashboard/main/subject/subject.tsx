import type { SubjectType } from '../../../../../types/subjectType'
import styles from './subject.module.css'
import { useNavigate } from 'react-router'


function Subject(props:SubjectType)
{
    const navigation = useNavigate()

    const linkClicked = ()=>
    {
        const subjectId = '9843y59774759345'
        navigation(`/subject/${subjectId}/49723784y74y2342`)
    }

    return(
        <article className={styles.article} onClick={linkClicked}>
            <div className={styles.imgContainer}>
                <div className={styles.shadow}></div>
                <img src={props.img} className={styles.img}/>
            </div>
            <h2 className={styles.h2}>{props.name}</h2>
        </article>
    )
}

export default Subject