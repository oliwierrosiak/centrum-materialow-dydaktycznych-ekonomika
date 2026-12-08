import { useState } from 'react'
import Arrow from '../../../../../assets/svg/arrow'
import type { BranchType } from '../../../../../types/branchType'
import styles from './branch.module.css'

function Branch(props:BranchType)
{
    const [displayCategories,setDisplayCategories] = useState(false)

    const liClicked = (e:React.MouseEvent<HTMLLIElement>) =>
    {
        const element = e.target as HTMLElement
        if(!element.closest(`.${styles.ul}`))
        {
            setDisplayCategories(!displayCategories)

        }
    }

    return(
        <li className={styles.branch} onClick={liClicked}>
            <Arrow class={`${styles.arrow} ${displayCategories?styles.arrowDown:''}`}/>
            {props.name}

            <ul className={`${styles.ul} ${displayCategories?styles.ulDisplay:''}`}>
                {props.categories.map(x=><li className={styles.innerLi}>{x}</li>)}    
            </ul>

        </li>
    )
}

export default Branch