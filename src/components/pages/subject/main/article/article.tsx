import type { LessonType } from '../../../../../types/lessonType'
import styles from './article.module.css'

function Article(props:LessonType)
{
    return(
        <article className={styles.article} id={`id-${props.id}`}>
            <header className={styles.header}>
                <h2>{props.title}</h2>
            </header>
            <p className={styles.content}>
                {props.content}
            </p>
        </article>
    )
}

export default Article