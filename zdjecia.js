// Numer pliku, opis, kategoria. Kategorie są zdefiniowane w kolejności poniżej.
window.gatsAlbums=['Wszystkie','Łazienki','Ściany','Podłogi','Poddasza','Na zewnątrz','Zabudowy GK'];
window.gatsPhotos=[
 [5,'Kominek i cegła dekoracyjna',2],[42,'Fototapeta z leśnym motywem',2],[13,'Wanna wolnostojąca',1],[4,'Lamele w przedpokoju',2],
 [38,'Podłoga w salonie',3],[50,'Zabudowa dwóch okien dachowych',4],[39,'Zadaszenie tarasu',5],[34,'Łazienka z umywalką nablatową',1],
 [56,'Cegła nad blatem kuchennym',2],[67,'Podłoga przy schodach',3],[2,'Taras przy domu',5],[12,'Płytki pod prysznicem',1],
 [31,'Malowanie ścian na błękitno',2],[53,'Zielona ściana w pokoju',2],[15,'Cegła dekoracyjna',2],[51,'Wanna pod oknem',1],
 [1,'Kamień dekoracyjny',2],[3,'Montaż lameli',2],[9,'Ceglana ściana w salonie',2],[14,'Obudowa komina',2],
 [7,'Wykończenie balkonu',5],[21,'Balustrada i elewacja',5],[18,'Posadzka balkonowa',5],[44,'Wykończenie krawędzi balkonu',5],
 [6,'Łazienka na poddaszu',1],[17,'Zabudowa WC',1],[33,'Szare płytki i czarna armatura',1],[27,'Zabudowa stelaża WC',1],
 [8,'Drewniana okładzina elewacji',5],[66,'Elewacja przy przeszkleniu',5],[11,'Elewacja drewniana',5],[19,'Deski przy wejściu',5],
 [16,'Panele i listwy',3],[23,'Montaż paneli',3],[59,'Płytki na schodach',3],[10,'Gładzie i oświetlenie sufitu',2],
 [30,'Poddasze przed ociepleniem',4],[60,'Stelaż przy oknie dachowym',4],[22,'Ocieplenie poddasza',4],[43,'Wełna na skosach',4],
 [62,'Paroizolacja wokół okna',4],[36,'Spoinowanie płyt na poddaszu',4],[41,'Obróbka okna dachowego',4],[46,'Wnęka okienna na skosie',4],
 [57,'Pokój na poddaszu',4],[58,'Ściana pod drewnianym skosem',4],[37,'Paroizolacja sufitu',6],[29,'Zabudowa sufitu w korytarzu',6],
 [45,'Wypełnienie ścianki wełną',6],[48,'Ścianka działowa z płyt GK',6],[64,'Zabudowa przy instalacjach',6],[40,'Zabudowa przy ceglanej ścianie',6],
 [28,'Przygotowanie ściany pod okładzinę',2],[35,'Płytki nad blatem kuchennym',2],[65,'Klej pod płytki ścienne',2],[61,'Przygotowanie ściany w łazience',1],
 [24,'Wnęka z płytek',1],[26,'Układanie płytek z laserem',1],[54,'Okładzina drewnopodobna',1],[63,'Płytki w strefie prysznica',1],
 [49,'Poziomowanie płytek w łazience',1],[55,'Płytki przy instalacji',1],[47,'Jasne płytki podłogowe',3],[20,'Montaż płytek podłogowych',3],
 [32,'Układanie płytek drewnopodobnych',3],[52,'Rozprowadzanie kleju pod płytki',3],[25,'Ściana szczytowa poddasza',4]
];

// Pomocnicze funkcje ścieżek zgodne ze strukturą folderów:
// miniatury/1.webp ... 67.webp oraz zdjecia/1.jpeg ... 67.jpeg
window.gatsThumbPath = id => `miniatury/${id}.webp`;
window.gatsPhotoPath = id => `zdjecia/${id}.jpeg`;
