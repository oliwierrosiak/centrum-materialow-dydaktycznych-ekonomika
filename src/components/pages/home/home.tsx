import styles from './home.module.css'
import logo from '../../../assets/img/logo.png'
import MicrosoftLogo from '../../../assets/svg/microsoftLogo'
import { useContext, useEffect, useState } from 'react'
import Loading from '../../../assets/svg/loading'
import LoginContext from '../../../context/loginContext'

function Home()
{
    const [loading,setLoading] = useState<boolean>(false)

    const {setLogged} = useContext(LoginContext)

    useEffect(()=>{
        if(loading)
        {
            setTimeout(() => {
                // localStorage.setItem('logged','true')
                setLogged(true)
                setLoading(false)
            }, 3000);
        }
    },[loading])

    return(
        <div className={styles.container}>
            
            <main className={styles.main}>
            
            <img src={logo} className={styles.logo}/>
            <hr className={styles.hr}></hr>

            {loading ?<Loading class={styles.loading}/>
            :
            <button className={styles.btn} onClick={e=>setLoading(true)}>
                <MicrosoftLogo class={styles.microsoftLogo}/>
                Zaloguj się  
            </button>}
            <p className={styles.p}>Wszystkie materiały dydaktyczne Ekonomika w jednym miejscu! Odkrywaj materiały udostępniane przez nauczycieli, porządkuj swoją wiedzę i miej zawsze pod ręką wszystko, czego potrzebujesz do nauki.</p>
        </main>

            <aside className={styles.aside}>
                <div className={styles.shadow}></div>
            </aside>
        </div>
        
    )
}

export default Home