---
title: Games Genre Taxonomy
description: Genre, Players, Objectives, Rules, Resources, Conflict, Controls, UI
categories:
  - PSY
tags:
  - Design
  - Gameplay
  - GameDev
  - Narration
  - Psychology
permalink: /gamegenretaxonomy/
aliases:
  - gamegenretaxonomy
---
Related notes: [Ludology](/ludology/)  [Game Design](/gamedesign/) [Game Mechanics](/gamemechanics/)  [Game Theory](/gametheory/) [Level Design](/leveldesign/)  

{% comment %}  [[Game Design]]  [[Game Theory]]   [[Classic Mechanics]]  [[Mechanics Single]] [[Ludology]] [[Game Theory]]  [[Lore]] {% endcomment %}



one /multiple solutions

https://www.youtube.com/@chalkbound
# Genre taxonomy
Genre taxonomy is flexible, but its good to layout it somehow:


**Action**
- Quick Time Events, Rhythm Games
- Stealth Challenges, Platforming, 
- Combat Mechanics  
**Skill**
- Precision Shooting, Reaction, Timing, Combo Chains, Balance Challenges 
**Strategy**
- Resource Management, Survival, Crafting and Building, Economic sim, tower defense
- Turn-Based Tactics - Planning moves in set phases.
- Abstract decision trees (chest)
**Exploration**
- Scavenger Hunts - Finding specific items, Species Discovery - Identifying new objects.
- Map Navigation - Traveling through unknown areas, Lore Uncovering - Discovering backstory details.
**Puzzle**
- Pattern Recognition, Sequence Puzzles, Match
-  Territory Control
- Logic, Cryptographic, Algorithm Design, Network Infiltration, Symmetry
- Limited Knowledge - Fog of War 
- Memory
- Time management 
- Physics Puzzles, Spatial
**Optimization**
- Worker Placement, Resource Management, Effective Network Building, Engine Building, Race
**Chance** 
- Dice, Card, Slot Machine, Betting
**Narrative**
- I Branching Storylines  Moral Dilemmas - Character Development  Mystery Solving 


--- 

| Rodzina      | Mechanika                            | Co dokładnie zalicza cel                                                                                                                                     |
| ------------ | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Przedmiot    | **Fetch / dostawa**                  | Wskazany obiekt trafia do gracza, odbiorcy albo miejsca. Można projektować osobno sposób zdobycia i trudność transportu.                                     |
| Przestrzeń   | **Odkrycie / search**                | Gracz lokalizuje nieznane wcześniej miejsce, obiekt lub osobę. Samo odkrycie wystarcza.                                                                      |
| Przestrzeń   | **Pokonanie trasy / traversal**      | Cel jest znany, ale gracz musi fizycznie do niego dotrzeć. Wyzwaniem jest ruch przez teren.                                                                  |
| Informacja   | **Dedukcja / identyfikacja**         | Gracz na podstawie danych ustala, _co jest prawdą_ — kto kłamie, gdzie pojawi się cel, jak działa reguła.                                                    |
| Informacja   | **Puzzle / konfiguracja**            | Gracz doprowadza układ do jednego ze stanów spełniających reguły. Otwarcie drzwi może być nagrodą za rozwiązanie.                                            |
| Inni aktorzy | **Wpływ / manipulacja zachowaniem**  | Gracz skłania autonomicznego aktora do działania — przekonuje go, prowokuje, odwraca uwagę albo wykorzystuje jego reakcję na otoczenie.                      |
| Decyzja      | **Wybór z konsekwencją / branching** | Gracz rozstrzyga, _który przyszły stan świata ma zaistnieć_. Dialog, wybór drogi i czyn w świecie mogą obsługiwać tę samą decyzję.                           |
| Sprawność    | **Wykonanie / mastery**              | Gracz wykonuje czynność z wymaganą precyzją, rytmem lub płynnością. Może od początku znać rozwiązanie i nadal musieć nauczyć się je wykonać.                 |
| Inni aktorzy | **Pokonanie przeciwnika**            | Aktywnie przeciwdziałający rywal traci możliwość dalszej walki albo ustępuje. Pojedynek, boss i oczyszczenie obozu korzystają z tego samego rdzenia.         |
| Inni aktorzy | **Pościg / utrzymanie kontaktu**     | Gracz przechwytuje ruchomy cel, śledzi go bez zgubienia albo zrywa kontakt jako uciekający. Liczy się położenie **względem drugiego aktora**.                |
| Inni aktorzy | **Eskorta / koordynacja ruchu**      | Drugi aktor musi dotrzeć do celu. Gracz dostosowuje tempo, trasę lub osłonę do jego zachowania.                                                              |
| Stan świata  | **Utrzymanie / przetrwanie**         | Warunek musi pozostawać spełniony przez pewien okres. Obrona osoby, przetrwanie nocy i utrzymanie działającej maszyny mają ten sam rdzeń.                    |
| Stan świata  | **Sterowanie systemem**              | Gracz zmienia parametry współzależnego systemu, aż uzyska efekt — np. populacja odradza się po zmianie warunków siedliska. System reaguje po drodze.         |
| Tworzenie    | **Konstrukcja według kryterium**     | Gracz sam wymyśla i buduje rozwiązanie, a gra sprawdza jego funkcję — np. czy przeprawa wytrzyma przejazd wozu. Wiele konstrukcji może przejść ten sam test. |
| Ekonomia     | **Alokacja / optymalizacja**         | Gracz rozdziela ograniczone środki między konkurujące potrzeby. Wynik zależy od całości planu — np. ile osad przetrwa przy jednym zapasie żywności.          |

