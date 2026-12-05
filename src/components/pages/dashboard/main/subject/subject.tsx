import type { SubjectType } from '../../../../../types/subjectType'
import styles from './subject.module.css'

function Subject(props:SubjectType)
{
    return(
        <article className={styles.article}>
            <div className={styles.imgContainer}>
                <div className={styles.shadow}></div>
                <img src={props.img} className={styles.img}/>
            </div>
            <h2 className={styles.h2}>{props.name}</h2>
        </article>
    )
}

export default Subject