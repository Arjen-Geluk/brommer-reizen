# Brommer-reizen

Voorbereiding van mijn brommerreizen, onderdeel van de [portfoliosite van Arjen Geluk](https://arjen-geluk.github.io/).

Online: https://arjen-geluk.github.io/brommer-reizen/

## Projecten

- **Paklijst** (`paklijst/`, [openen](https://arjen-geluk.github.io/brommer-reizen/paklijst/)): afvinken wat klaar is en indelen waar het op de brommer gaat.

Tankbeurten, verbruik en onderhoud staan in een eigen repo: [brommer-onderhoud](https://github.com/Arjen-Geluk/brommer-onderhoud).

## Paklijst gebruiken

- **Afvinken:** de lijst is verdeeld in categorieën, zoals slapen, koken, kleding en brommertools. Bovenaan staat hoeveel er klaar is. Items kun je toevoegen en verwijderen.
- **Indelen:** kies per item een plek (zijtassen, topkoffer, stuurtas, enzovoort) en vul eventueel gewicht en volume in. *Per plek* toont wat waar zit, met de totalen.
- **Reis en weer:** geef per item aan of het alleen mee moet op een korte of lange reis, of alleen bij regen, kou of warmte. Met de knoppen bovenaan filter je daarop.
- **Open items kopiëren:** zet alles wat nog niet is afgevinkt als tekst op het klembord.
- **Herstel standaard:** zet de items en vinkjes terug naar de standaardlijst. Eigen items verdwijnen; plek, gewicht, volume, weer en reis blijven bewaard.

*Laatste zaken* en *Kopen/regelen* zijn taken. Die krijgen geen plek of gewicht en tellen niet mee in het totale gewicht en volume.

Na het eerste bezoek werkt de paklijst ook zonder internet. Alles wat je invult blijft in de browser van dat apparaat: het gaat niet mee naar een ander apparaat en verdwijnt als je de browsergegevens wist.

## Aanpassen

Er is geen build-stap: elke pagina is één HTML-bestand met alles erin. De standaardlijst staat in `DEFAULT` en de plekken in `BAGS`, beide in `paklijst/index.html`. Wie de lijst al gebruikt, ziet een nieuwe standaardlijst pas na *Herstel standaard*.

Een nieuw project krijgt een eigen submap met een `index.html` en een kaart op de landingspagina. De afspraken over opbouw en huisstijl staan in [CLAUDE.md](CLAUDE.md).

## Licentie

CC BY-NC-ND 4.0, zie [LICENSE](LICENSE).
