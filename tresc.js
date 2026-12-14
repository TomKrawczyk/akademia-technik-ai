window.ACADEMY = {
  id: 'ai',
  icon: '◆',
  kicker: 'Techniki AI',
  title: 'Akademia Technik AI',
  subtitle: 'Praktyczny kurs pracy z modelami językowymi w sprzedaży: struktura promptu, research klienta, personalizacja bez „AI-slopu”, analiza rozmów, trening w role-play, automatyzacja oraz granice — RODO, halucynacje i weryfikacja faktów.',
  chips: ['Prompt', 'Research', 'Analiza rozmów', 'Automatyzacja', 'RODO'],
  stats: [{ b: '8', l: 'modułów' }, { b: '5', l: 'obszarów wdrożenia' }, { b: '30', l: 'dni do pierwszego efektu' }],
  intro: [
    { t: 'p', v: 'AI nie sprzedaje za ciebie. Nie zna klienta, nie ma relacji i nie ponosi odpowiedzialności za to, co powie. Ale potrafi w kilka minut zrobić to, co kiedyś zajmowało godzinę: streścić stronę firmy, przygotować warianty maila, przeanalizować transkrypcję rozmowy, zagrać rolę trudnego klienta.' },
    { t: 'p', v: 'Ten kurs jest o tym, jak używać jej tak, żeby realnie oszczędzać czas — i jak nie wpaść w trzy pułapki: halucynacje, utratę własnego głosu i wrzucanie do modelu danych, których wrzucać nie wolno.' }
  ],
  parts: [
    {
      name: 'Część I — Fundament',
      modules: [
        {
          n: '01',
          title: 'Co AI realnie potrafi, a czego nie',
          lede: 'Trzy mocne strony, trzy słabości i jedno pytanie, które warto zadać przed każdym użyciem.',
          blocks: [
            { t: 'p', v: 'Model językowy to bardzo dobry generator tekstu opartego na wzorcach. Potrafi przekształcić, streścić, zmienić ton, ułożyć strukturę, zadać pytania, zaproponować warianty. Nie potrafi sprawdzić faktów, których nie ma w danych, i nie wie, czego nie wie.' },
            { t: 'h', v: 'Trzy mocne strony' },
            { t: 'ul', v: [
              '<b>Transformacja</b> — z długiego tekstu krótki, z technicznego prosty, z agresywnego uprzejmy',
              '<b>Wariantowość</b> — pięć wersji tego samego maila w minutę, do wyboru i dopracowania',
              '<b>Struktura</b> — uporządkowanie notatek, wyciągnięcie obiekcji z transkrypcji, lista pytań'
            ] },
            { t: 'h', v: 'Trzy słabości' },
            { t: 'ul', v: [
              '<b>Halucynacje</b> — pewnie sformułowany fakt, który nie istnieje',
              '<b>Brak kontekstu</b> — nie zna twojego klienta, historii współpracy, polityki firmy',
              '<b>Uśrednienie</b> — pisze „poprawnie”, czyli jak wszyscy, co widać po pierwszym zdaniu'
            ] },
            { t: 'psy', v: '<b>Dlaczego AI brzmi tak samo:</b> model przewiduje najbardziej prawdopodobne słowo w kontekście. Statystycznie najbardziej prawdopodobny tekst to tekst przeciętny. Dlatego bez twojego kontekstu wynik jest zawsze „dobry i nijaki”.' },
            { t: 'quote', v: 'Pytanie kontrolne przed każdym użyciem: czy wynik mam zweryfikować, czy tylko przyspieszyć? Jeśli weryfikować — muszę mieć źródło. Jeśli przyspieszyć — mogę działać.' }
          ],
          key: [
            'AI transformuje, wariantuje i porządkuje. Nie zna faktów ani kontekstu.',
            'Trzy słabości: halucynacje, brak kontekstu, uśredniony styl.',
            'Zawsze rozstrzygnij: wynik do weryfikacji czy do przyspieszenia pracy.'
          ],
          quiz: {
            q: 'Które zadanie AI wykona najbezpieczniej?',
            opts: ['Podanie dokładnej ceny konkurenta', 'Streszczenie twoich notatek ze spotkania', 'Ocena zdolności kredytowej klienta', 'Prognoza popytu w branży na 2030'],
            a: 1,
            why: 'Streszczenie materiału, który dostarczyłeś, opiera się na danych wejściowych. Pozostałe wymagają wiedzy zewnętrznej, której model nie ma i którą może wymyślić.'
          }
        },
        {
          n: '02',
          title: 'Struktura promptu',
          lede: 'Pięć elementów, które zamieniają ogólną odpowiedź w użyteczną.',
          blocks: [
            { t: 'p', v: 'Prompt to nie pytanie, to brief. Im bardziej przypomina zlecenie dla wykonawcy, tym lepszy wynik. Pięć elementów wystarcza w większości przypadków.' },
            { t: 'h', v: 'Pięć elementów' },
            { t: 'ol', v: [
              '<b>Rola</b> — „jesteś handlowcem B2B w firmie wdrożeniowej”',
              '<b>Kontekst</b> — kim jest klient, co wiemy, jaka była rozmowa',
              '<b>Zadanie</b> — jedno konkretne: napisz, streść, wypisz, oceń',
              '<b>Format</b> — długość, struktura, ton, język',
              '<b>Ograniczenia</b> — czego nie robić: nie wymyślaj liczb, nie pisz ogólników'
            ] },
            { t: 'h', v: 'Porównanie' },
            { t: 'tbl', head: ['Słaby prompt', 'Dobry prompt'], rows: [
              ['„napisz maila do klienta”', '„jesteś handlowcem B2B. Klient: firma produkcyjna, 80 osób, rachunek 40 tys./rok, boi się przestojów. Napisz mail po rozmowie: 3 punkty ustaleń, jedno pytanie, max 90 słów, bez emoji, ton rzeczowy”'],
              ['„streść tę rozmowę”', '„streść transkrypcję w 5 punktach: problem, liczby, obiekcje, ustalenia, następny krok. Nie dodawaj nic od siebie”'],
              ['„popraw to”', '„przepisz, skracając o 40%, usuwając przymiotniki oceniające, zachowując wszystkie liczby i daty”']
            ] },
            { t: 'warn', v: '<b>Nie łącz pięciu zadań w jednym prompcie.</b> „Napisz maila, wymyśl ofertę, oceń klienta i przygotuj plan” daje wynik przeciętny we wszystkim. Jedno zadanie na prompt, potem kolejny krok na wyniku poprzedniego.' },
            { t: 'psy', v: '<b>Dlaczego ograniczenia działają:</b> model domyślnie wybiera najbezpieczniejszą, najbardziej ogólną odpowiedź. Zakazy („nie wymyślaj liczb”, „bez frazesów”) zawężają przestrzeń i wymuszają konkret.' }
          ],
          key: [
            'Prompt = rola, kontekst, zadanie, format, ograniczenia.',
            'Jedno zadanie na jeden prompt.',
            'Ograniczenia („nie wymyślaj liczb”) są tak samo ważne jak polecenia.'
          ],
          quiz: {
            q: 'Co najczęściej brakuje w promptach, które dają ogólne odpowiedzi?',
            opts: ['Długości', 'Kontekstu i ograniczeń', 'Emoji', 'Języka'],
            a: 1,
            why: 'Bez kontekstu model nie wie, o kim pisze, a bez ograniczeń wybiera najbardziej ogólne sformułowania. To dwa najczęściej pomijane elementy.'
          }
        }
      ]
    },
    {
      name: 'Część II — Codzienna praca',
      modules: [
        {
          n: '03',
          title: 'Research klienta z AI',
          lede: 'Jak w 10 minut mieć kontekst, który kiedyś zajmował godzinę — i czego nie wierzyć bez sprawdzenia.',
          blocks: [
            { t: 'p', v: 'Research przed rozmową jest najbardziej oczywistym zastosowaniem AI, a jednocześnie miejscem, w którym najłatwiej o błąd. Model może streścić stronę, którą mu wkleisz, ale nie powinien być źródłem faktów o firmie.' },
            { t: 'h', v: 'Bezpieczny workflow' },
            { t: 'ol', v: [
              'zbierz materiał sam: strona firmy, KRS/CEIDG, oferty pracy, LinkedIn, komunikaty',
              'wklej materiał do modelu i poproś o strukturę: branża, skala, sygnały zmian, możliwe problemy',
              'poproś o pięć pytań diagnostycznych dopasowanych do tej firmy',
              'poproś o hipotezy, nie fakty — i sprawdź każdą liczbę w źródle',
              'wynik zapisz w CRM jako notatkę, nie jako prawdę'
            ] },
            { t: 'h', v: 'Sygnały, których warto szukać' },
            { t: 'ul', v: [
              'rekrutacje — nowa zmiana, nowy oddział, wzrost wolumenu',
              'zmiany w zarządzie — nowy decydent, nowe priorytety',
              'komunikaty o inwestycjach i finansowaniu',
              'skargi i opinie — realne problemy operacyjne',
              'sezonowość i struktura zatrudnienia'
            ] },
            { t: 'warn', v: '<b>Nie wklejaj danych osobowych bez potrzeby.</b> Do researchu wystarczy nazwa firmy, NIP i informacje publiczne. Dane kontaktowe klientów, umowy i wyliczenia finansowe to materiał, który nie musi trafiać do modelu zewnętrznego.' },
            { t: 'quote', v: 'AI jest dobrym asystentem researchu i złym źródłem. Wklej materiał, poproś o strukturę, sprawdź liczby.' }
          ],
          key: [
            'Model porządkuje materiał, który mu dasz — nie jest źródłem faktów o firmie.',
            'Proś o hipotezy i pytania, nie o pewne stwierdzenia.',
            'Do researchu wystarczą dane publiczne; nie wklejaj danych osobowych.'
          ],
          quiz: {
            q: 'Najbezpieczniejszy sposób researchu z AI?',
            opts: ['Zapytać model o przychody firmy', 'Wkleić stronę i raport KRS, poprosić o strukturę i pytania, liczby sprawdzić w źródle', 'Poprosić o listę kontaktów do decydentów', 'Poprosić o prognozę decyzji klienta'],
            a: 1,
            why: 'Model przetwarza dostarczony materiał i porządkuje go. Wszystko, czego nie ma w źródle, jest hipotezą, którą trzeba sprawdzić.'
          }
        },
        {
          n: '04',
          title: 'Personalizacja bez „AI-slopu”',
          lede: 'Jak pisać z AI tak, żeby tekst brzmiał jak ty — i jak rozpoznać moment, w którym lepiej napisać samemu.',
          blocks: [
            { t: 'p', v: '„AI-slop” to tekst poprawny gramatycznie i całkowicie pozbawiony treści: „W dzisiejszym dynamicznie zmieniającym się świecie...” Klient rozpoznaje go w pierwszym zdaniu i traktuje jak spam. Problem nie leży w modelu, a w braku twojego kontekstu w prompcie.' },
            { t: 'h', v: 'Trzy zabiegi, które ratują tekst' },
            { t: 'ol', v: [
              '<b>Wklej swój własny tekst</b> — dwa, trzy maile, które naprawdę wysłałeś. Poproś o styl na ich podstawie.',
              '<b>Podaj jeden konkret</b> — nazwę firmy, liczbę, zdarzenie. Bez konkretu nie ma personalizacji.',
              '<b>Zakaż frazesów</b> — wypisz je: „dynamicznie”, „kompleksowe rozwiązania”, „w dzisiejszych czasach”, „mam przyjemność”.'
            ] },
            { t: 'h', v: 'Przykład promptu personalizującego' },
            { t: 'card', v: '„Napisz mail follow-up (max 80 słów, bez emoji, ton rzeczowy). Kontekst: rozmowa z kierownikiem operacyjnym w firmie X, 4 przestoje w roku po 40 tys. zł, ustaliliśmy wizję lokalną na czwartek. Wklejam dwa moje poprzednie maile — pisz w tym stylu. Nie używaj słów: kompleksowy, dynamiczny, innowacyjny. Zakończ jednym pytaniem.”' },
            { t: 'warn', v: '<b>Nigdy nie wysyłaj tekstu, którego nie przeczytałeś na głos.</b> Zdania, których nie da się wypowiedzieć bez skrępowania, brzmią w mailu tak samo. Czytanie na głos to najszybszy test.' },
            { t: 'psy', v: '<b>Efekt ujednolicenia:</b> jeśli wszyscy używają tego samego modelu z podobnymi promptami, wszystkie maile stają się podobne. Twoją przewagą jest to, czego model nie ma: konkretna wiedza o kliencie i własny głos.' }
          ],
          key: [
            'AI-slop bierze się z braku kontekstu, nie z modelu.',
            'Wklej własne teksty i jeden konkret o kliencie, zakaż frazesów.',
            'Test: przeczytaj na głos. Jeśli brzmi sztucznie, wyślij ponownie do poprawy.'
          ],
          quiz: {
            q: 'Najskuteczniejszy sposób, żeby mail z AI brzmiał jak ty?',
            opts: ['Prosić o „profesjonalny ton”', 'Wkleić własne wcześniejsze maile jako wzór stylu', 'Skracać do 3 zdań', 'Używać więcej emoji'],
            a: 1,
            why: 'Model dopasowuje styl do przykładów. Dwa twoje maile dają więcej niż jakiekolwiek określenie tonu.'
          }
        },
        {
          n: '05',
          title: 'Analiza rozmów i transkrypcje',
          lede: 'Największa realna oszczędność czasu: nagranie, transkrypcja, wyciągnięcie obiekcji i błędów.',
          blocks: [
            { t: 'p', v: 'Większość handlowców nie wie, jak naprawdę brzmią ich rozmowy. Pamięć wygładza: pamiętamy, co chcieliśmy powiedzieć, nie co powiedzieliśmy. Transkrypcja usuwa ten efekt i pokazuje rzeczy, których nie da się zobaczyć inaczej.' },
            { t: 'h', v: 'Workflow w czterech krokach' },
            { t: 'ol', v: [
              'nagraj rozmowę (za zgodą rozmówcy, zgodnie z zasadami firmy)',
              'transkrybuj — ręcznie, narzędziem lub modelem z funkcją audio',
              'poproś o analizę: problem klienta, liczby, obiekcje, ustalenia, momenty, w których mówiłeś za długo',
              'wyciągnij jedną zmianę na następną rozmowę'
            ] },
            { t: 'h', v: 'Co analizować' },
            { t: 'tbl', head: ['Element', 'Po co'], rows: [
              ['stosunek mówienia', 'jeśli mówisz > 60% czasu, nie diagnozujesz'],
              ['pytania otwarte vs zamknięte', 'za mało otwartych = brak diagnozy'],
              ['pierwsze 30 sekund', 'najczęstsze miejsce utraty rozmowy'],
              ['obiekcje i odpowiedzi', 'powtarzalne wzorce do poprawy'],
              ['moment domknięcia', 'czy zaproponowałeś konkretny termin']
            ] },
            { t: 'warn', v: '<b>Zgoda i RODO.</b> Nagrywanie rozmów wymaga podstawy prawnej i najczęściej zgody rozmówcy. Nie nagrywaj klientów bez wiedzy firmy i bez jasnej informacji. Transkrypcja z danymi osobowymi to przetwarzanie danych — sprawdź, gdzie trafia.' },
            { t: 'p', v: 'Efekt kumulacyjny: jedno nagranie tygodniowo i jedna poprawka daje po kwartale kilkanaście skorygowanych nawyków. To więcej niż jakiekolwiek szkolenie, bo dotyczy twoich własnych rozmów.' }
          ],
          key: [
            'Transkrypcja pokazuje rozmowę taką, jaka była — pamięć tego nie potrafi.',
            'Analizuj stosunek mówienia, pytania, pierwsze 30 sekund, obiekcje i domknięcie.',
            'Nagrywanie wymaga zgody i podstawy prawnej.'
          ],
          quiz: {
            q: 'Mówisz 70% czasu rozmowy. Co to oznacza?',
            opts: ['Dobra prezentacja', 'Brak diagnozy — klient nie miał kiedy powiedzieć, czego chce', 'Klient jest niezainteresowany', 'Dobra kontrola rozmowy'],
            a: 1,
            why: 'Przy przewadze mówienia nie ma miejsca na pytania. W sprzedaży konsultacyjnej celem jest 40–50% czasu mówienia, reszta słuchania.'
          }
        }
      ]
    },
    {
      name: 'Część III — Trening i automatyzacja',
      modules: [
        {
          n: '06',
          title: 'AI jako partner do treningu',
          lede: 'Role-play z trudnym klientem o dowolnej godzinie — i jak zrobić to dobrze.',
          blocks: [
            { t: 'p', v: 'Największą barierą w treningu sprzedaży jest brak partnera. AI rozwiązuje to całkowicie: możesz ćwiczyć dowolną rozmowę, w dowolnym momencie, tyle razy, ile chcesz, bez kosztu wizerunkowego.' },
            { t: 'h', v: 'Jak skonstruować role-play' },
            { t: 'card', v: '„Zagraj klienta: właściciel firmy produkcyjnej, 80 osób, profil D (szybki, konkretny, nieufny). Masz rachunek 40 tys. zł rocznie, boisz się przestojów. Nie zgadzasz się łatwo, przerywasz, pytasz o cenę w trzecim zdaniu. Odpowiadaj krótko, maksymalnie dwa zdania. Nie wychodź z roli, dopóki nie napiszę STOP.”' },
            { t: 'h', v: 'Po ćwiczeniu: analiza' },
            { t: 'ul', v: [
              'poproś o ocenę: co zadziałało, gdzie straciłeś inicjatywę, jakie obiekcje zostały nierozbrojone',
              'poproś o trzy alternatywne odpowiedzi na najsłabszy moment',
              'poproś o ocenę w skali i jedno konkretne zalecenie na następną próbę',
              'powtórz tę samą scenkę z poprawką — porównanie jest kluczowe'
            ] },
            { t: 'psy', v: '<b>Dlaczego to działa:</b> trening w bezpiecznym środowisku obniża lęk przed odrzuceniem, który jest główną przyczyną unikania telefonów. Ćwiczenie „na sucho” przenosi gotowość na realną rozmowę.' },
            { t: 'warn', v: '<b>AI jest zbyt miłym klientem.</b> Domyślnie modele są ugodowe i szybko się zgadzają. Jeśli scenka idzie ci zbyt łatwo, dopisz w prompcie: „nie zgadzaj się na pierwszą propozycję, zadawaj trudne pytania, bądź sceptyczny”.' }
          ],
          key: [
            'AI daje nieograniczonego partnera do ćwiczeń bez kosztu wizerunkowego.',
            'Scenka: profil, kontekst, poziom oporu, limit długości odpowiedzi.',
            'Po ćwiczeniu analiza i powtórzenie z poprawką.'
          ],
          quiz: {
            q: 'Co trzeba dopisać do scenki, żeby trening był wartościowy?',
            opts: ['Więcej pochwał', 'Poziom oporu i zakaz łatwej zgody', 'Dłuższe odpowiedzi', 'Inny język'],
            a: 1,
            why: 'Modele domyślnie ustępują. Bez wyraźnego oporu scenka staje się teatrem, w którym wszystko się udaje.'
          }
        },
        {
          n: '07',
          title: 'Automatyzacja i granice',
          lede: 'Co warto automatyzować, czego nie wolno — i jak nie zbudować fabryki spamu.',
          blocks: [
            { t: 'p', v: 'Automatyzacja ma sens tam, gdzie powtarzalność jest wysoka, a decyzja prosta. Nie ma sensu tam, gdzie wartość leży w indywidualnym kontakcie — a sprzedaż B2B jest właśnie tam.' },
            { t: 'tbl', head: ['Warto automatyzować', 'Nie warto'], rows: [
              ['streszczenia rozmów i notatki do CRM', 'pierwszy kontakt z nowym klientem'],
              ['przypomnienia o follow-upach', 'rozmowy o cenie i warunkach'],
              ['raporty tygodniowe z danych', 'odpowiedzi na reklamacje'],
              ['wzbogacanie danych publicznych o firmie', 'wysyłka masowych, niespersonalizowanych maili'],
              ['przygotowanie wariantów treści do wyboru', 'decyzje o rabatach']
            ] },
            { t: 'h', v: 'Trzy granice, których nie przekraczasz' },
            { t: 'ol', v: [
              '<b>Dane osobowe</b> — nie wrzucaj do modeli zewnętrznych baz klientów, umów i danych kontaktowych bez podstawy prawnej',
              '<b>Zgoda i transparentność</b> — jeśli używasz AI do komunikacji, nie udawaj człowieka; nie generuj fałszywych referencji ani opinii',
              '<b>Odpowiedzialność</b> — za treść odpowiada ten, kto wysłał, nie model'
            ] },
            { t: 'warn', v: '<b>Nie scrapuj i nie kupuj baz „do AI”.</b> Masowe pozyskiwanie kontaktów bez zgody łamie RODO i regulaminy platform, a wysyłka do takich baz niszczy domenę i reputację firmy. Legalne źródło to formularze opt-in i dane publiczne wykorzystywane punktowo, nie hurtowo.' },
            { t: 'quote', v: 'AI pozwala zrobić w godzinę to, co zajmowało trzy. Nie zmienia jednak tego, że sprzedaż nadal opiera się na zaufaniu — a zaufania nie da się zautomatyzować.' }
          ],
          key: [
            'Automatyzuj powtarzalne, nie relacyjne.',
            'Trzy granice: dane osobowe, zgoda i transparentność, odpowiedzialność.',
            'Zero scrapowania i kupnych baz — to łamie RODO i niszczy reputację.'
          ],
          quiz: {
            q: 'Które zadanie najlepiej nadaje się do automatyzacji?',
            opts: ['Pierwszy telefon do nowego klienta', 'Notatka do CRM po rozmowie', 'Negocjacja rabatu', 'Odpowiedź na reklamację'],
            a: 1,
            why: 'Notatka jest powtarzalna i niskiego ryzyka. Pozostałe wymagają relacji, oceny i odpowiedzialności, których nie deleguje się modelowi.'
          }
        },
        {
          n: '08',
          title: 'Pięć wdrożeń w 30 dni',
          lede: 'Plan startowy: od pierwszego promptu do realnej oszczędności czasu w miesiąc.',
          blocks: [
            { t: 'p', v: 'Większość osób po szkoleniu z AI nie zmienia nic, bo próbuje wdrożyć wszystko naraz. Pięć małych wdrożeń po jednym na tydzień daje trwałą zmianę nawyku.' },
            { t: 'h', v: 'Tydzień 1: research przed rozmową' },
            { t: 'p', v: 'Przed trzema rozmowami w tygodniu wklej do modelu stronę firmy i raport KRS. Poproś o strukturę i pięć pytań diagnostycznych. Sprawdź liczby w źródle. Zapisz wynik w CRM.' },
            { t: 'h', v: 'Tydzień 2: warianty maila' },
            { t: 'p', v: 'Do każdego follow-upu przygotuj dwie wersje: krótką i rozszerzoną. Wybierz i popraw ręcznie. Cel: skrócenie czasu pisania o połowę, nie oddanie pisania modelowi.' },
            { t: 'h', v: 'Tydzień 3: jedna transkrypcja' },
            { t: 'p', v: 'Nagraj jedną rozmowę (za zgodą), przeanalizuj stosunek mówienia, pytania i domknięcie. Wprowadź jedną poprawkę w kolejnych pięciu rozmowach.' },
            { t: 'h', v: 'Tydzień 4: role-play i szablon' },
            { t: 'p', v: 'Zrób trzy ćwiczenia z trudnym klientem według własnego profilu. Zapisz najlepsze sformułowania w jednym pliku „moje zdania” — to twoja biblioteka, nie skrypt.' },
            { t: 'tbl', head: ['Efekt po 30 dniach', 'Miara'], rows: [
              ['krótszy research', 'czas przygotowania do rozmowy'],
              ['lepsze maile', 'odsetek odpowiedzi na follow-up'],
              ['więcej diagnozy', 'stosunek mówienia poniżej 60%'],
              ['mniej lęku', 'liczba wykonanych prób telefonicznych'],
              ['własny styl', 'brak frazesów w wysyłanych tekstach']
            ] },
            { t: 'p', v: 'Na koniec rzecz najważniejsza: AI jest narzędziem, nie strategią. Nie naprawi słabej oferty, nie zbuduje zaufania i nie zastąpi decyzji, którą musisz podjąć sam. Ale jeśli masz dobry proces, potrafi skrócić jego najbardziej nużące części o połowę.' }
          ],
          key: [
            'Jedno wdrożenie na tydzień, nie wszystko naraz.',
            'Mierz czas i odsetek odpowiedzi, nie „wrażenie, że idzie szybciej”.',
            'Biblioteka własnych zdań jest trwalsza niż jakikolwiek prompt.'
          ],
          quiz: {
            q: 'Jaki jest najlepszy pierwszy krok we wdrożeniu AI w codziennej pracy?',
            opts: ['Automatyzacja całego lejka', 'Jedno małe wdrożenie z pomiarem czasu, np. research przed rozmową', 'Zakup narzędzia', 'Szkolenie całego zespołu'],
            a: 1,
            why: 'Małe wdrożenie daje szybki, mierzalny efekt i buduje nawyk. Automatyzacja całości bez doświadczenia zwykle kończy się porzuceniem narzędzia.'
          }
        }
      ]
    }
  ]
};
