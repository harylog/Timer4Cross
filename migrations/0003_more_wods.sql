UPDATE wod_catalog SET name = 'Air Bike Intervals' WHERE id = 'air-bike-261204';
UPDATE wod_catalog SET name = 'Run & Rope Climb' WHERE id = 'run-rope-261201';
UPDATE wod_catalog SET name = 'Hang Clean & Pull-Up Ladder' WHERE id = 'hang-clean-pull-261205';
UPDATE wod_catalog SET name = 'Single-Leg Squat & Dumbbell Press' WHERE id = 'single-leg-press-wall-261130';
UPDATE wod_catalog SET name = 'Row & Lunge Sprint' WHERE id = 'row-lunge-261128';
UPDATE wod_catalog SET name = 'Front Squat & Wall Ball EMOM' WHERE id = 'front-squat-medball-wod-generator';

INSERT INTO wod_catalog
  (id, name, description, format, body_parts_json, equipment_json, source_url, timer_json)
VALUES
  (
    'engine-builder',
    'Engine Builder',
    '8 rund: 60 sekund mocnej pracy na rowerze stacjonarnym i 60 sekund spokojnego tempa.',
    'Interwały · 8 × 1 min',
    '["general","legs","cardio"]',
    '["bike"]',
    'https://timer4cross.pages.dev/',
    '{"type":"intervals","rounds":8,"workSeconds":60,"restSeconds":60}'
  ),
  (
    'row-sprint-sets',
    'Row Sprint Sets',
    '10 rund: 30 sekund mocnego wiosłowania i 30 sekund odpoczynku.',
    'Interwały · 10 × 30 s',
    '["general","legs","cardio"]',
    '["rower"]',
    'https://timer4cross.pages.dev/',
    '{"type":"intervals","rounds":10,"workSeconds":30,"restSeconds":30}'
  ),
  (
    'track-repeat',
    'Track Repeat',
    '6 rund na czas: bieg na 200 m. Zapisz łączny czas i staraj się utrzymać równe tempo.',
    'Na czas · 6 rund',
    '["general","legs","cardio"]',
    '["running"]',
    'https://timer4cross.pages.dev/',
    '{"type":"stopwatch"}'
  ),
  (
    'jump-rope-burst',
    'Jump Rope Burst',
    '10 rund: 40 sekund skakania na skakance i 20 sekund odpoczynku.',
    'Interwały · 10 × 40 s',
    '["general","legs","cardio"]',
    '["jump_rope"]',
    'https://timer4cross.pages.dev/',
    '{"type":"intervals","rounds":10,"workSeconds":40,"restSeconds":20}'
  ),
  (
    'shuttle-ladder',
    'Shuttle Ladder',
    'AMRAP 12 min: bieg wahadłowy na 10 m, 12 przysiadów i 8 pompek. Licz pełne rundy.',
    'AMRAP 12 min',
    '["general","full_body","legs","upper_body","cardio"]',
    '[]',
    'https://timer4cross.pages.dev/',
    '{"type":"countdown","durationSeconds":720}'
  ),
  (
    'kettlebell-flow',
    'Kettlebell Flow',
    '4 rundy na czas: 15 wymachów kettlebell, 12 goblet squats i 9 pompek.',
    'Na czas · 4 rundy',
    '["general","full_body","legs","upper_body","core"]',
    '["kettlebell"]',
    'https://timer4cross.pages.dev/',
    '{"type":"stopwatch"}'
  ),
  (
    'double-bell-drive',
    'Double Bell Drive',
    '4 rundy na czas: 10 rwania hantlem na każdą rękę i 12 wykroków w tył z hantlami.',
    'Na czas · 4 rundy',
    '["general","full_body","legs","upper_body"]',
    '["dumbbells"]',
    'https://timer4cross.pages.dev/',
    '{"type":"stopwatch"}'
  ),
  (
    'barbell-basics',
    'Barbell Basics',
    '5 rund na czas: 5 martwych ciągów, 5 przysiadów przednich i 5 wyciskań nad głowę. Dobierz lekkie obciążenie.',
    'Na czas · 5 rund',
    '["general","full_body","legs","upper_body"]',
    '["barbell"]',
    'https://timer4cross.pages.dev/',
    '{"type":"stopwatch"}'
  ),
  (
    'front-rack-intervals',
    'Front Rack Intervals',
    '6 rund: 90 sekund pracy na 8 przysiadów przednich i 6 push press, następnie 30 sekund odpoczynku.',
    'Interwały · 6 × 2 min',
    '["general","full_body","legs","upper_body"]',
    '["barbell"]',
    'https://timer4cross.pages.dev/',
    '{"type":"intervals","rounds":6,"workSeconds":90,"restSeconds":30}'
  ),
  (
    'pull-push-emom',
    'Pull & Push EMOM',
    'EMOM 12 min: na początku każdej minuty wykonaj 5 podciągnięć i 10 pompek, odpocznij do kolejnej minuty.',
    'EMOM 12',
    '["general","upper_body","core"]',
    '["pullup_bar"]',
    'https://timer4cross.pages.dev/',
    '{"type":"emom","minutes":12}'
  ),
  (
    'core-clock',
    'Core Clock',
    'EMOM 10 min: 30 sekund hollow hold, a pozostały czas minuty przeznacz na odpoczynek.',
    'EMOM 10',
    '["core"]',
    '[]',
    'https://timer4cross.pages.dev/',
    '{"type":"emom","minutes":10}'
  ),
  (
    'hollow-rock-intervals',
    'Hollow Rock Intervals',
    '6 rund: 30 sekund hollow rocks i 30 sekund odpoczynku.',
    'Interwały · 6 × 30 s',
    '["core"]',
    '[]',
    'https://timer4cross.pages.dev/',
    '{"type":"intervals","rounds":6,"workSeconds":30,"restSeconds":30}'
  ),
  (
    'unilateral-engine',
    'Unilateral Engine',
    '4 rundy na czas: 12 wejść na skrzynię na każdą nogę i 10 burpees. Limit: 12 minut.',
    'Na czas · 4 rundy · limit 12 min',
    '["general","full_body","legs","cardio"]',
    '["box"]',
    'https://timer4cross.pages.dev/',
    '{"type":"stopwatch","timeCapSeconds":720}'
  ),
  (
    'loaded-carry-lap',
    'Loaded Carry Lap',
    '5 rund na czas: marsz farmera na 40 m i 20 przysiadów z masą ciała.',
    'Na czas · 5 rund',
    '["general","full_body","legs","upper_body","core"]',
    '["dumbbells"]',
    'https://timer4cross.pages.dev/',
    '{"type":"stopwatch"}'
  ),
  (
    'bodyweight-baseline',
    'Bodyweight Baseline',
    'AMRAP 15 min: 10 pompek, 15 przysiadów i 20 brzuszków. Licz pełne rundy.',
    'AMRAP 15 min',
    '["general","full_body","legs","upper_body","core"]',
    '[]',
    'https://timer4cross.pages.dev/',
    '{"type":"countdown","durationSeconds":900}'
  ),
  (
    'kettlebell-altitude',
    'Kettlebell Altitude',
    'EMOM 10 min: na początku każdej minuty wykonaj 12 wymachów kettlebell.',
    'EMOM 10',
    '["general","full_body","legs","core"]',
    '["kettlebell"]',
    'https://timer4cross.pages.dev/',
    '{"type":"emom","minutes":10}'
  ),
  (
    'push-up-progression',
    'Push-Up Progression',
    '5 rund na czas: 15 pompek i 10 pompek w pozycji pike. Skaluj wariant do swoich możliwości.',
    'Na czas · 5 rund',
    '["upper_body","core"]',
    '[]',
    'https://timer4cross.pages.dev/',
    '{"type":"stopwatch"}'
  ),
  (
    'lower-body-tempo',
    'Lower Body Tempo',
    '4 rundy na czas: 12 wykroków bułgarskich na każdą nogę i 15 glute bridges.',
    'Na czas · 4 rundy',
    '["legs","core"]',
    '["box"]',
    'https://timer4cross.pages.dev/',
    '{"type":"stopwatch"}'
  ),
  (
    'glute-hamstring-drive',
    'Glute & Hamstring Drive',
    '3 rundy na czas: 15 martwych ciągów z kettlebell i 12 mostów biodrowych.',
    'Na czas · 3 rundy',
    '["legs","core"]',
    '["kettlebell"]',
    'https://timer4cross.pages.dev/',
    '{"type":"stopwatch"}'
  ),
  (
    'shoulder-press-circuit',
    'Shoulder Press Circuit',
    '5 rund na czas: 10 wyciskań hantli nad głowę i 12 unoszeń hantli bokiem.',
    'Na czas · 5 rund',
    '["upper_body"]',
    '["dumbbells"]',
    'https://timer4cross.pages.dev/',
    '{"type":"stopwatch"}'
  ),
  (
    'upper-body-ladder',
    'Upper Body Ladder',
    'Na czas: 10-8-6-4 podciągnięcia, pompki i wiosłowanie hantlami na każdą stronę.',
    'Na czas · drabina',
    '["upper_body","core"]',
    '["pullup_bar","dumbbells"]',
    'https://timer4cross.pages.dev/',
    '{"type":"stopwatch"}'
  ),
  (
    'wall-sit-burner',
    'Wall Sit Burner',
    '10 rund: 30 sekund wall sit i 30 sekund odpoczynku.',
    'Interwały · 10 × 30 s',
    '["legs"]',
    '["wall"]',
    'https://timer4cross.pages.dev/',
    '{"type":"intervals","rounds":10,"workSeconds":30,"restSeconds":30}'
  ),
  (
    'box-step-up-amrap',
    'Box Step-Up AMRAP',
    'AMRAP 12 min: 10 wejść na skrzynię i 8 burpees. Licz pełne rundy.',
    'AMRAP 12 min',
    '["general","full_body","legs","cardio"]',
    '["box"]',
    'https://timer4cross.pages.dev/',
    '{"type":"countdown","durationSeconds":720}'
  ),
  (
    'row-core-combination',
    'Row & Core Combination',
    '3 rundy na czas: 500 m wiosłowania i 30 brzuszków.',
    'Na czas · 3 rundy',
    '["general","legs","core","cardio"]',
    '["rower"]',
    'https://timer4cross.pages.dev/',
    '{"type":"stopwatch"}'
  ),
  (
    'bike-burpee-intervals',
    'Bike & Burpee Intervals',
    '8 rund: 40 sekund na rowerze stacjonarnym i burpees, 20 sekund odpoczynku.',
    'Interwały · 8 × 40 s',
    '["general","full_body","legs","cardio"]',
    '["bike"]',
    'https://timer4cross.pages.dev/',
    '{"type":"intervals","rounds":8,"workSeconds":40,"restSeconds":20}'
  ),
  (
    'descending-triplet',
    'Descending Triplet',
    'Na czas: 21-15-9 wymachów kettlebell, wskoków na skrzynię i pompek.',
    'Na czas · 21-15-9',
    '["general","full_body","legs","upper_body","cardio"]',
    '["kettlebell","box"]',
    'https://timer4cross.pages.dev/',
    '{"type":"stopwatch"}'
  ),
  (
    'dumbbell-couplet',
    'Dumbbell Couplet',
    '4 rundy na czas: 12 thrusters z hantlami i 12/10 kalorii na rowerze stacjonarnym.',
    'Na czas · 4 rundy',
    '["general","full_body","legs","upper_body","cardio"]',
    '["dumbbells","bike"]',
    'https://timer4cross.pages.dev/',
    '{"type":"stopwatch"}'
  ),
  (
    'no-equipment-emom',
    'No-Equipment EMOM',
    'EMOM 20 min: naprzemiennie 12 pompek w minuty nieparzyste i 15 przysiadów w minuty parzyste.',
    'EMOM 20',
    '["general","full_body","legs","upper_body"]',
    '[]',
    'https://timer4cross.pages.dev/',
    '{"type":"emom","minutes":20}'
  ),
  (
    'midline-amrap',
    'Midline AMRAP',
    'AMRAP 10 min: 12 sit-ups, 10 unoszeń nóg w zwisie lub leżeniu i 20 sekund plank.',
    'AMRAP 10 min',
    '["core"]',
    '[]',
    'https://timer4cross.pages.dev/',
    '{"type":"countdown","durationSeconds":600}'
  ),
  (
    'plank-ladder',
    'Plank Ladder',
    '5 rund: 45 sekund plank i 15 sekund odpoczynku.',
    'Interwały · 5 × 45 s',
    '["core"]',
    '[]',
    'https://timer4cross.pages.dev/',
    '{"type":"intervals","rounds":5,"workSeconds":45,"restSeconds":15}'
  ),
  (
    'farmer-carry-intervals',
    'Farmer Carry Intervals',
    '8 rund: 40 sekund marszu farmera z hantlami i 20 sekund odpoczynku.',
    'Interwały · 8 × 40 s',
    '["general","full_body","legs","upper_body","core"]',
    '["dumbbells"]',
    'https://timer4cross.pages.dev/',
    '{"type":"intervals","rounds":8,"workSeconds":40,"restSeconds":20}'
  ),
  (
    'running-tempo-intervals',
    'Running Tempo Intervals',
    '5 rund: 2 minuty biegu w równym tempie i 1 minuta marszu lub odpoczynku.',
    'Interwały · 5 × 2 min',
    '["general","legs","cardio"]',
    '["running"]',
    'https://timer4cross.pages.dev/',
    '{"type":"intervals","rounds":5,"workSeconds":120,"restSeconds":60}'
  ),
  (
    'steady-state-ride',
    'Steady-State Ride',
    '20 minut ciągłej jazdy na rowerze stacjonarnym w umiarkowanym tempie.',
    'Zegar 20 min',
    '["general","legs","cardio"]',
    '["bike"]',
    'https://timer4cross.pages.dev/',
    '{"type":"countdown","durationSeconds":1200}'
  ),
  (
    'power-clean-triplet',
    'Power Clean Triplet',
    '5 rund na czas: 5 power cleans, 10 rzutów piłką lekarską i 10 wskoków na skrzynię.',
    'Na czas · 5 rund',
    '["general","full_body","legs","upper_body","cardio"]',
    '["barbell","medicine_ball","box"]',
    'https://timer4cross.pages.dev/',
    '{"type":"stopwatch"}'
  ),
  (
    'barbell-complex',
    'Barbell Complex',
    '6 rund na czas: 6 martwych ciągów, 6 zarzutów ze zwisu, 6 przysiadów przednich i 6 push press. Bez odkładania sztangi w serii.',
    'Na czas · 6 rund',
    '["general","full_body","legs","upper_body"]',
    '["barbell"]',
    'https://timer4cross.pages.dev/',
    '{"type":"stopwatch"}'
  ),
  (
    'pull-up-stamina',
    'Pull-Up Stamina',
    'EMOM 10 min: na początku każdej minuty wykonaj 5 podciągnięć. Skaluj liczbę powtórzeń.',
    'EMOM 10',
    '["upper_body"]',
    '["pullup_bar"]',
    'https://timer4cross.pages.dev/',
    '{"type":"emom","minutes":10}'
  ),
  (
    'burpee-engine',
    'Burpee Engine',
    '6 rund: 45 sekund burpees i 15 sekund odpoczynku.',
    'Interwały · 6 × 45 s',
    '["general","full_body","legs","upper_body","cardio"]',
    '[]',
    'https://timer4cross.pages.dev/',
    '{"type":"intervals","rounds":6,"workSeconds":45,"restSeconds":15}'
  ),
  (
    'squat-push-emom',
    'Squat & Push EMOM',
    'EMOM 14 min: w minutach nieparzystych 12 goblet squats, w parzystych 10 push press z hantlami.',
    'EMOM 14',
    '["general","full_body","legs","upper_body"]',
    '["dumbbells"]',
    'https://timer4cross.pages.dev/',
    '{"type":"emom","minutes":14}'
  ),
  (
    'run-row-chipper',
    'Run & Row Chipper',
    'Na czas: bieg 800 m, wiosłowanie 1000 m i bieg 400 m. Zapisz wynik.',
    'Na czas',
    '["general","legs","cardio"]',
    '["running","rower"]',
    'https://timer4cross.pages.dev/',
    '{"type":"stopwatch"}'
  ),
  (
    'full-spectrum-chipper',
    'Full-Spectrum Chipper',
    'Na czas: 50 brzuszków, 40 wykroków, 30 pompek, 20 burpees i 10 podciągnięć.',
    'Na czas · chipper',
    '["general","full_body","legs","upper_body","core","cardio"]',
    '["pullup_bar"]',
    'https://timer4cross.pages.dev/',
    '{"type":"stopwatch"}'
  );
