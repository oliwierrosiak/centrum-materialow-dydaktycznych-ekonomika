import Header from "../../header/header"
import Aside from "./aside/aside"
import Main from "./main/main"
import styles from './subject.module.css'

function Subject()
{
    return (
        <>
        <Header/>
        <div className={styles.container}>
            <Aside/>
            <Main />
        </div>
        </>
    )
}

export default Subject