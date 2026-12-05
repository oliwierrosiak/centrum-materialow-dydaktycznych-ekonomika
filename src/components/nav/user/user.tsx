import styles from './user.module.css'
import userDefaultIcon from '../../../assets/img/user.png'

function User()
{
    return(
        <button className={styles.user}>
            <img src={userDefaultIcon}/>
        </button>
    )
}

export default User