a
..

| Hasło                                   | Rozbiór mechaniczny                                                                                                                                                                                                                                            |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Vault / find unlocker**               | Klucz trzeba przynieść → **fetch**. Trzeba zlokalizować ukryty przełącznik → **odkrycie**. Trzeba ustalić kombinację → **puzzle**. Samo `locked → unlocked` opisuje zmianę stanu drzwi.                                                                        |
| **Time pressure / wyścig**              | Deadline dodaje ograniczenie do dowolnego rdzenia. **Próba czasowa** mierzy czas wykonania. **Wyścig** mierzy kolejność ukończenia — gracz może przegrać mimo własnego świetnego czasu.                                                                        |
| **Tropienie / składanie z części**      | Podświetlone ślady prowadzące do celu → **nawigacja**. Odczytanie śladów, by przewidzieć trasę → **dedukcja**. Utrzymanie kontaktu z poruszającym się celem → **pościg**. Zebranie 5/5 śladów automatycznie odsłaniających cel → **kolekcja**, wariant fetcha. |
| **Learn / knowledge gate**              | Postać zdobywa flagę „zna język” → **odblokowanie dostępu**. Gracz poznaje regułę i sam stosuje ją w nowej sytuacji → **wiedza gracza**. Najczystszy test: przy drugim przejściu może użyć tej wiedzy od razu.                                                 |
| **Stealth / infiltracja**               | „Ukradnij dokument” → **fetch**. „Ukradnij dokument bez alarmu” → **fetch + ograniczenie wykrycia**. „Spraw, by straż uznała inną osobę za intruza” → **manipulacja zachowaniem**.                                                                             |
| **Choose path / dialog**                | Dwie drogi do tego samego wyniku dają **wybór metody**. Drogi prowadzące do różnych przyszłych stanów świata dają **branching**. Dialog może też służyć dedukcji lub negocjacji.                                                                               |
| **Pętla czasu**                         | Reset świata to **reguła czasu**. Odrębność projektu zależy od tego, co przetrwa reset: wiedza gracza, przedmiot, zmiana świata albo zapis wcześniejszych działań, z którymi można się zsynchronizować.                                                        |
| **Fail forward / świadome zaniechanie** | To **reguła konsekwencji**. Porażka, spóźnienie lub brak interwencji mogą uruchomić pełnoprawny dalszy przebieg questa. Gracz może decydować również przez to, czemu pozwala się wydarzyć.                                                                     |

person with a monster face / shape shifters / delusion 



# Multi


**Social Interaction**
- Cooperative Tasks
- Multiplayer Competitions - Social Deduction, Negotiation,  Trading,  Auction/Bidding, Hidden Roles, Hidden Movement - Conceal positions from opponents, tug of war, Card




------------------

## Video Games Genres



**Arcade**
  - Platformer, Idler, Shoot / Beat'em Up, Tower defense, 
  - Roguelike (permadeath, no save of progress) [YT](https://www.youtube.com/channel/UCKv_QzXft4mD6TXmQBZtzIA/videos)
  - Twin Stick
  - Hack'n'slash
**RPG** - Role playing
  - Action
  - Turn-Based
  - Fighting
  - MMORPG
  - Puzzle
  - Idle
  - Survival
**Shooters** strzelaj i nie daj się trafić,
  - Battle Royale
  - FPS/TPS
  - tactical
  - PvP
  - PvE
**Strategies** - Planning
  - 4x
  - Build & Battle
  - MOBA
  - Tactical
**Simulation**
  - Adventure
  - Tycoon/Crafting
  - Sandbox
  - Time management
**Narrative**
- Traversal
- Story driven
  - Horror (easly do away with character and plot. tension, shock, monsters
- Immersive sims  - give story and personal solutions to quests . (deus ex) systemic and rule based. 
**Sport**
- Sport Arcade/ Realistic
- Driving, Flying.
**Gamble**
**More differentiators**
- Location Based 
- Input Based
- AR

---
## Board Games


Mechanics vs theme 
- Euro game
- Ameri trash 
abstract decision trees (chest)




----

[Perspective and its Consequences in Historical Game Design w/ Cole Wehrle](https://youtu.be/wi_MpZxLPFM)
https://youtu.be/5xWNfVhVTJU


Board Games Map - https://youtu.be/fH4MaSJ8gXU