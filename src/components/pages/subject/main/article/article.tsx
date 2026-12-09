import { useContext, useEffect, useRef } from 'react'
import type { LessonType } from '../../../../../types/lessonType'
import styles from './article.module.css'
import CurrentLessonContext from '../../../../../context/currentLesson'
import PdfIcon from '../../../../../assets/svg/pdf'

function Article(props:LessonType)
{
    const articleRef = useRef<null|HTMLElement>(null)

    const {setCurrentLesson} = useContext(CurrentLessonContext)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
                        if(articleRef.current)
                        {
                            setCurrentLesson(articleRef.current.id)
                        }
                    }
                })
            },
            {
                threshold: 0.5
            }
        )

        if (articleRef.current) {
            observer.observe(articleRef.current)
        }

        return () => {
            observer.disconnect()
        }
    }, [])

    return(
        <article ref={articleRef} className={styles.article} id={`id-${props.id}`}>
            <header className={styles.header}>
                <h2>{props.title}</h2>
            </header>
            <p className={styles.content}>
                {props.content}
            </p>
            <div className={`${styles.gallery} ${props.imgs.length > 1?styles.manyImg:''}`}>
                {props.imgs.map(x=><img src={x} />)}
            </div>

            {props.files.length ? <>
                <hr className={styles.hr}></hr>

                <section className={styles.files}>
                    <h3 className={styles.h3}>Pliki do Lekcji:</h3>

                    {props.files.map(x=><a href={x.file} download className={styles.file}>
                        <div className={styles.iconContainer}>
                            <PdfIcon class={styles.icon}/>
                        </div>
                        {x.name}
                    </a>)}
                </section>
            </>:''}

        </article>
    )
}

export default Article