import { useEffect, useState } from 'react';
import CurrentLessonContext from '../../../../context/currentLesson';
import type { LessonType } from '../../../../types/lessonType';
import Article from './article/article';
import styles from './main.module.css'

import img1 from '../../../../assets/img/1.png'
import img2 from '../../../../assets/img/2.png'
import img3 from '../../../../assets/img/3.png'
import img4 from '../../../../assets/img/4.webp'

import postacIloczynowa from '../../../../assets/img/postac_iloczynowa.pdf'
import postacOgolna from '../../../../assets/img/postac_ogolna.pdf'
import postacKanoniczna from '../../../../assets/img/postac_kanoniczna.pdf'
import miejsceZerowe from '../../../../assets/img/miejsce_zerowe.pdf'

const lessons:LessonType[] = [
    {
        id: 84721,
        title: 'Postacie funkcji kwadratowej',
        content: 'Funkcja kwadratowa to funkcja opisana wzorem:\nf(x) = ax² + bx + c\n\nGdzie:\na, b, c – współczynniki rzeczywiste,\na ≠ 0 – współczynnik przy x² nie może być równy zero.\n\nPostać kanoniczna:\nf(x) = a(x - p)² + q\n\nWierzchołek paraboli ma współrzędne W = (p, q).\n\nPostać iloczynowa:\nf(x) = a(x - x₁)(x - x₂)\n\nGdzie x₁ i x₂ to miejsca zerowe funkcji.\n\nWspółczynnik a określa kierunek ramion paraboli:\na > 0 – ramiona skierowane do góry.\na < 0 – ramiona skierowane w dół.',
        imgs: [img4],
        files: [
            {name:'Postać Ogólna.pdf',file:postacOgolna},
            {name:'Postać Iloczynowa.pdf',file:postacIloczynowa},
            {name:'Postać Kanoniczna.pdf',file:postacKanoniczna}
        ]
    },
    {
        id: 93642,
        title: 'Wierzchołek, monotoniczność i zbiór wartości',
        content: 'Wierzchołek paraboli:\nDla funkcji w postaci ogólnej f(x) = ax² + bx + c współrzędne wierzchołka obliczamy ze wzorów:\n\np = -b / 2a\nq = -Δ / 4a\n\nGdzie Δ = b² - 4ac.\nWierzchołek: W = (p, q).\n\nOś symetrii:\nx = p\n\nMonotoniczność funkcji:\n\nJeżeli a > 0:\n- Funkcja maleje w przedziale (-∞, p].\n- Funkcja rośnie w przedziale [p, +∞).\n\nJeżeli a < 0:\n- Funkcja rośnie w przedziale (-∞, p].\n- Funkcja maleje w przedziale [p, +∞).\n\nZbiór wartości:\nJeżeli a > 0: W = [q, +∞).\nJeżeli a < 0: W = (-∞, q].\n\nFunkcja osiąga wartość najmniejszą lub największą w wierzchołku paraboli.',
        imgs: [img3,img1],
        files: []
    },
    {
        id: 72583,
        title: 'Miejsca zerowe, dziedzina i znak funkcji',
        content: 'Miejsca zerowe funkcji kwadratowej:\nTo argumenty, dla których wartość funkcji wynosi zero.\n\nObliczamy je za pomocą wyróżnika trójmianu kwadratowego:\nΔ = b² - 4ac\n\nJeżeli Δ > 0, funkcja posiada dwa miejsca zerowe:\nx₁ = (-b - √Δ) / 2a\nx₂ = (-b + √Δ) / 2a\n\nJeżeli Δ = 0, funkcja posiada jedno miejsce zerowe:\nx₀ = -b / 2a\n\nJeżeli Δ < 0, funkcja nie posiada miejsc zerowych w zbiorze liczb rzeczywistych.\n\nDziedzina funkcji:\nKażda funkcja kwadratowa ma dziedzinę D = R.\n\nZnak funkcji:\n\nJeżeli funkcja posiada dwa miejsca zerowe:\n\nDla a > 0:\n- Funkcja jest dodatnia poza miejscami zerowymi.\n- Funkcja jest ujemna pomiędzy miejscami zerowymi.\n\nDla a < 0:\n- Funkcja jest ujemna poza miejscami zerowymi.\n- Funkcja jest dodatnia pomiędzy miejscami zerowymi.\n\nJeżeli Δ < 0, funkcja zachowuje znak współczynnika a dla wszystkich argumentów.',
        imgs: [],
        files: [
            {name:'Miejsce zerowe.pdf',file:miejsceZerowe}
        ]
    },
        {
        id: 61847,
        title: 'Wykres funkcji kwadratowej – parabola',
        content: 'Wykresem funkcji kwadratowej jest parabola.\n\nNajważniejsze elementy paraboli:\n- Wierzchołek – punkt, w którym funkcja osiąga wartość najmniejszą lub największą.\n- Oś symetrii – prosta dzieląca parabolę na dwie symetryczne części.\n- Miejsca zerowe – punkty przecięcia wykresu z osią OX.\n- Punkt przecięcia z osią OY – punkt o współrzędnych (0, c).\n\nKierunek ramion paraboli:\n- Jeżeli a > 0, ramiona są skierowane do góry.\n- Jeżeli a < 0, ramiona są skierowane w dół.\n\nSzerokość paraboli:\n- Im większa wartość bezwzględna współczynnika a, tym parabola jest węższa.\n- Im mniejsza wartość bezwzględna współczynnika a, tym parabola jest szersza.\n\nPrzykład:\nf(x) = 2x² oraz g(x) = 0,5x².\nObie parabole mają wierzchołek W = (0, 0), ale wykres funkcji f jest węższy od wykresu funkcji g.',
        imgs: [img2],
        files: []
    },
    {
        id: 52936,
        title: 'Przekształcanie postaci funkcji kwadratowej',
        content: 'Funkcję kwadratową można zapisać w trzech podstawowych postaciach: ogólnej, kanonicznej i iloczynowej.\n\nPostać ogólna:\nf(x) = ax² + bx + c\n\nPostać kanoniczna:\nf(x) = a(x - p)² + q\n\nPostać iloczynowa:\nf(x) = a(x - x₁)(x - x₂)\n\nPrzekształcanie postaci ogólnej do kanonicznej:\nNależy obliczyć współrzędne wierzchołka paraboli, a następnie podstawić je do wzoru postaci kanonicznej.\n\nPrzekształcanie postaci ogólnej do iloczynowej:\nNależy obliczyć deltę i miejsca zerowe, a następnie podstawić je do wzoru postaci iloczynowej.\n\nPrzykład:\nf(x) = x² - 6x + 8\n\nObliczamy deltę:\nΔ = 36 - 32 = 4\n\nObliczamy miejsca zerowe:\nx₁ = 2, x₂ = 4\n\nPostać iloczynowa:\nf(x) = (x - 2)(x - 4)\n\nObliczamy wierzchołek:\np = 3, q = -1\n\nPostać kanoniczna:\nf(x) = (x - 3)² - 1',
        imgs: [],
        files: []
    },
    {
        id: 78315,
        title: 'Odczytywanie własności funkcji kwadratowej z wykresu',
        content: 'Wykres funkcji kwadratowej pozwala odczytać wiele informacji bez konieczności wykonywania obliczeń.\n\nNa podstawie wykresu paraboli możemy określić:\n- Współrzędne wierzchołka W = (p, q).\n- Oś symetrii x = p.\n- Miejsca zerowe funkcji – punkty przecięcia z osią OX.\n- Punkt przecięcia z osią OY.\n- Kierunek ramion paraboli.\n- Zbiór wartości funkcji.\n- Przedziały monotoniczności.\n- Przedziały, w których funkcja przyjmuje wartości dodatnie i ujemne.\n\nPrzykład:\nJeżeli wierzchołek paraboli znajduje się w punkcie W = (2, -3), a ramiona są skierowane do góry, to:\n- Oś symetrii: x = 2.\n- Wartość najmniejsza funkcji wynosi -3.\n- Zbiór wartości: [-3, +∞).\n- Funkcja maleje w przedziale (-∞, 2].\n- Funkcja rośnie w przedziale [2, +∞).\n\nPamiętaj, że z wykresu należy odczytywać wartości z uwzględnieniem skali osi układu współrzędnych.',
        imgs: [img4,img1,img2,img3],
        files: []
    }
];

function Main()
{
    const [currentLesson,setCurrentLesson] = useState('')

    const liClicked = (id:number) =>
    {
        const element = document.querySelector(`#id-${id}`) as HTMLElement
        const header = document.querySelector('#header')!
        console.log(header)
        window.scrollTo(0,element.offsetTop-header.clientHeight - window.innerWidth/100*2)
    }

    useEffect(()=>{
        console.log(currentLesson)
    },[currentLesson])

    return(
        <CurrentLessonContext.Provider value={{currentLesson,setCurrentLesson}}>
        <main className={styles.main}>
            {lessons.map(x=><Article {...x}/>)}
            <nav className={styles.nav}>
                <ul>
                    {lessons.map(x=><li onClick={e=>liClicked(x.id)} className={currentLesson === `id-${x.id}`?styles.selected:''}>{x.title}</li>)}
                </ul>
            </nav>
        </main>
        </CurrentLessonContext.Provider>
    )
}

export default Main