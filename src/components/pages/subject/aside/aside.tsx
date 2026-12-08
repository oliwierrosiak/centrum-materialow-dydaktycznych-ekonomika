import styles from './aside.module.css'
import type { BranchType } from '../../../../types/branchType'
import Branch from './branch/branch'

const branches: BranchType[] = [
    {
        name: 'Wartość bezwzględna',
        categories: [
            'Interpretacja graficzna',
            'Równania z wartością bezwzględną',
            'Nierówności z wartością bezwzględną',
            'Wykres wartości bezwzględnej',
            'Równania kwadratowe z wartością bezwzględną'
        ]
    },
    {
        name: 'Funkcje',
        categories: [
            'Dziedzina i zbiór wartości funkcji',
            'Miejsca zerowe funkcji',
            'Monotoniczność funkcji',
            'Różnowartościowość i surjektywność',
            'Parzystość i nieparzystość funkcji',
            'Odczytywanie własności z wykresu',
            'Przekształcenia wykresów funkcji',
            'Składanie funkcji',
            'Funkcja odwrotna'
        ]
    },
    {
        name: 'Funkcja liniowa',
        categories: [
            'Postać ogólna i kierunkowa',
            'Wykres funkcji liniowej',
            'Miejsce zerowe funkcji liniowej',
            'Własności funkcji liniowej',
            'Równania i nierówności liniowe',
            'Układy równań liniowych',
            'Zastosowania funkcji liniowej'
        ]
    },
    {
        name: 'Funkcja kwadratowa',
        categories: [
            'Postać ogólna, kanoniczna i iloczynowa',
            'Wykres funkcji kwadratowej',
            'Własności funkcji kwadratowej',
            'Miejsca zerowe i wyróżnik',
            'Wzory Viète’a',
            'Równania kwadratowe',
            'Nierówności kwadratowe',
            'Równania i nierówności z parametrem',
            'Zadania optymalizacyjne',
            'Zastosowania funkcji kwadratowej'
        ]
    },
    {
        name: 'Wielomiany',
        categories: [
            'Działania na wielomianach',
            'Stopień i współczynniki wielomianu',
            'Wartość wielomianu',
            'Dzielenie wielomianów',
            'Schemat Hornera',
            'Twierdzenie o reszcie',
            'Twierdzenie Bézouta',
            'Rozkład wielomianów na czynniki',
            'Równania wielomianowe',
            'Nierówności wielomianowe'
        ]
    },
    {
        name: 'Granice',
        categories: [
            'Granica ciągu',
            'Granica funkcji',
            'Granice jednostronne',
            'Granice w nieskończoności',
            'Granice niewłaściwe',
            'Działania na granicach',
            'Granice funkcji wymiernych',
            'Wyrażenia nieoznaczone'
        ]
    },
    {
        name: 'Pochodne',
        categories: [
            'Definicja pochodnej',
            'Interpretacja geometryczna pochodnej',
            'Interpretacja fizyczna pochodnej',
            'Obliczanie pochodnych',
            'Reguły różniczkowania',
            'Równanie stycznej do wykresu funkcji',
            'Monotoniczność funkcji a pochodna',
            'Ekstrema lokalne funkcji',
            'Zadania optymalizacyjne'
        ]
    },
    {
        name: 'Ciągi',
        categories: [
            'Definicja i własności ciągów',
            'Wzór ogólny ciągu',
            'Monotoniczność ciągów',
            'Ograniczoność ciągów',
            'Granica ciągu',
            'Zastosowania ciągów'
        ]
    },
    {
        name: 'Ciąg arytmetyczny',
        categories: [
            'Definicja i własności',
            'Różnica ciągu arytmetycznego',
            'Wzór ogólny ciągu',
            'Suma początkowych wyrazów',
            'Zadania z ciągiem arytmetycznym'
        ]
    },
    {
        name: 'Ciąg geometryczny',
        categories: [
            'Definicja i własności',
            'Iloraz ciągu geometrycznego',
            'Wzór ogólny ciągu',
            'Suma początkowych wyrazów',
            'Szereg geometryczny',
            'Zadania z ciągiem geometrycznym'
        ]
    },
    {
        name: 'Logarytmy',
        categories: [
            'Definicja logarytmu',
            'Własności i działania na logarytmach',
            'Zmiana podstawy logarytmu',
            'Logarytm dziesiętny i naturalny',
            'Równania logarytmiczne',
            'Nierówności logarytmiczne',
            'Funkcja logarytmiczna'
        ]
    },
    {
        name: 'Trygonometria',
        categories: [
            'Funkcje trygonometryczne kąta ostrego',
            'Sinus, cosinus i tangens',
            'Wartości funkcji trygonometrycznych',
            'Koło trygonometryczne',
            'Funkcje trygonometryczne dowolnego kąta',
            'Tożsamości trygonometryczne',
            'Wzory redukcyjne',
            'Wzory na sumę i różnicę kątów',
            'Wzory podwójnego kąta',
            'Wykresy funkcji trygonometrycznych',
            'Równania trygonometryczne',
            'Twierdzenie sinusów',
            'Twierdzenie cosinusów'
        ]
    },
    {
        name: 'Planimetria',
        categories: [
            'Podstawowe pojęcia geometryczne',
            'Kąty i ich własności',
            'Trójkąty',
            'Czworokąty',
            'Wielokąty',
            'Przystawanie trójkątów',
            'Podobieństwo figur',
            'Twierdzenie Talesa',
            'Twierdzenie Pitagorasa',
            'Trygonometria w trójkącie',
            'Okrąg i koło',
            'Kąty w okręgu',
            'Wielokąty foremne',
            'Pola i obwody figur',
            'Geometria analityczna na płaszczyźnie'
        ]
    },
    {
        name: 'Stereometria',
        categories: [
            'Podstawowe pojęcia stereometryczne',
            'Proste i płaszczyzny w przestrzeni',
            'Graniastosłupy',
            'Ostrosłupy',
            'Walec',
            'Stożek',
            'Kula',
            'Przekroje brył',
            'Kąty w przestrzeni',
            'Pola powierzchni brył',
            'Objętości brył',
            'Zadania optymalizacyjne w stereometrii'
        ]
    },
    {
        name: 'Statystyka',
        categories: [
            'Średnia arytmetyczna',
            'Średnia ważona',
            'Mediana',
            'Dominanta',
            'Rozstęp danych',
            'Wariancja',
            'Odchylenie standardowe',
            'Interpretacja danych statystycznych',
            'Diagramy i wykresy statystyczne'
        ]
    },
    {
        name: 'Kombinatoryka',
        categories: [
            'Reguła mnożenia',
            'Reguła dodawania',
            'Permutacje',
            'Wariacje bez powtórzeń',
            'Wariacje z powtórzeniami',
            'Kombinacje',
            'Dwumian Newtona',
            'Trójkąt Pascala',
            'Zadania kombinatoryczne'
        ]
    },
    {
        name: 'Prawdopodobieństwo',
        categories: [
            'Doświadczenia losowe i zdarzenia',
            'Zdarzenie pewne i niemożliwe',
            'Działania na zdarzeniach',
            'Klasyczna definicja prawdopodobieństwa',
            'Prawdopodobieństwo zdarzenia przeciwnego',
            'Prawdopodobieństwo sumy zdarzeń',
            'Prawdopodobieństwo warunkowe',
            'Zdarzenia niezależne',
            'Drzewa probabilistyczne',
            'Schemat Bernoulliego'
        ]
    }
];

function Aside()
{
    return(
        <aside className={styles.aside}>
            <h1 className={styles.h1}>Matematyka</h1>
            <hr className={styles.hr}></hr>
            <nav className={styles.nav}>
                <ul className={styles.ol}>
                    {branches.map(x=><Branch {...x}/>)}
                </ul>
            </nav>
        </aside>
    )
}

export default Aside