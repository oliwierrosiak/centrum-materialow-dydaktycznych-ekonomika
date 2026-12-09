import styles from './header.module.css'
import logo from '../../assets/img/logo.png'
import Search from './search/search'
import User from './user/user'
import Heart from '../../assets/svg/heart'
import SearchIcon from '../../assets/svg/search'
import { useNavigate } from 'react-router'

function Header()
{
    const navigate = useNavigate()

    const logoClicked = () =>
    {
        navigate('/')
    }

    return(
        <header className={styles.header} id='header'>
            <img src={logo} className={styles.logo} onClick={logoClicked}/>

            <Search />

            <div className={styles.rightMenu}>
                <div className={styles.searchContainer}>
                    <SearchIcon class={styles.search} />
                </div>
                <button className={styles.liked}>
                    <Heart class={styles.heart} pathClass={styles.path}/>
                </button>
                <User />
            </div>
        </header>
    )
}

export default Header