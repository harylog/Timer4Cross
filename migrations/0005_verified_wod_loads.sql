UPDATE wod_catalog
SET description = description || ' Orientacyjne obciążenia (zaokrąglone do 2,5 kg) dla serii 21/15/9: RX — kobiety 30/42,5/52,5 kg, mężczyźni 42,5/62,5/75 kg. Wersja pośrednia — kobiety 25/35/42,5 kg, mężczyźni 35/52,5/62,5 kg. Początkujący — kobiety 15/20/25 kg, mężczyźni 20/25/35 kg.'
WHERE id = 'hang-clean-pull-261205';

UPDATE wod_catalog
SET description = description || ' Orientacyjne obciążenia hantli (zaokrąglone do 2,5 kg): RX — kobiety 15 kg, mężczyźni 22,5 kg; wersja pośrednia — 10/15 kg; początkująca — 7,5/10 kg.'
WHERE id = 'single-leg-press-wall-261130';

UPDATE wod_catalog
SET description = description || ' Orientacyjne obciążenia hantli do wykroków (zaokrąglone do 2,5 kg): RX — kobiety 15 kg, mężczyźni 22,5 kg; początkujący — 7,5/10 kg.'
WHERE id = 'row-lunge-261128';

UPDATE wod_catalog
SET description = description || ' Orientacyjne obciążenia kettlebell (zaokrąglone do 2,5 kg): RX — kobiety 15 kg, mężczyźni 25 kg; wersja początkująca — 7,5/12,5 kg.'
WHERE id = 'helen-benchmark';

UPDATE wod_catalog
SET description = description || ' Orientacyjne hantle do thrusterów (zaokrąglone do 2,5 kg): 22,5/15 kg na rękę. Typowe wysokości skrzyni: 50, 60 lub 75 cm.'
WHERE id = 'strawberries-wodprep';

UPDATE wod_catalog
SET description = description || ' RX: front squat 70 kg, med ball slam 9 kg. Wersja pośrednia: front squat 50 kg, slam 6 kg. Początkujący: slam 4 kg.'
WHERE id = 'front-squat-medball-wod-generator';
