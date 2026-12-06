import type { Locale } from "@/lib/locales";
import type { PropertySlug } from "./property-slugs";

type PropertyImage = { src: string; alt: string };

export interface PropertyPageContent {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: string;
    lede: string;
    facts: { label: string; value: string }[];
    image: PropertyImage;
  };
  checks: {
    eyebrow: string;
    title: string;
    items: { title: string; text: string }[];
  };
  story: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    image: PropertyImage;
  };
  cta: { title: string; button: string };
}

export const propertyPages: Record<Locale, Record<PropertySlug, PropertyPageContent>> = {
  en: {
    "single-houses": {
      meta: {
        title: "Single houses | Huurbaken",
        description:
          "We buy single houses with tenants in place, directly from their owners.",
      },
      hero: {
        eyebrow: "What we buy · Single houses",
        title: "Single houses, sold with the tenant still in place.",
        lede: "Most houses we buy are let to one household, on a lease that carries over unchanged. This is what we look at, and what happens on the day of the visit.",
        facts: [
          { label: "Typical case", value: "One household, on an existing lease" },
          {
            label: "The visit",
            value: "One visit, arranged with the tenant in advance",
          },
          {
            label: "The offer",
            value: "Written, with every figure and an expiry date",
          },
          {
            label: "Transfer",
            value: "Handled by a notary, with the costs shown as a line",
          },
        ],
        image: { src: "/images/buy-single.jpg", alt: "A brick townhouse with a stepped gable" },
      },
      checks: {
        eyebrow: "What we check",
        title: "Four things decide the offer.",
        items: [
          {
            title: "Rent and the lease",
            text: "We compare the current rent with the regulated maximum for the property, and read the lease for its term, its rent review and any special clauses. A rent above the limit appears as a line in the offer, not hidden in the total.",
          },
          {
            title: "Structure and roof",
            text: "The roof, the frame and the foundations decide most of the repair cost. We look at them from inside and outside, and note the age of the roof covering and any movement in the brickwork.",
          },
          {
            title: "Damp and ventilation",
            text: "Damp is the most common reason a repair estimate changes after a sale is agreed. We check the walls, windows, ventilation grilles and the bathroom, and we price what we see rather than guessing.",
          },
          {
            title: "Heating and energy label",
            text: "We record the heating system, its age and the energy label. We include the cost of any upgrade the building needs to stay lettable, shown as its own line.",
          },
        ],
      },
      story: {
        eyebrow: "The visit and the offer",
        title: "What happens on the day.",
        paragraphs: [
          "On the visit we arrange a time that suits the tenant. We do not enter the home without their agreement, and we explain what we will look at before we start.",
          "The written offer lists the rent, the repairs we found, and the costs of the transfer, each on its own line. It states when the offer expires. If something from the visit surprises you, ask us to explain it before you decide.",
          "The tenant keeps the lease. Repairs continue to go to the same contact, and we agree with you how the tenant is told about the sale.",
        ],
        image: {
          src: "/images/step-2-inspection.jpg",
          alt: "A person seen from behind looking at a brick facade",
        },
      },
      cta: {
        title: "Send the address. We reply within two working days.",
        button: "Tell us about your property",
      },
    },
    "apartment-buildings": {
      meta: {
        title: "Apartment buildings | Huurbaken",
        description:
          "We buy apartment buildings and individual rented flats directly from their owners, with the tenancies in place.",
      },
      hero: {
        eyebrow: "What we buy · Apartment buildings",
        title: "Whole buildings, or one flat, with the leases in place.",
        lede: "We buy apartment buildings and individual rented flats from their owners. Before we make an offer, we read the owners’ association papers and look at the shared maintenance.",
        facts: [
          {
            label: "Typical case",
            value: "A whole building, or one flat in a shared building",
          },
          {
            label: "The visit",
            value: "One visit, including the shared parts where they apply",
          },
          {
            label: "The offer",
            value: "Itemised per unit, with the VvE position stated",
          },
          {
            label: "Transfer",
            value: "Handled by a notary, with the association handover",
          },
        ],
        image: {
          src: "/images/buy-apartments.jpg",
          alt: "A mid-century brick apartment block with balconies",
        },
      },
      checks: {
        eyebrow: "What we check",
        title: "Four things decide the offer.",
        items: [
          {
            title: "The owners’ association",
            text: "We read the minutes and the budget of the owners’ association (VvE). Planned maintenance, reserves and open decisions are shown as their own lines in the offer.",
          },
          {
            title: "Shared maintenance",
            text: "The roof, the facade, the lifts and the communal areas are costed separately from the flats. We state which costs fall to the association and which fall to the owner.",
          },
          {
            title: "Rent roll and service charges",
            text: "We compare each rent with its lease and the regulated maximum, and separate the service charges from the rent. Every unit is listed on its own line.",
          },
          {
            title: "Structure, lifts and fire safety",
            text: "We record the age of the installation and the fire-safety measures. Anything the building needs to stay lettable is priced, not left as an estimate.",
          },
        ],
      },
      story: {
        eyebrow: "The visit and the offer",
        title: "The building, read as a whole.",
        paragraphs: [
          "We visit once. We look at the shared parts with the association’s papers in hand, and at each flat with the tenant’s agreement. We do not enter a home without their consent.",
          "The offer lists every unit, its rent, its lease terms and the repairs we found. Association costs and transfer costs are separate lines, so you can see which part of the total belongs to which decision.",
          "The tenants keep their leases. We agree with you how and when they hear about the sale, and which contact they receive for repairs.",
        ],
        image: {
          src: "/images/step-2-inspection.jpg",
          alt: "A person seen from behind looking at a brick facade",
        },
      },
      cta: {
        title: "Send the address. We reply within two working days.",
        button: "Tell us about your property",
      },
    },
    "mixed-use": {
      meta: {
        title: "Mixed-use | Huurbaken",
        description:
          "We buy mixed-use buildings with shops or offices below and rented flats above, directly from their owners.",
      },
      hero: {
        eyebrow: "What we buy · Mixed-use",
        title: "A shop below, flats above, bought as one building.",
        lede: "Mixed-use property carries more than one kind of lease and more than one set of rules. We buy the building as a whole and set out the position of each part in the offer.",
        facts: [
          {
            label: "Typical case",
            value: "A commercial ground floor with rented flats above",
          },
          {
            label: "The visit",
            value: "One visit, arranged with each tenant separately",
          },
          {
            label: "The offer",
            value: "Itemised by unit, with the permitted use stated",
          },
          {
            label: "Transfer",
            value: "Handled by a notary, with each lease checked",
          },
        ],
        image: {
          src: "/images/buy-mixed.jpg",
          alt: "A brick building with a shopfront below and flats above",
        },
      },
      checks: {
        eyebrow: "What we check",
        title: "Four things decide the offer.",
        items: [
          {
            title: "Zoning and permitted use",
            text: "We check what the building is allowed to be used for. A commercial unit that cannot continue its current use is a different proposition, and the offer says so.",
          },
          {
            title: "Separate leases",
            text: "Each lease is read on its own terms: its rent, its review date, its notice period and the rights attached to it. Nothing is averaged across the building.",
          },
          {
            title: "Fire safety and access",
            text: "A shared entrance and a commercial kitchen change what the building needs. We record the fire-safety measures and price any upgrade as a line of its own.",
          },
          {
            title: "Valuation by part",
            text: "The commercial space and the flats are valued separately. The offer shows both, so you can see how the total is built rather than accepting a single figure.",
          },
        ],
      },
      story: {
        eyebrow: "The visit and the offer",
        title: "One address, several conversations.",
        paragraphs: [
          "We arrange the visit separately with each tenant. We do not enter a commercial unit or a home without the tenant’s agreement, and we explain what we will look at before we start.",
          "The offer separates the commercial space from the flats, and separates each lease from the structure of the building. Repairs, transfer costs and any change of use are listed as their own lines.",
          "The existing leases continue. We agree with you how each tenant hears about the sale, and which contact takes over repairs after the signing.",
        ],
        image: {
          src: "/images/step-2-inspection.jpg",
          alt: "A person seen from behind looking at a brick facade",
        },
      },
      cta: {
        title: "Send the address. We reply within two working days.",
        button: "Tell us about your property",
      },
    },
    "portfolios": {
      meta: {
        title: "Portfolios | Huurbaken",
        description:
          "We buy portfolios of rented property, with one offer and every address itemised.",
      },
      hero: {
        eyebrow: "What we buy · Portfolios",
        title: "Several addresses, one sale, every figure itemised.",
        lede: "If you own more than one rented property, we can buy them together. Each address keeps its own valuation, its own repairs and its own lease position inside the offer.",
        facts: [
          {
            label: "Typical case",
            value: "Two to twenty rented properties, in one or more towns",
          },
          {
            label: "The visit",
            value: "One visit per address, arranged with each tenant",
          },
          {
            label: "The offer",
            value: "One document, itemised per address",
          },
          {
            label: "Transfer",
            value: "Handled by a notary, and it can be phased",
          },
        ],
        image: {
          src: "/images/buy-portfolio.jpg",
          alt: "A row of brick houses along a street",
        },
      },
      checks: {
        eyebrow: "What we check",
        title: "Four things decide the offer.",
        items: [
          {
            title: "One offer per address",
            text: "Each property has its own valuation, repairs and lease position. You can accept the portfolio as a whole or discuss it address by address without guessing which line belongs where.",
          },
          {
            title: "Condition across the portfolio",
            text: "We visit every address and cost the repairs for each one. A well-kept house does not carry the repair bill of a neglected one in the same offer.",
          },
          {
            title: "Lease consistency",
            text: "We compare the leases with each other and with the regulated rules. Differences in rent, term and review dates are shown, not smoothed into an average.",
          },
          {
            title: "Timing and phasing",
            text: "Not every portfolio transfers on one day. If a phased handover suits you better, the offer states the order and the date for each address.",
          },
        ],
      },
      story: {
        eyebrow: "The visit and the offer",
        title: "The portfolio, read address by address.",
        paragraphs: [
          "We visit every property once, at a time agreed with its tenant. We do not enter a home without their agreement, and we explain what we will look at before we start.",
          "The offer arrives as one document with a section for each address. Rent, repairs, lease terms and transfer costs stay with their property, so the total is the sum of parts you can check.",
          "Every tenant keeps their lease. We agree with you the order in which addresses are handled and how each tenant hears about the sale.",
        ],
        image: {
          src: "/images/step-2-inspection.jpg",
          alt: "A person seen from behind looking at a brick facade",
        },
      },
      cta: {
        title: "Send the first address. We reply within two working days.",
        button: "Tell us about your property",
      },
    },
  },
  nl: {
    "single-houses": {
      meta: {
        title: "Eengezinswoningen | Huurbaken",
        description:
          "Wij kopen eengezinswoningen met huurders erin, rechtstreeks van eigenaren.",
      },
      hero: {
        eyebrow: "Wat wij kopen · Eengezinswoningen",
        title: "Eengezinswoningen, verkocht met de huurder erbij.",
        lede: "De meeste woningen die we kopen zijn verhuurd aan één huishouden, op een huurovereenkomst die ongewijzigd overgaat. Dit is waar we naar kijken en wat er gebeurt op de dag van het bezoek.",
        facts: [
          { label: "Typisch geval", value: "Eén huishouden, op een bestaande huurovereenkomst" },
          {
            label: "Het bezoek",
            value: "Eén bezoek, vooraf afgestemd met de huurder",
          },
          {
            label: "Het bod",
            value: "Schriftelijk, met elk bedrag en een geldigheidsdatum",
          },
          {
            label: "Overdracht",
            value: "Verzorgd door een notaris, met de kosten als aparte post",
          },
        ],
        image: { src: "/images/buy-single.jpg", alt: "Een bakstenen stadswoning met een trapgevel" },
      },
      checks: {
        eyebrow: "Wat we controleren",
        title: "Vier dingen bepalen het bod.",
        items: [
          {
            title: "Huur en huurovereenkomst",
            text: "We vergelijken de huidige huur met het gereguleerde maximum voor het pand en lezen de overeenkomst op looptijd, huurherziening en bijzondere clausules. Een huur boven de grens staat als aparte post in het bod, niet verborgen in het totaal.",
          },
          {
            title: "Constructie en dak",
            text: "Het dak, het kozijn en de fundering bepalen het grootste deel van de reparatiekosten. We bekijken ze van binnen en buiten en noteren de leeftijd van de dakbedekking en eventuele beweging in het metselwerk.",
          },
          {
            title: "Vocht en ventilatie",
            text: "Vocht is de meest voorkomende reden waarom een reparatiebegroting na het sluiten van de koop verandert. We controleren de muren, ramen, ventilatieroosters en de badkamer, en becijferen wat we zien in plaats van te gokken.",
          },
          {
            title: "Verwarming en energielabel",
            text: "We leggen de verwarmingsinstallatie, de leeftijd en het energielabel vast. De kosten van een upgrade die nodig is om het pand verhuurbaar te houden, nemen we op als aparte post.",
          },
        ],
      },
      story: {
        eyebrow: "Het bezoek en het bod",
        title: "Wat er op de dag gebeurt.",
        paragraphs: [
          "Voor het bezoek spreken we een tijd af die de huurder schikt. We betreden de woning niet zonder hun akkoord en we leggen vooraf uit wat we gaan bekijken.",
          "Het schriftelijke bod vermeldt de huur, de reparaties die we aantroffen en de kosten van de overdracht, elk op een eigen regel. Het vermeldt wanneer het bod verloopt. Verrast iets uit het bezoek u, vraag ons het toe te lichten voordat u beslist.",
          "De huurder behoudt de huurovereenkomst. Reparaties blijven naar hetzelfde contactpunt gaan en we spreken met u af hoe de huurder over de verkoop wordt geïnformeerd.",
        ],
        image: {
          src: "/images/step-2-inspection.jpg",
          alt: "Een persoon op de rug gezien die naar een bakstenen gevel kijkt",
        },
      },
      cta: {
        title: "Stuur het adres. We reageren binnen twee werkdagen.",
        button: "Vertel ons over uw pand",
      },
    },
    "apartment-buildings": {
      meta: {
        title: "Appartementencomplexen | Huurbaken",
        description:
          "Wij kopen appartementencomplexen en losse verhuurde appartementen rechtstreeks van eigenaren, met de huurovereenkomsten in stand.",
      },
      hero: {
        eyebrow: "Wat wij kopen · Appartementencomplexen",
        title: "Hele gebouwen, of één appartement, met de huurovereenkomsten erbij.",
        lede: "Wij kopen appartementencomplexen en losse verhuurde appartementen van eigenaren. Voordat we een bod doen, lezen we de stukken van de VvE en bekijken we het gedeelde onderhoud.",
        facts: [
          {
            label: "Typisch geval",
            value: "Een heel gebouw, of één appartement in een gedeeld gebouw",
          },
          {
            label: "Het bezoek",
            value: "Eén bezoek, inclusief de gedeelde delen waar van toepassing",
          },
          {
            label: "Het bod",
            value: "Per eenheid gespecificeerd, met de VvE-positie vermeld",
          },
          {
            label: "Overdracht",
            value: "Verzorgd door een notaris, met overdracht aan de VvE",
          },
        ],
        image: {
          src: "/images/buy-apartments.jpg",
          alt: "Een bakstenen appartementencomplex uit het midden van de vorige eeuw met balkons",
        },
      },
      checks: {
        eyebrow: "Wat we controleren",
        title: "Vier dingen bepalen het bod.",
        items: [
          {
            title: "De Vereniging van Eigenaren",
            text: "We lezen de notulen en de begroting van de VvE. Gepland onderhoud, reserves en openstaande besluiten staan als eigen posten in het bod.",
          },
          {
            title: "Gedeeld onderhoud",
            text: "Het dak, de gevel, de liften en de gemeenschappelijke ruimtes worden apart van de appartementen becijferd. We vermelden welke kosten bij de VvE liggen en welke bij de eigenaar.",
          },
          {
            title: "Huurrol en servicekosten",
            text: "We vergelijken elke huur met de huurovereenkomst en het gereguleerde maximum, en scheiden de servicekosten van de huur. Elke eenheid staat op een eigen regel.",
          },
          {
            title: "Constructie, liften en brandveiligheid",
            text: "We leggen de leeftijd van de installaties en de brandveiligheidsmaatregelen vast. Alles wat het gebouw nodig heeft om verhuurbaar te blijven, wordt becijferd en niet als schatting open gelaten.",
          },
        ],
      },
      story: {
        eyebrow: "Het bezoek en het bod",
        title: "Het gebouw als geheel gelezen.",
        paragraphs: [
          "We komen één keer langs. We bekijken de gedeelde delen met de stukken van de VvE erbij, en elk appartement met akkoord van de huurder. We betreden geen woning zonder hun toestemming.",
          "Het bod vermeldt elke eenheid, de huur, de huurvoorwaarden en de reparaties die we aantroffen. VvE-kosten en overdrachtskosten zijn aparte posten, zodat u ziet welk deel van het totaal bij welke beslissing hoort.",
          "De huurders behouden hun huurovereenkomsten. We spreken met u af hoe en wanneer zij over de verkoop horen, en welk contactpunt zij voor reparaties krijgen.",
        ],
        image: {
          src: "/images/step-2-inspection.jpg",
          alt: "Een persoon op de rug gezien die naar een bakstenen gevel kijkt",
        },
      },
      cta: {
        title: "Stuur het adres. We reageren binnen twee werkdagen.",
        button: "Vertel ons over uw pand",
      },
    },
    "mixed-use": {
      meta: {
        title: "Gemengd gebruik | Huurbaken",
        description:
          "Wij kopen panden met gemengd gebruik, met winkels of kantoren beneden en verhuurde appartementen boven, rechtstreeks van eigenaren.",
      },
      hero: {
        eyebrow: "Wat wij kopen · Gemengd gebruik",
        title: "Een winkel beneden, appartementen boven, als één gebouw gekocht.",
        lede: "Gemengd gebruik betekent meer dan één soort huurovereenkomst en meer dan één set regels. We kopen het gebouw als geheel en zetten de positie van elk deel in het bod.",
        facts: [
          {
            label: "Typisch geval",
            value: "Een commerciële begane grond met verhuurde appartementen boven",
          },
          {
            label: "Het bezoek",
            value: "Eén bezoek, apart afgestemd met elke huurder",
          },
          {
            label: "Het bod",
            value: "Per eenheid gespecificeerd, met de toegestane bestemming vermeld",
          },
          {
            label: "Overdracht",
            value: "Verzorgd door een notaris, met controle van elke huurovereenkomst",
          },
        ],
        image: {
          src: "/images/buy-mixed.jpg",
          alt: "Een bakstenen gebouw met een winkelpui beneden en appartementen boven",
        },
      },
      checks: {
        eyebrow: "Wat we controleren",
        title: "Vier dingen bepalen het bod.",
        items: [
          {
            title: "Bestemming en toegestaan gebruik",
            text: "We controleren waarvoor het gebouw mag worden gebruikt. Een commerciële eenheid die haar huidige gebruik niet kan voortzetten, is een ander verhaal, en dat staat in het bod.",
          },
          {
            title: "Aparte huurovereenkomsten",
            text: "Elke overeenkomst wordt op eigen voorwaarden gelezen: de huur, de herzieningsdatum, de opzegtermijn en de rechten die eraan verbonden zijn. Niets wordt over het gebouw gemiddeld.",
          },
          {
            title: "Brandveiligheid en toegang",
            text: "Een gedeelde entree en een bedrijfskeuken veranderen wat het gebouw nodig heeft. We leggen de brandveiligheidsmaatregelen vast en becijferen elke upgrade als eigen post.",
          },
          {
            title: "Waardering per deel",
            text: "De commerciële ruimte en de appartementen worden apart gewaardeerd. Het bod toont beide, zodat u ziet hoe het totaal is opgebouwd in plaats van één bedrag te aanvaarden.",
          },
        ],
      },
      story: {
        eyebrow: "Het bezoek en het bod",
        title: "Eén adres, meerdere gesprekken.",
        paragraphs: [
          "We stemmen het bezoek apart af met elke huurder. We betreden geen commerciële ruimte of woning zonder akkoord van de huurder en leggen vooraf uit wat we gaan bekijken.",
          "Het bod scheidt de commerciële ruimte van de appartementen, en elke huurovereenkomst van de constructie van het gebouw. Reparaties, overdrachtskosten en een eventuele bestemmingswijziging staan als eigen posten.",
          "De bestaande huurovereenkomsten lopen door. We spreken met u af hoe elke huurder over de verkoop hoort, en welk contactpunt na de ondertekening de reparaties overneemt.",
        ],
        image: {
          src: "/images/step-2-inspection.jpg",
          alt: "Een persoon op de rug gezien die naar een bakstenen gevel kijkt",
        },
      },
      cta: {
        title: "Stuur het adres. We reageren binnen twee werkdagen.",
        button: "Vertel ons over uw pand",
      },
    },
    "portfolios": {
      meta: {
        title: "Portefeuilles | Huurbaken",
        description:
          "Wij kopen portefeuilles van verhuurd vastgoed, met één bod en elk adres gespecificeerd.",
      },
      hero: {
        eyebrow: "Wat wij kopen · Portefeuilles",
        title: "Meerdere adressen, één verkoop, elk bedrag gespecificeerd.",
        lede: "Hebt u meer dan één verhuurd pand, dan kunnen we ze samen kopen. Elk adres behoudt zijn eigen waardering, reparaties en huurpositie binnen het bod.",
        facts: [
          {
            label: "Typisch geval",
            value: "Twee tot twintig verhuurde panden, in één of meer plaatsen",
          },
          {
            label: "Het bezoek",
            value: "Eén bezoek per adres, afgestemd met elke huurder",
          },
          {
            label: "Het bod",
            value: "Eén document, per adres gespecificeerd",
          },
          {
            label: "Overdracht",
            value: "Verzorgd door een notaris, en gefaseerd mogelijk",
          },
        ],
        image: {
          src: "/images/buy-portfolio.jpg",
          alt: "Een rij bakstenen huizen langs een straat",
        },
      },
      checks: {
        eyebrow: "Wat we controleren",
        title: "Vier dingen bepalen het bod.",
        items: [
          {
            title: "Eén bod per adres",
            text: "Elk pand heeft zijn eigen waardering, reparaties en huurpositie. U kunt de portefeuille als geheel accepteren of per adres bespreken zonder te raden welke post waar hoort.",
          },
          {
            title: "Staat binnen de portefeuille",
            text: "We bezoeken elk adres en becijferen de reparaties per pand. Een goed onderhouden huis draagt in hetzelfde bod niet de reparatierekening van een verwaarloosd pand.",
          },
          {
            title: "Consistentie van de huurovereenkomsten",
            text: "We vergelijken de overeenkomsten met elkaar en met de wettelijke regels. Verschillen in huur, looptijd en herzieningsdata worden getoond, niet weggepoetst in een gemiddelde.",
          },
          {
            title: "Timing en fasering",
            text: "Niet elke portefeuille gaat op één dag over. Als een gefaseerde overdracht u beter past, vermeldt het bod de volgorde en de datum per adres.",
          },
        ],
      },
      story: {
        eyebrow: "Het bezoek en het bod",
        title: "De portefeuille, adres voor adres gelezen.",
        paragraphs: [
          "We bezoeken elk pand één keer, op een moment dat de huurder schikt. We betreden geen woning zonder hun akkoord en leggen vooraf uit wat we gaan bekijken.",
          "Het bod komt als één document met een sectie per adres. Huur, reparaties, huurvoorwaarden en overdrachtskosten blijven bij hun pand, zodat het totaal de som is van delen die u kunt controleren.",
          "Elke huurder behoudt de huurovereenkomst. We spreken met u de volgorde af waarin adressen worden behandeld en hoe elke huurder over de verkoop hoort.",
        ],
        image: {
          src: "/images/step-2-inspection.jpg",
          alt: "Een persoon op de rug gezien die naar een bakstenen gevel kijkt",
        },
      },
      cta: {
        title: "Stuur het eerste adres. We reageren binnen twee werkdagen.",
        button: "Vertel ons over uw pand",
      },
    },
  },
};
