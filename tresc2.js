/* Część IV–V: Ethan Mollick — co-intelligence, jagged frontier, cztery zasady */
(function () {
  var A = window.ACADEMY;
  A.deckCount = 18;
  A.parts.push({
    name: 'Część IV — Ethan Mollick',
    modules: [
      {
        n: '09',
        title: 'Ethan Mollick: co-intelligence',
        lede: 'Profesor Wharton, który bada AI w pracy od pierwszych dni ChatGPT. Jego rama jest najbardziej praktyczna, jaką mamy.',
        md: `Ethan Mollick wykłada na Wharton School i bada, jak sztuczna inteligencja zmienia pracę — nie w laboratorium, a w firmach, które już jej używają. Jego książka *Co-Intelligence* (2024) i publikowane badania dają ramę, którą można zastosować w sprzedaży bez technicznego zaplecza.

## Dlaczego akurat on
- **Bada realne użycie, nie możliwości modeli.** Interesuje go, co ludzie robią z AI w codziennej pracy i gdzie im to szkodzi.
- **Nazywa rzeczy po imieniu.** Zamiast „rewolucji” mówi o konkretnych zadaniach, w których AI pomaga, i tych, w których psuje wynik.
- **Pisze dla praktyków.** Jego zasady mieszczą się na jednej kartce i można je sprawdzić w poniedziałek.

## Dwa pojęcia, które warto znać
**Secret cyborgs** — pracownicy, którzy używają AI po cichu, bo boją się, że zostaną uznani za oszustów albo że firma tego zabroni. Skutek: organizacja nie wie, gdzie AI już działa, i nie może nauczyć się na cudzych doświadczeniach. W sprzedaży to bardzo częste: handlowiec pisze maile modelem, ale nikomu o tym nie mówi.

**Jagged frontier** — granica możliwości AI nie jest gładka, a postrzępiona: przy jednych zadaniach model jest znakomity, przy podobnych — bezużyteczny. Szczegóły w module 10.

## Cztery zasady pracy z AI
1. **Zawsze zapraszaj AI do stołu.** Przy każdym nowym zadaniu sprawdź, czy model może pomóc — nawet jeśli wydaje się, że nie.
2. **Bądź człowiekiem w pętli.** Odpowiadasz za wynik ty, nie model.
3. **Traktuj AI jak osobę, ale powiedz jej, jaką osobą ma być.** Rola w prompcie to nie ozdobnik — to warunek sensownej odpowiedzi.
4. **Zakładaj, że to najgorsza AI, jakiej kiedykolwiek użyjesz.** Model będzie się poprawiał; buduj nawyki, nie przywiązanie do wersji.

> Największym ryzykiem nie jest to, że AI cię zastąpi. Jest to, że będziesz jej używać bez zrozumienia, gdzie zawodzi.

! Praktyczna konsekwencja „secret cyborgs”: jeśli w zespole nie ma zgody na jawne używanie AI, ludzie i tak jej używają — tylko nikt nie wie jak i nikt nie wychwytuje błędów.`,
        key: [
          'Mollick bada realne użycie AI w pracy, nie możliwości modeli.',
          'Secret cyborgs: ukryte użycie AI niszczy uczenie się organizacji.',
          'Cztery zasady: zapraszaj, bądź w pętli, traktuj jak osobę, zakładaj najgorszą wersję.'
        ],
        quiz: {
          q: 'Czym są „secret cyborgs” w rozumieniu Mollicka?',
          opts: ['Boty udające ludzi', 'Pracownicy używający AI po cichu, bez wiedzy organizacji', 'Modele AI działające w tle', 'Zautomatyzowane kampanie mailowe'],
          a: 1,
          why: 'To ludzie, którzy używają AI, ale się z tym ukrywają. Skutek: firma nie wie, gdzie AI działa, i nie potrafi wyłapać jej błędów.'
        }
      },
      {
        n: '10',
        title: 'Jagged frontier: gdzie AI pomaga, a gdzie szkodzi',
        lede: 'Eksperyment na konsultantach, który pokazał, że granica możliwości modeli jest postrzępiona.',
        md: `Mollick razem z Fabrizio Dell’Acqua i zespołem przeprowadzili badanie na konsultantach BCG (2023). Uczestnicy rozwiązywali zadania z zakresu pracy konsultingowej — część w obszarze „wewnątrz granicy” możliwości AI, część „poza nią”. Granicę wyznaczyli badacze na podstawie testów modelu, a nie intuicji uczestników.

## Wyniki
- **Wewnątrz granicy:** z AI konsultanci wykonali o około 12% więcej zadań, o około 25% szybciej i z wyższą oceną jakości (ok. 40% lepszą).
- **Poza granicą:** z AI wyniki były **gorsze** — trafność spadła o kilkanaście punktów procentowych. Model przekonywał, a konsultanci mu wierzyli.

## Co to znaczy dla sprzedaży
Granica nie przebiega tam, gdzie podpowiada intuicja. Zadania „podobne” mogą leżeć po dwóch jej stronach:

| Wewnątrz granicy (AI pomaga) | Poza granicą (AI szkodzi) |
| streszczenie notatek ze spotkania | ocena wiarygodności klienta |
| przepisanie maila na inny ton | wymyślenie argumentu o konkurencji |
| struktura prezentacji | prognoza, czy klient kupi |
| lista pytań diagnostycznych | wyliczenie marży bez danych |

## Reguła praktyczna
Zadaj sobie jedno pytanie: **czy mogę sprawdzić wynik w pięć minut?** Jeśli tak — używaj AI śmiało (streszczenie, przeformułowanie, struktura). Jeśli nie — potrzebujesz źródła i własnej oceny, a nie modelu.

~ Badanie miało ograniczenia (jedna firma, jedno narzędzie, jeden moment rozwoju technologii). Wnioskiem nie jest „AI jest dobra” ani „AI jest zła”, a to, że **umiejętność rozpoznania granicy jest rzadsza niż umiejętność pisania promptów**.

> AI nie jest ani mądra, ani głupia. Jest bardzo dobra w jednych zadaniach i przekonująco zła w innych — a różnicy nie widać z zewnątrz.

! Najczęstszy błąd: używanie AI do zadań, w których nie da się szybko sprawdzić wyniku, i traktowanie pewności tonu jako dowodu poprawności.`,
        key: [
          'Granica możliwości AI jest postrzępiona: podobne zadania mogą leżeć po dwóch stronach.',
          'Wewnątrz granicy: szybciej i lepiej. Poza: gorzej, ale przekonująco.',
          'Test: czy mogę sprawdzić wynik w pięć minut?'
        ],
        quiz: {
          q: 'Które zadanie leży bezpiecznie wewnątrz granicy możliwości AI?',
          opts: ['Ocena, czy klient kupi', 'Streszczenie twoich notatek ze spotkania', 'Prognoza marży bez danych', 'Wymyślenie argumentu o konkurencji'],
          a: 1,
          why: 'Streszczenie materiału, który dostarczyłeś, można sprawdzić w kilka minut. Pozostałe wymagają wiedzy zewnętrznej i weryfikacji, której nie ma.'
        }
      },
      {
        n: '11',
        title: 'Cztery zasady w praktyce handlowca',
        lede: 'Każda z zasad Mollicka przełożona na konkretne zadania w sprzedaży B2B.',
        md: `Zasady brzmią ogólnie, dopóki nie przypisze się im konkretnych zadań. Poniżej praktyczne zastosowania.

## 1. Zawsze zapraszaj AI do stołu
Przy każdym nowym zadaniu zadaj pytanie: czy model może dać mi pierwszy szkic? Nie musi być idealny — wystarczy, że skróci drogę do wersji, którą i tak poprawisz. Przykłady: plan rozmowy, lista pytań, struktura maila, warianty tematu.

## 2. Bądź człowiekiem w pętli
Odpowiedzialność zostaje po twojej stronie. W praktyce: nie wysyłaj tekstu, którego nie przeczytałeś na głos; nie podawaj liczby, której nie sprawdziłeś; nie obiecuj terminu, którego nie potwierdziłeś w firmie. Model nie ponosi kosztu błędu — ty tak.

## 3. Traktuj AI jak osobę, ale powiedz, jaką
Rola i kontekst zmieniają odpowiedź bardziej niż długość promptu. „Jesteś handlowcem B2B w firmie wdrożeniowej, klient to kierownik operacyjny, boi się przestojów” daje inny tekst niż „napisz maila”. To nie magia — to zawężenie przestrzeni możliwych odpowiedzi.

## 4. Zakładaj, że to najgorsza wersja
Modele będą się poprawiać. Dlatego nie buduj procesu wokół konkretnej wersji ani nie przywiązuj się do jednego narzędzia. Buduj nawyki: struktura promptu, weryfikacja, pomiar efektu.

| Zasada | W sprzedaży | Ryzyko, jeśli pominiesz |
| Zapraszaj | pierwszy szkic zamiast pustej kartki | tracisz czas na pracę, którą model skróci |
| Człowiek w pętli | czytasz na głos przed wysłaniem | wysyłasz tekst, który brzmi obco |
| Rola i kontekst | „jesteś…, klient to…” | ogólniki, AI-slop |
| Najgorsza wersja | nawyki, nie narzędzia | proces rozpada się przy zmianie modelu |

> Model nie jest partnerem, któremu delegujesz odpowiedzialność. Jest narzędziem, które skraca drogę do pierwszego szkicu — i nic więcej.

! Praktyka: jeśli nie umiesz w dwóch zdaniach powiedzieć, co AI zrobiła w tym zadaniu, prawdopodobnie nie wiesz, czego się nauczyłeś. Zapisuj to — to buduje umiejętność, nie zależność.`,
        key: [
          'Zapraszaj AI do każdego nowego zadania po pierwszy szkic.',
          'Odpowiedzialność i weryfikacja zostają po twojej stronie.',
          'Rola i kontekst w prompcie zmieniają więcej niż długość promptu.'
        ],
        quiz: {
          q: 'Co znaczy „bądź człowiekiem w pętli” w praktyce handlowca?',
          opts: ['Że AI ma wysyłać, a ty akceptujesz', 'Że weryfikujesz teksty, liczby i terminy przed wysłaniem', 'Że używasz AI tylko do researchu', 'Że nie używasz AI w ogóle'],
          a: 1,
          why: 'Odpowiedzialność za treść i zobowiązania zostaje po stronie człowieka. Model nie ponosi kosztu błędu — ty tak.'
        }
      },
      {
        n: '12',
        title: 'Weryfikacja, pomiar i granice',
        lede: 'Jak sprawdzać wynik, mierzyć efekt wdrożenia i nie wejść w konflikt z prawem.',
        md: `Ostatni element: trzy procedury, które trzeba mieć, zanim wdrożysz AI w codzienną pracę.

## Procedura 1: weryfikacja w trzech krokach
1. **Źródło** — czy każda liczba i nazwa ma pochodzenie, które możesz wskazać?
2. **Spójność** — czy tekst nie zawiera obietnic, których firma nie może dotrzymać?
3. **Głos** — przeczytaj na głos. Jeśli nie umiesz tego powiedzieć bez skrępowania, nie wysyłaj.

## Procedura 2: pomiar
Mierz trzy rzeczy przed wdrożeniem i po miesiącu: czas przygotowania do rozmowy, odsetek odpowiedzi na follow-up, liczbę pytań zadanych przez klienta w rozmowie. Bez pomiaru „wdrożenie AI” jest przekonaniem, nie zmianą.

| Miara | Punkt wyjścia | Po 30 dniach |
| Czas przygotowania | np. 25 min | ? |
| Odpowiedzi na follow-up | np. 12% | ? |
| Pytania klienta w rozmowie | np. 2 | ? |

## Procedura 3: granice prawne i etyczne
- **Dane osobowe** — nie wrzucaj do zewnętrznych modeli baz klientów, umów i danych kontaktowych bez podstawy prawnej i zgody organizacji.
- **Transparentność** — nie udawaj człowieka, nie generuj fałszywych referencji ani opinii.
- **Odpowiedzialność** — za treść odpowiada ten, kto wysłał.
- **Deepfake i wizerunek** — generowanie wizerunku osób bez zgody to nie „kreatywność”, a ryzyko prawne.

## Czego nie automatyzować
Pierwszy kontakt, rozmowa o cenie, odpowiedź na reklamację, decyzja o rabacie. W tych miejscach wartość leży w relacji i ocenie, a nie w szybkości.

> AI jest najlepsza tam, gdzie można sprawdzić wynik. Najgorsza tam, gdzie pewność tonu zastępuje weryfikację.

! Ostatnia rzecz: wdrożenie, którego nikt nie mierzy, zawsze „się udaje”. Mierz trzy liczby, żeby wiedzieć, czy naprawdę.`,
        key: [
          'Weryfikacja: źródło, spójność, głos.',
          'Pomiar: czas przygotowania, odpowiedzi na follow-up, pytania klienta.',
          'Granice: dane osobowe, transparentność, odpowiedzialność, wizerunek.'
        ],
        quiz: {
          q: 'Które zadanie NIE powinno być automatyzowane?',
          opts: ['Streszczenie notatek', 'Odpowiedź na reklamację', 'Warianty tematu maila', 'Lista pytań diagnostycznych'],
          a: 1,
          why: 'Reklamacja wymaga oceny, empatii i odpowiedzialności — a błąd kosztuje relację. To miejsce, w którym AI może przygotować szkic, ale nie decyzję.'
        }
      }
    ]
  });
})();

/* --- figury merytoryczne dopięte do modułów --- */
(function () {
  var A = window.ACADEMY;
  var MAP = {
    '10': ['img/ai-granica.svg', 'Postrzępiona granica możliwości AI.'],
    '11': ['img/ai-zasady.svg', 'Cztery zasady pracy z AI.'],
    '12': ['img/ai-wdrozenie.svg', 'Wdrożenie: cztery tygodnie, cztery nawyki.'],
  };
  A.parts.forEach(function (p) { p.modules.forEach(function (m) {
    var e = MAP[m.n]; if (!e) return;
    m.blocks = (m.blocks || []).concat([{ t: 'img', src: e[0], alt: e[1], cap: e[1] }]);
  }); });
})();
