import styles from './user.module.css'
import userDefaultIcon from '../../../assets/img/user.png'
import { useContext, useEffect, useState } from 'react'
import Logout from '../../../assets/svg/logout'
import LoginContext from '../../../context/loginContext'

function User()
{
    const [displayMenu,setDisplayMenu] = useState(false)

    const {setLogged} = useContext(LoginContext)

    const windowClicked = (e:MouseEvent)=>
    {
        const element = e.target as HTMLElement
        if(!element.closest(`.${styles.user}`))
        {
            setDisplayMenu(false)
        }
    }

    const logout = () =>
    {
        setLogged(false)
        localStorage.removeItem('logged')
    }

    useEffect(()=>{
        window.addEventListener('click',windowClicked)
        return ()=>
        {
            window.removeEventListener('click',windowClicked)
        }
    },[])

    return(
        <div className={styles.user}>
            <button className={styles.btn} onClick={e=>setDisplayMenu(!displayMenu)}>
                <img src={userDefaultIcon}/>
            </button>
            
            <div className={`${styles.menu} ${displayMenu?styles.displayMenu:''}`}>
                <img src={userDefaultIcon} className={styles.menuUserImg}/>
                <h2>Oliwier Rosiak</h2>
                <h3>Uczeń</h3>
                <hr className={styles.hr}></hr>
                <button className={styles.logout} onClick={logout}>
                    <Logout class={styles.logoutIcon}/>
                    Wyloguj się
                </button>
            </div>
        </div>
    )
}

export default User