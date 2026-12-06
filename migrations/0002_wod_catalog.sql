CREATE TABLE wod_catalog (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  format TEXT NOT NULL,
  body_parts_json TEXT NOT NULL,
  equipment_json TEXT NOT NULL,
  source_url TEXT NOT NULL,
  timer_json TEXT
);

INSERT INTO wod_catalog
  (id, name, description, format, body_parts_json, equipment_json, source_url, timer_json)
VALUES
  (
    'air-bike-261204',
    'Rower powietrzny — interwały 5 × 2 min',
    'Pięć odcinków na rowerze powietrznym: 2 min pracy i 2 min odpoczynku. Wynik: suma kalorii.',
    'Interwały',
    '["general","full_body","legs","cardio"]',
    '["air_bike"]',
    'https://www.crossfit.com/261204',
    '{"type":"intervals","rounds":5,"workSeconds":120,"restSeconds":120}'
  ),
  (
    'run-rope-261201',
    'Bieg i wspinaczka po linie',
    'Na czas: bieg na 1600 m i 10 wspinaczek po linie. Zapisz osobno czasy odcinków i łączny wynik.',
    'Na czas',
    '["general","full_body","legs","upper_body","cardio"]',
    '["rope","running"]',
    'https://www.crossfit.com/261201',
    '{"type":"stopwatch"}'
  ),
  (
    'hang-clean-pull-261205',
    'Zarzuty i podciąganie — malejące serie',
    'Na czas: 21, 15 i 9 zarzutów ze zwisu; kolejno 21 podciągnięć, 15 podciągnięć do klatki i 9 wejść siłowych na drążek.',
    'Na czas',
    '["general","full_body","legs","upper_body"]',
    '["barbell","pullup_bar"]',
    'https://www.crossfit.com/261205',
    '{"type":"stopwatch"}'
  ),
  (
    'single-leg-press-wall-261130',
    'Przysiad na jednej nodze i wyciskanie',
    'Na czas: serie 18–14–10–6 przysiadów na jednej nodze i wyciskań hantli nad głowę; po każdej serii 4 przejścia po ścianie.',
    'Na czas',
    '["general","full_body","legs","upper_body","core"]',
    '["dumbbells","wall"]',
    'https://www.crossfit.com/261130',
    '{"type":"stopwatch"}'
  ),
  (
    'row-lunge-261128',
    'Wiosłowanie i wykroki — zegar 12 min',
    'Na zegarze 12 min: 4 rundy wiosłowania i wykroków z hantlami, a pozostały czas przeznacz na maksymalną liczbę kalorii.',
    'Zegar 12 min',
    '["general","full_body","legs","cardio"]',
    '["rower","dumbbells"]',
    'https://www.crossfit.com/261128',
    '{"type":"countdown","durationSeconds":720}'
  ),
  (
    'chelsea-emom',
    'Chelsea — EMOM 30 min',
    'Co minutę przez 30 min: 5 podciągnięć, 10 pompek i 15 przysiadów. Jeśli nie ukończysz serii w minucie, kontynuuj pracę przez pełny czas.',
    'EMOM 30',
    '["general","full_body","upper_body","legs"]',
    '["pullup_bar"]',
    'https://www.crossfit.com/benchmark/chelsea',
    '{"type":"emom","minutes":30}'
  ),
  (
    'helen-benchmark',
    'Helen',
    '3 rundy na czas: bieg 400 m, 21 wymachów kettlebell i 12 podciągnięć.',
    'Na czas · 3 rundy',
    '["general","full_body","legs","upper_body","cardio"]',
    '["running","kettlebell","pullup_bar"]',
    'https://www.crossfit.com/benchmark/helen',
    '{"type":"stopwatch"}'
  ),
  (
    'annie-wodconnect',
    'Annie',
    'Na czas: serie 50–40–30–20–10 powtórzeń skakanek podwójnych i brzuszków. Limit: 12 minut.',
    'Na czas · limit 12 min',
    '["general","full_body","core","cardio"]',
    '["jump_rope"]',
    'https://www.wodconnect.com/workouts/annie',
    '{"type":"stopwatch","timeCapSeconds":720}'
  ),
  (
    'strawberries-wodprep',
    'Strawberries',
    '4 rundy na czas: 12 wejść na skrzynię bez obciążenia, 10 wyciśnięć hantli w przysiadzie i 8 burpees.',
    'Na czas · 4 rundy',
    '["general","full_body","legs","upper_body","cardio"]',
    '["dumbbells","box"]',
    'https://wodprep.com/wod/strawberries/',
    '{"type":"stopwatch"}'
  ),
  (
    'dicaprio-wodprep',
    'DiCaprio',
    'Co 3 minuty przez 4 rundy: 15/12 kalorii na rowerze, 12 V-ups i 9 burpees. Limit pracy w rundzie: 2:30.',
    'Interwały · 4 × 3 min',
    '["general","full_body","core","cardio"]',
    '["bike"]',
    'https://wodprep.com/wod/dicaprio/',
    '{"type":"intervals","rounds":4,"workSeconds":150,"restSeconds":30}'
  ),
  (
    'front-squat-medball-wod-generator',
    'EMOM 14 — przysiad i rzuty piłką',
    'Przez 14 minut naprzemiennie: w nieparzystych minutach 7 przysiadów ze sztangą z przodu, w parzystych 12 rzutów piłką lekarską.',
    'EMOM 14',
    '["general","full_body","legs"]',
    '["barbell","medicine_ball"]',
    'https://wod-generator.com/posts/2026-11-27/',
    '{"type":"emom","minutes":14}'
  );
