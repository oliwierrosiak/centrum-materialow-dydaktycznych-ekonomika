import styles from './aside.module.css'
import type { BranchType } from '../../../../types/branchType'
import Branch from './branch/branch'
import SelectedLinkContext from '../../../../context/selectedLink';
import { useState } from 'react';

const branches: BranchType[] = [
    {
        name: 'Wartość bezwzględna',
        categories: [
            { id: 1, name: 'Interpretacja graficzna' },
            { id: 2, name: 'Równania z wartością bezwzględną' },
            { id: 3, name: 'Nierówności z wartością bezwzględną' },
            { id: 4, name: 'Wykres wartości bezwzględnej' },
            { id: 5, name: 'Równania kwadratowe z wartością bezwzględną' }
        ]
    },
    {
        name: 'Funkcje',
        categories: [
            { id: 6, name: 'Dziedzina i zbiór wartości funkcji' },
            { id: 7, name: 'Miejsca zerowe funkcji' },
            { id: 8, name: 'Monotoniczność funkcji' },
            { id: 9, name: 'Różnowartościowość i surjektywność' },
            { id: 10, name: 'Parzystość i nieparzystość funkcji' },
            { id: 11, name: 'Odczytywanie własności z wykresu' },
            { id: 12, name: 'Przekształcenia wykresów funkcji' },
            { id: 13, name: 'Składanie funkcji' },
            { id: 14, name: 'Funkcja odwrotna' }
        ]
    },
    {
        name: 'Funkcja liniowa',
        categories: [
            { id: 15, name: 'Postać ogólna i kierunkowa' },
            { id: 16, name: 'Wykres funkcji liniowej' },
            { id: 17, name: 'Miejsce zerowe funkcji liniowej' },
            { id: 18, name: 'Własności funkcji liniowej' },
            { id: 19, name: 'Równania i nierówności liniowe' },
            { id: 20, name: 'Układy równań liniowych' },
            { id: 21, name: 'Zastosowania funkcji liniowej' }
        ]
    },
    {
        name: 'Funkcja kwadratowa',
        categories: [
            { id: 22, name: 'Postać ogólna, kanoniczna i iloczynowa' },
            { id: 23, name: 'Wykres funkcji kwadratowej' },
            { id: 24, name: 'Własności funkcji kwadratowej' },
            { id: 25, name: 'Miejsca zerowe i wyróżnik' },
            { id: 26, name: 'Wzory Viète’a' },
            { id: 27, name: 'Równania kwadratowe' },
            { id: 28, name: 'Nierówności kwadratowe' },
            { id: 29, name: 'Równania i nierówności z parametrem' },
            { id: 30, name: 'Zadania optymalizacyjne' },
            { id: 31, name: 'Zastosowania funkcji kwadratowej' }
        ]
    },
    {
        name: 'Wielomiany',
        categories: [
            { id: 32, name: 'Działania na wielomianach' },
            { id: 33, name: 'Stopień i współczynniki wielomianu' },
            { id: 34, name: 'Wartość wielomianu' },
            { id: 35, name: 'Dzielenie wielomianów' },
            { id: 36, name: 'Schemat Hornera' },
            { id: 37, name: 'Twierdzenie o reszcie' },
            { id: 38, name: 'Twierdzenie Bézouta' },
            { id: 39, name: 'Rozkład wielomianów na czynniki' },
            { id: 40, name: 'Równania wielomianowe' },
            { id: 41, name: 'Nierówności wielomianowe' }
        ]
    },
    {
        name: 'Granice',
        categories: [
            { id: 42, name: 'Granica ciągu' },
            { id: 43, name: 'Granica funkcji' },
            { id: 44, name: 'Granice jednostronne' },
            { id: 45, name: 'Granice w nieskończoności' },
            { id: 46, name: 'Granice niewłaściwe' },
            { id: 47, name: 'Działania na granicach' },
            { id: 48, name: 'Granice funkcji wymiernych' },
            { id: 49, name: 'Wyrażenia nieoznaczone' }
        ]
    },
    {
        name: 'Pochodne',
        categories: [
            { id: 50, name: 'Definicja pochodnej' },
            { id: 51, name: 'Interpretacja geometryczna pochodnej' },
            { id: 52, name: 'Interpretacja fizyczna pochodnej' },
            { id: 53, name: 'Obliczanie pochodnych' },
            { id: 54, name: 'Reguły różniczkowania' },
            { id: 55, name: 'Równanie stycznej do wykresu funkcji' },
            { id: 56, name: 'Monotoniczność funkcji a pochodna' },
            { id: 57, name: 'Ekstrema lokalne funkcji' },
            { id: 58, name: 'Zadania optymalizacyjne' }
        ]
    },
    {
        name: 'Ciągi',
        categories: [
            { id: 59, name: 'Definicja i własności ciągów' },
            { id: 60, name: 'Wzór ogólny ciągu' },
            { id: 61, name: 'Monotoniczność ciągów' },
            { id: 62, name: 'Ograniczoność ciągów' },
            { id: 63, name: 'Granica ciągu' },
            { id: 64, name: 'Zastosowania ciągów' }
        ]
    },
    {
        name: 'Ciąg arytmetyczny',
        categories: [
            { id: 65, name: 'Definicja i własności' },
            { id: 66, name: 'Różnica ciągu arytmetycznego' },
            { id: 67, name: 'Wzór ogólny ciągu' },
            { id: 68, name: 'Suma początkowych wyrazów' },
            { id: 69, name: 'Zadania z ciągiem arytmetycznym' }
        ]
    },
    {
        name: 'Ciąg geometryczny',
        categories: [
            { id: 70, name: 'Definicja i własności' },
            { id: 71, name: 'Iloraz ciągu geometrycznego' },
            { id: 72, name: 'Wzór ogólny ciągu' },
            { id: 73, name: 'Suma początkowych wyrazów' },
            { id: 74, name: 'Szereg geometryczny' },
            { id: 75, name: 'Zadania z ciągiem geometrycznym' }
        ]
    },
    {
        name: 'Logarytmy',
        categories: [
            { id: 76, name: 'Definicja logarytmu' },
            { id: 77, name: 'Własności i działania na logarytmach' },
            { id: 78, name: 'Zmiana podstawy logarytmu' },
            { id: 79, name: 'Logarytm dziesiętny i naturalny' },
            { id: 80, name: 'Równania logarytmiczne' },
            { id: 81, name: 'Nierówności logarytmiczne' },
            { id: 82, name: 'Funkcja logarytmiczna' }
        ]
    },
    {
        name: 'Trygonometria',
        categories: [
            { id: 83, name: 'Funkcje trygonometryczne kąta ostrego' },
            { id: 84, name: 'Sinus, cosinus i tangens' },
            { id: 85, name: 'Wartości funkcji trygonometrycznych' },
            { id: 86, name: 'Koło trygonometryczne' },
            { id: 87, name: 'Funkcje trygonometryczne dowolnego kąta' },
            { id: 88, name: 'Tożsamości trygonometryczne' },
            { id: 89, name: 'Wzory redukcyjne' },
            { id: 90, name: 'Wzory na sumę i różnicę kątów' },
            { id: 91, name: 'Wzory podwójnego kąta' },
            { id: 92, name: 'Wykresy funkcji trygonometrycznych' },
            { id: 93, name: 'Równania trygonometryczne' },
            { id: 94, name: 'Twierdzenie sinusów' },
            { id: 95, name: 'Twierdzenie cosinusów' }
        ]
    },
    {
        name: 'Planimetria',
        categories: [
            { id: 96, name: 'Podstawowe pojęcia geometryczne' },
            { id: 97, name: 'Kąty i ich własności' },
            { id: 98, name: 'Trójkąty' },
            { id: 99, name: 'Czworokąty' },
            { id: 100, name: 'Wielokąty' },
            { id: 101, name: 'Przystawanie trójkątów' },
            { id: 102, name: 'Podobieństwo figur' },
            { id: 103, name: 'Twierdzenie Talesa' },
            { id: 104, name: 'Twierdzenie Pitagorasa' },
            { id: 105, name: 'Trygonometria w trójkącie' },
            { id: 106, name: 'Okrąg i koło' },
            { id: 107, name: 'Kąty w okręgu' },
            { id: 108, name: 'Wielokąty foremne' },
            { id: 109, name: 'Pola i obwody figur' },
            { id: 110, name: 'Geometria analityczna na płaszczyźnie' }
        ]
    },
    {
        name: 'Stereometria',
        categories: [
            { id: 111, name: 'Podstawowe pojęcia stereometryczne' },
            { id: 112, name: 'Proste i płaszczyzny w przestrzeni' },
            { id: 113, name: 'Graniastosłupy' },
            { id: 114, name: 'Ostrosłupy' },
            { id: 115, name: 'Walec' },
            { id: 116, name: 'Stożek' },
            { id: 117, name: 'Kula' },
            { id: 118, name: 'Przekroje brył' },
            { id: 119, name: 'Kąty w przestrzeni' },
            { id: 120, name: 'Pola powierzchni brył' },
            { id: 121, name: 'Objętości brył' },
            { id: 122, name: 'Zadania optymalizacyjne w stereometrii' }
        ]
    },
    {
        name: 'Statystyka',
        categories: [
            { id: 123, name: 'Średnia arytmetyczna' },
            { id: 124, name: 'Średnia ważona' },
            { id: 125, name: 'Mediana' },
            { id: 126, name: 'Dominanta' },
            { id: 127, name: 'Rozstęp danych' },
            { id: 128, name: 'Wariancja' },
            { id: 129, name: 'Odchylenie standardowe' },
            { id: 130, name: 'Interpretacja danych statystycznych' },
            { id: 131, name: 'Diagramy i wykresy statystyczne' }
        ]
    },
    {
        name: 'Kombinatoryka',
        categories: [
            { id: 132, name: 'Reguła mnożenia' },
            { id: 133, name: 'Reguła dodawania' },
            { id: 134, name: 'Permutacje' },
            { id: 135, name: 'Wariacje bez powtórzeń' },
            { id: 136, name: 'Wariacje z powtórzeniami' },
            { id: 137, name: 'Kombinacje' },
            { id: 138, name: 'Dwumian Newtona' },
            { id: 139, name: 'Trójkąt Pascala' },
            { id: 140, name: 'Zadania kombinatoryczne' }
        ]
    },
    {
        name: 'Prawdopodobieństwo',
        categories: [
            { id: 141, name: 'Doświadczenia losowe i zdarzenia' },
            { id: 142, name: 'Zdarzenie pewne i niemożliwe' },
            { id: 143, name: 'Działania na zdarzeniach' },
            { id: 144, name: 'Klasyczna definicja prawdopodobieństwa' },
            { id: 145, name: 'Prawdopodobieństwo zdarzenia przeciwnego' },
            { id: 146, name: 'Prawdopodobieństwo sumy zdarzeń' },
            { id: 147, name: 'Prawdopodobieństwo warunkowe' },
            { id: 148, name: 'Zdarzenia niezależne' },
            { id: 149, name: 'Drzewa probabilistyczne' },
            { id: 150, name: 'Schemat Bernoulliego' }
        ]
    }
];

function Aside()
{
    // const [selectedId,setSelectedId] = useState<number>(0) na bazie danych powinno tu byc 0
    const [selectedId,setSelectedId] = useState<number>(23)

    return(
        <SelectedLinkContext.Provider value={{id:selectedId,setId:setSelectedId}}>
        <aside className={styles.aside}>
            <h1 className={styles.h1}>Matematyka</h1>
            <hr className={styles.hr}></hr>
            <nav className={`${styles.nav} nav`}>
                <ul className={styles.ul}>
                    {branches.map(x=><Branch {...x}/>)}
                </ul>
            </nav>
        </aside>
        </SelectedLinkContext.Provider>
    )
}

export default Aside