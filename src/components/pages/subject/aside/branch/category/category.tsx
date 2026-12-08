import { useContext, useEffect, useRef } from 'react'
import SelectedLinkContext from '../../../../../../context/selectedLink'
import styles from './category.module.css'
import type { categoriesType } from '../../../../../../types/branchType'

function Category(props:categoriesType)
{
    const selectedLinkContext = useContext(SelectedLinkContext)

    const innerLiClicked = () =>
    {
        selectedLinkContext.setId(props.id)
    }

    return(
        <li className={`${styles.innerLi} ${selectedLinkContext.id === props.id?styles.selected:''}`} onClick={innerLiClicked}>{props.name}</li>
    )
}

export default Category