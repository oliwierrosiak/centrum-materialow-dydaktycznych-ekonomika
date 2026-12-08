import { useState } from 'react'
import styles from './search.module.css'
import SearchIcon from '../../../assets/svg/search'

function Search()
{
    const [inputValue,setInputValue] = useState('')
    const [inputFocused,setInputFocused] = useState(false)

    return(
        <search className={styles.search}>
            <input type='text' value={inputValue} onChange={e=>setInputValue(e.target.value)} className={styles.input} placeholder='Wyszukaj materiał...' onFocus={e=>setInputFocused(true)} onBlur={e=>setInputFocused(false)}/>
            <div className={styles.inputBorder}>
                <div className={`${styles.inputBorderFill} ${inputFocused?styles.inputBorderFilled:''}`}></div>
            </div>
            <button className={styles.btn}>
                <SearchIcon class={styles.searchIcon}/>
            </button>
        </search>
    )
}

export default Search