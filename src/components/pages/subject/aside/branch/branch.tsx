import React, { useContext, useEffect, useRef, useState } from 'react'
import Arrow from '../../../../../assets/svg/arrow'
import type { BranchType } from '../../../../../types/branchType'
import styles from './branch.module.css'
import SelectedLinkContext from '../../../../../context/selectedLink'
import Category from './category/category'

function Branch(props:BranchType)
{
    const {id} = useContext(SelectedLinkContext)

    const liRef = useRef<null|HTMLLIElement>(null)

    const displayCategoriesSetter = () =>
    {
        const categories = [...props.categories]
        if(categories.filter(x=>x.id === id).length)
        {
            return true
        }
        else
        {
            return false
        }
    }

    const [displayCategories,setDisplayCategories] = useState(displayCategoriesSetter())

    const liClicked = (e:React.MouseEvent<HTMLLIElement>) =>
    {
        const element = e.target as HTMLElement
        if(!element.closest(`.${styles.ul}`))
        {
            setDisplayCategories(!displayCategories)
        }
    }

    useEffect(()=>{
        if(displayCategoriesSetter() && liRef.current)
        {
            const nav = document.querySelector('.nav')!
            nav.scrollTo(0,liRef.current.offsetTop-liRef.current.children[1].clientHeight*4)
            // Moze byc cos nie tak ze scrollowaniem bo robie * 4
        }
    },[liRef.current])

    return(
        <li ref={liRef} className={styles.branch} onClick={liClicked}>
            <Arrow class={`${styles.arrow} ${displayCategories?styles.arrowDown:''}`}/>
            <h3>{props.name}</h3>

            <ul className={`${styles.ul} ${displayCategories?styles.ulDisplay:''}`}>
                {props.categories.map(x=><Category {...x}/>)}    
            </ul>

        </li>
    )
}

export default Branch