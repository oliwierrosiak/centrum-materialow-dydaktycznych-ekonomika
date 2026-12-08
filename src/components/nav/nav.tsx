import styles from './nav.module.css'
import logo from '../../assets/img/logo.png'
import Search from './search/search'
import User from './user/user'
import Heart from '../../assets/svg/heart'
import SearchIcon from '../../assets/svg/search'

function Nav()
{
    return(
        <nav className={styles.nav}>
            <img src={logo} className={styles.logo} />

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
        </nav>
    )
}

export default Nav