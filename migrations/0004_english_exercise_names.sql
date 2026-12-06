UPDATE wod_catalog SET name = 'Front Squat & Wall Ball EMOM'
WHERE id = 'front-squat-medball-wod-generator';

UPDATE wod_catalog SET description = replace(description, 'podciągnięć do klatki', 'chest-to-bar pull-ups')
WHERE description LIKE '%podciągnięć do klatki%';
UPDATE wod_catalog SET description = replace(description, 'wejść siłowych na drążek', 'muscle-ups')
WHERE description LIKE '%wejść siłowych na drążek%';
UPDATE wod_catalog SET description = replace(description, 'pompek w pozycji pike', 'pike push-ups')
WHERE description LIKE '%pompek w pozycji pike%';
UPDATE wod_catalog SET description = replace(description, 'pompki w pozycji pike', 'pike push-ups')
WHERE description LIKE '%pompki w pozycji pike%';
UPDATE wod_catalog SET description = replace(description, 'przejścia po ścianie', 'wall walks')
WHERE description LIKE '%przejścia po ścianie%';
UPDATE wod_catalog SET description = replace(description, 'przysiadów na jednej nodze', 'single-leg squats')
WHERE description LIKE '%przysiadów na jednej nodze%';
UPDATE wod_catalog SET description = replace(description, 'wyciskań hantli nad głowę', 'dumbbell shoulder presses')
WHERE description LIKE '%wyciskań hantli nad głowę%';
UPDATE wod_catalog SET description = replace(description, 'wycisków hantli nad głowę', 'dumbbell shoulder presses')
WHERE description LIKE '%wycisków hantli nad głowę%';
UPDATE wod_catalog SET description = replace(description, 'przysiadów ze sztangą z przodu', 'front squats')
WHERE description LIKE '%przysiadów ze sztangą z przodu%';
UPDATE wod_catalog SET description = replace(description, 'przysiadów przednich', 'front squats')
WHERE description LIKE '%przysiadów przednich%';
UPDATE wod_catalog SET description = replace(description, 'przysiady przednie', 'front squats')
WHERE description LIKE '%przysiady przednie%';
UPDATE wod_catalog SET description = replace(description, 'przysiadów z masą ciała', 'air squats')
WHERE description LIKE '%przysiadów z masą ciała%';
UPDATE wod_catalog SET description = replace(description, 'wyciśnięć hantli w przysiadzie', 'dumbbell thrusters')
WHERE description LIKE '%wyciśnięć hantli w przysiadzie%';
UPDATE wod_catalog SET description = replace(description, 'wymachów kettlebell', 'kettlebell swings')
WHERE description LIKE '%wymachów kettlebell%';
UPDATE wod_catalog SET description = replace(description, 'zarzutów ze zwisu', 'hang cleans')
WHERE description LIKE '%zarzutów ze zwisu%';
UPDATE wod_catalog SET description = replace(description, 'wykroków bułgarskich', 'Bulgarian split squats')
WHERE description LIKE '%wykroków bułgarskich%';
UPDATE wod_catalog SET description = replace(description, 'wykroków w tył z hantlami', 'dumbbell reverse lunges')
WHERE description LIKE '%wykroków w tył z hantlami%';
UPDATE wod_catalog SET description = replace(description, 'wykroków z hantlami', 'dumbbell lunges')
WHERE description LIKE '%wykroków z hantlami%';
UPDATE wod_catalog SET description = replace(description, 'wykroków', 'lunges')
WHERE description LIKE '%wykroków%';
UPDATE wod_catalog SET description = replace(description, 'wykroki', 'lunges')
WHERE description LIKE '%wykroki%';
UPDATE wod_catalog SET description = replace(description, 'wejść na skrzynię', 'box step-ups')
WHERE description LIKE '%wejść na skrzynię%';
UPDATE wod_catalog SET description = replace(description, 'wskoków na skrzynię', 'box jumps')
WHERE description LIKE '%wskoków na skrzynię%';
UPDATE wod_catalog SET description = replace(description, 'wspinaczek po linie', 'rope climbs')
WHERE description LIKE '%wspinaczek po linie%';
UPDATE wod_catalog SET description = replace(description, 'skakanek podwójnych', 'double-unders')
WHERE description LIKE '%skakanek podwójnych%';
UPDATE wod_catalog SET description = replace(description, 'marszu farmera', 'farmer carries')
WHERE description LIKE '%marszu farmera%';
UPDATE wod_catalog SET description = replace(description, 'marsz farmera', 'farmer carry')
WHERE description LIKE '%marsz farmera%';
UPDATE wod_catalog SET description = replace(description, 'unoszeń hantli bokiem', 'dumbbell lateral raises')
WHERE description LIKE '%unoszeń hantli bokiem%';
UPDATE wod_catalog SET description = replace(description, 'martwych ciągów z kettlebell', 'kettlebell deadlifts')
WHERE description LIKE '%martwych ciągów z kettlebell%';
UPDATE wod_catalog SET description = replace(description, 'martwych ciągów', 'deadlifts')
WHERE description LIKE '%martwych ciągów%';
UPDATE wod_catalog SET description = replace(description, 'wyciskań nad głowę', 'overhead presses')
WHERE description LIKE '%wyciskań nad głowę%';
UPDATE wod_catalog SET description = replace(description, 'rzutów piłką lekarską', 'medicine ball throws')
WHERE description LIKE '%rzutów piłką lekarską%';
UPDATE wod_catalog SET description = replace(description, 'podciągnięć', 'pull-ups')
WHERE description LIKE '%podciągnięć%';
UPDATE wod_catalog SET description = replace(description, 'podciągnięcia', 'pull-ups')
WHERE description LIKE '%podciągnięcia%';
UPDATE wod_catalog SET description = replace(description, 'pompek', 'push-ups')
WHERE description LIKE '%pompek%';
UPDATE wod_catalog SET description = replace(description, 'pompki', 'push-ups')
WHERE description LIKE '%pompki%';
UPDATE wod_catalog SET description = replace(description, 'przysiadów', 'squats')
WHERE description LIKE '%przysiadów%';
UPDATE wod_catalog SET description = replace(description, 'przysiady', 'squats')
WHERE description LIKE '%przysiady%';
UPDATE wod_catalog SET description = replace(description, 'brzuszków', 'sit-ups')
WHERE description LIKE '%brzuszków%';
UPDATE wod_catalog SET description = replace(description, 'rwania hantlem', 'dumbbell snatches')
WHERE description LIKE '%rwania hantlem%';
UPDATE wod_catalog SET description = replace(description, 'wiosłowania', 'rowing')
WHERE description LIKE '%wiosłowania%';
UPDATE wod_catalog SET description = replace(description, 'wiosłowanie', 'rowing')
WHERE description LIKE '%wiosłowanie%';
UPDATE wod_catalog SET description = replace(description, 'bieg wahadłowy na 10 m', '10 m shuttle run')
WHERE description LIKE '%bieg wahadłowy na 10 m%';
UPDATE wod_catalog SET description = replace(description, 'bieg na 1600 m', '1600 m run')
WHERE description LIKE '%bieg na 1600 m%';
UPDATE wod_catalog SET description = replace(description, 'bieg na 200 m', '200 m run')
WHERE description LIKE '%bieg na 200 m%';
UPDATE wod_catalog SET description = replace(description, 'bieg 400 m', '400 m run')
WHERE description LIKE '%bieg 400 m%';
UPDATE wod_catalog SET description = replace(description, 'bieg 800 m', '800 m run')
WHERE description LIKE '%bieg 800 m%';
UPDATE wod_catalog SET description = replace(description, 'na rowerze powietrznym', 'on the air bike')
WHERE description LIKE '%na rowerze powietrznym%';
UPDATE wod_catalog SET description = replace(description, 'na rowerze stacjonarnym', 'on the stationary bike')
WHERE description LIKE '%na rowerze stacjonarnym%';
UPDATE wod_catalog SET description = replace(description, 'kalorii na rowerze', 'bike calories')
WHERE description LIKE '%kalorii na rowerze%';
UPDATE wod_catalog SET description = replace(description, 'rowerze stacjonarnym', 'stationary bike')
WHERE description LIKE '%rowerze stacjonarnym%';
UPDATE wod_catalog SET description = replace(description, 'na rowerze', 'on the bike')
WHERE description LIKE '%na rowerze%';
