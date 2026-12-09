import { useContext, useEffect, useRef } from 'react'
import SelectedLinkContext from '../../../../../../context/selectedLink'
import styles from './category.module.css'
import type { categoriesType } from '../../../../../../types/branchType'
import { useNavigate, useParams } from 'react-router'

function Category(props:categoriesType)
{
    const selectedLinkContext = useContext(SelectedLinkContext)

    const params = useParams()
    const navigate = useNavigate()

    const innerLiClicked = () =>
    {

        selectedLinkContext.setId(props.id)

        const generateId = () =>
        {
            const numbers = [1,2,3,4,5,6,7,8,9,0]
            const id = []
            for(let i = 0;i<20;i++)
            {
                const random = Math.floor(Math.random()*numbers.length)
                id.push(numbers[random])
            }
            return id.join('')
        }

        navigate(`/subject/${params.subjectId}/${generateId()}`)
    }

    return(
        <li className={`${styles.innerLi} ${selectedLinkContext.id === props.id?styles.selected:''}`} onClick={innerLiClicked}>{props.name}</li>
    )
}

export default Category