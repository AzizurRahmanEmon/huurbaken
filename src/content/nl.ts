import type { SiteContent } from "./types";
import { site } from "@/data/site";

export const nl: SiteContent = {
  nav: {
    mainLabel: "Hoofdmenu",
    mobileLabel: "Mobiel menu",
    footerLabel: "Voettekst",
    brandHome: "Huurbaken, naar de homepage",
    brandTop: "Huurbaken, terug naar boven",
    skip: "Ga naar de inhoud",
    menuOpen: "Menu openen",
    menuClose: "Menu sluiten",
    languageLabel: "Taal",
    links: [
      { href: "/process", label: "Hoe het werkt" },
      { href: "/what-we-buy", label: "Wat wij kopen" },
      { href: "/pricing", label: "Prijzen" },
      { href: "/tenants", label: "Uw huurders" },
      { href: "/about", label: "Over ons" },
      { href: "/faq", label: "Vragen" },
    ],
    cta: "Vertel ons over uw pand",
  },

  footer: {
    title: site.name,
    sub: "Wij kopen verhuurde woningen en gebouwen rechtstreeks van eigenaren in Nederland.",
    cta: "Vertel ons over uw pand",
    contactTitle: "Contact",
    exploreTitle: "Ontdek",
    companyTitle: "Bedrijf",
    legalTitle: "Juridisch",
    about: "Over ons",
    privacy: "Privacy",
    terms: "Voorwaarden",
    copyright: `© ${site.copyrightYear} Huurbaken. Alle rechten voorbehouden.`,
    disclaimer: "Fictief bedrijf. Namen, adressen en registratienummers zijn testgegevens.",
  },

  common: {
    testData: "Testgegevens",
    readMore: "Lees waar we naar kijken",
    cta: "Vertel ons over uw pand",
    replyTime: "Binnen twee werkdagen",
    optional: "(optioneel)",
  },

  home: {
    meta: {
      title: "Huurbaken | Verkoop uw verhuurde woning. Uw huurders houden hun thuis.",
      description:
        "Huurbaken koopt verhuurde woningen en appartementencomplexen rechtstreeks van eigenaren in Nederland. Geen bezichtigingen, geen makelaar en de huurovereenkomst loopt door. Fictief testbedrijf.",
    },
    hero: {
      eyebrow: "Voor eigenaren van verhuurd vastgoed in Nederland",
      title: "Verkoop uw verhuurde woning. Uw huurders houden hun thuis.",
      lede: "Huurbaken koopt verhuurde woningen en appartementencomplexen rechtstreeks van eigenaren. Geen bezichtigingen, geen makelaar en geen zoektocht naar een nieuwe koper. De huurovereenkomst loopt door en we beoordelen elk pand op zijn eigen merites.",
      trust: ["Directe koper", "Geen makelaarskosten", "Geen verplichting om te verkopen"],
      formLabel: "Waar staat het pand?",
      placeholder: "Straat, nummer, plaats",
      error: "Vul het adres van het pand in om verder te gaan.",
      hint: "We reageren binnen twee werkdagen.",
      cta: "Vertel ons over uw pand",
      image: {
        src: "/images/hero-street-overcast.jpg",
        alt: "Een rij bakstenen stadswoningen met trapgevels aan een natte straat onder een bewolkte lucht",
      },
    },
    why: {
      eyebrow: "Waarom eigenaren aan ons verkopen",
      title: "Direct verkopen verandert wat u zelf regelt.",
      lede: "Met een makelaar regelt u bezichtigingen, onderhandelingen en de zoektocht naar een koper. Bij ons is de verkoop één gesprek met één persoon.",
      items: [
        {
          k: "Wij zijn de koper",
          v: "U hebt te maken met het bedrijf dat het pand koopt. Er zit geen makelaar tussen en er zijn geen makelaarskosten.",
        },
        {
          k: "Uw huurders blijven",
          v: "De huurovereenkomst loopt door bij de nieuwe eigenaar. U hoeft geen bezichtigingen te regelen en geen huurcontract vroegtijdig te beëindigen.",
        },
        {
          k: "Eén contactpersoon",
          v: "Eén vaste persoon begeleidt de verkoop van het eerste gesprek tot de ondertekening.",
        },
        {
          k: "Geen verplichting",
          v: "Uw gegevens achterlaten verplicht u tot niets. U ontvangt een schriftelijk bod en beslist of u het aanvaardt.",
        },
      ],
    },
    how: {
      eyebrow: "Hoe het werkt",
      title: "Drie stappen, en bij elke stap een keuze.",
      steps: [
        {
          title: "Deel het pand",
          text: "Stuur het adres en een telefoonnummer. Hebt u de huurovereenkomst en de huidige huur bij de hand, voeg die dan toe. We reageren binnen twee werkdagen.",
        },
        {
          title: "Ontvang een beoordeling",
          text: "We bezoeken het pand één keer, op een moment dat u en uw huurders schikt. U ontvangt een schriftelijke beoordeling waarin elk bedrag wordt toegelicht.",
        },
        {
          title: "Beslis wanneer u er klaar voor bent",
          text: "Accepteer, vraag om aanpassingen of wijs af. Als u accepteert, bereidt een notaris de overdracht voor.",
        },
      ],
      image: {
        src: "/images/step-2-inspection.jpg",
        alt: "Een persoon op de rug gezien die naar een bakstenen gevel kijkt",
      },
    },
    buy: {
      eyebrow: "Wat wij kopen",
      title: "Losse appartementen, woningen en hele panden.",
      items: [
        {
          title: "Verhuurde appartementen",
          text: "Een appartement in een gebouw met andere eigenaren. We lezen de notulen van de VvE voordat we een bod doen.",
          href: "/apartment-buildings",
        },
        {
          title: "Eengezinswoningen",
          text: "Een woning verhuurd aan één huishouden. De huurovereenkomst gaat ongewijzigd op ons over.",
          href: "/single-houses",
        },
        {
          title: "Appartementencomplexen",
          text: "Een heel gebouw, of uw aandeel daarin. We beoordelen de gedeelde kosten en het geplande onderhoud.",
          href: "/apartment-buildings",
        },
        {
          title: "Meerdere panden en portefeuilles",
          text: "Meerdere adressen in één bod, elk apart gespecificeerd zodat u ze kunt vergelijken.",
          href: "/portfolios",
        },
      ],
      image: {
        src: "/images/buy-apartments.jpg",
        alt: "Een bakstenen appartementencomplex uit het midden van de vorige eeuw met balkons",
      },
    },
    tenants: {
      eyebrow: "Uw huurders",
      title: "Uw huurders houden hun thuis.",
      lede: "In Nederland neemt een koper van een verhuurd pand de bestaande huurovereenkomst over. De huur, de looptijd en de rechten van de huurder blijven zoals ze waren. Elke verkoop wordt op zijn eigen merites beoordeeld en we bevestigen de huurpositie schriftelijk voordat u tekent.",
      pairs: [
        {
          title: "Wat hetzelfde blijft",
          items: [
            "De huurovereenkomst en de looptijd",
            "De huidige huur, binnen de voorwaarden van de overeenkomst",
            "Het contactpunt voor reparaties",
          ],
        },
        {
          title: "Wat we met u afspreken",
          items: [
            "Hoe en wanneer de huurders over de verkoop horen",
            "Welke contactgegevens de huurders ontvangen",
            "De datum waarop de overdracht ingaat",
          ],
        },
      ],
      image: {
        src: "/images/owner-tenant-interior.jpg",
        alt: "Een bewoonde woonkamer met een fauteuil naast een raam",
      },
    },
    offer: {
      eyebrow: "Hoe wij prijzen",
      title: "Een duidelijk bod. Niets verborgen.",
      lede: "Elk bod bestaat uit dezelfde vier onderdelen. Elk onderdeel wordt schriftelijk toegelicht, zodat u het bedrag zelf kunt controleren of aan uw eigen adviseur kunt voorleggen.",
      items: [
        {
          k: "Waardering van het pand",
          v: "Recente vergelijkbare verkopen van verhuurd vastgoed in dezelfde buurt, met hun data.",
        },
        {
          k: "Huuropbrengsten en huurovereenkomst",
          v: "De huur die nu wordt ontvangen, de voorwaarden van de overeenkomst en hoe de huur zich verhoudt tot het gereguleerde maximum.",
        },
        {
          k: "Staat van het pand",
          v: "Eén inspectie ter plaatse. Elke reparatie is een becijferde post, met foto’s.",
        },
        {
          k: "Transactiekosten en voorwaarden",
          v: "Notaris- en kadasterkosten, de geldigheidsdatum van het bod en de verwachte overdrachtsdatum.",
        },
      ],
    },
    case: {
      eyebrow: "Illustratief voorbeeld",
      title: "Een pand met twee appartementen, beoordeeld.",
      tag: "Testgegevens, geen echte transactie",
      rows: [
        {
          dt: "Pand",
          dd: "Twee appartementen in één gebouw, begane grond en eerste verdieping, beide verhuurd.",
        },
        {
          dt: "Beoordeling",
          dd: "Eén bezoek. Reparaties regel voor regel becijferd. Huren vergeleken met de huurvoorwaarden.",
        },
        {
          dt: "Bod",
          dd: "Schriftelijk, negen dagen na het bezoek, met elke post toegelicht.",
        },
        {
          dt: "Uitkomst",
          dd: "Ondertekend bij de notaris op de datum die in het bod stond.",
        },
      ],
      note: "Een fictief voorbeeld om te laten zien hoe een beoordeling is opgebouwd.",
      image: {
        src: "/images/testimonial-front-door.jpg",
        alt: "Close-up van een versleten donkergroene voordeur met een koperen brievenbus",
      },
    },
    team: {
      eyebrow: "Wie achter Huurbaken zit",
      title: "De mensen met wie u spreekt.",
      lede: "Twee mensen begeleiden elk pand van het eerste gesprek tot de ondertekening. Zij beantwoorden uw vragen.",
      company: [
        { dt: "Bedrijf", dd: "Huurbaken B.V.", test: true },
        { dt: "Registratie", dd: "KvK 00000000", test: true },
        {
          dt: "Kantoor",
          dd: "Example street 00, 1000 AA Amsterdam, Nederland",
          test: true,
        },
      ],
      people: [
        {
          initials: "MJ",
          name: "Mark Jansen",
          role: "Acquisitiemanager",
          text: "Mark beoordeelt elk pand persoonlijk en is uw contactpersoon van het eerste gesprek tot de ondertekening.",
        },
        {
          initials: "SV",
          name: "Sanne de Vries",
          role: "Specialist huur en verhuur",
          text: "Sanne controleert elke huurovereenkomst en licht de positie toe aan u, en waar nodig aan de huurders.",
        },
      ],
    },
    faq: {
      eyebrow: "Vragen",
      title: "Wat eigenaren als eerste vragen.",
      items: [
        {
          q: "Kan ik mijn pand verkopen terwijl er huurders in wonen?",
          a: "Ja. Daar zijn we op ingericht. De huurovereenkomst loopt door en we spreken met u af hoe en wanneer de huurders over de verkoop horen.",
        },
        {
          q: "Koopt Huurbaken ook losse appartementen?",
          a: "Ja, ook appartementen in gebouwen met andere eigenaren. We beoordelen de VvE voordat we een bod doen.",
        },
        {
          q: "Kopen jullie hele huurcomplexen?",
          a: "Ja. We kopen hele gebouwen en portefeuilles, en elk daarvan wordt afzonderlijk beoordeeld.",
        },
        {
          q: "Hoe wordt het pand gewaardeerd?",
          a: "Op basis van recente vergelijkbare verkopen, de huuropbrengsten en huurvoorwaarden, en de staat die we bij ons bezoek aantroffen. Elke factor staat in het bod.",
        },
        {
          q: "Moet ik betalen om een bod te ontvangen?",
          a: "Nee. De beoordeling en het bod zijn gratis. Notaris- en kadasterkosten staan als aparte post in het bod.",
        },
        {
          q: "Hoe lang duurt het proces?",
          a: "We reageren binnen twee werkdagen. De datum van het bezoek stemmen we af met u en uw huurders. Het bod vermeldt de geldigheidsdatum en de verwachte overdrachtsdatum.",
        },
        {
          q: "Is mijn aanvraag vertrouwelijk?",
          a: "Ja. We gebruiken uw gegevens alleen om contact met u op te nemen over het pand. We delen ze niet voor marketing en niet met andere kopers.",
        },
        {
          q: "Zit ik ergens aan vast als ik contact opneem?",
          a: "Nee. Uw gegevens achterlaten verplicht u tot niets. U ontvangt een schriftelijk bod en kunt het afwijzen, om aanpassingen vragen of de tijd nemen om te vergelijken.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Vertel ons over het pand.",
      lede: "Een korte introductie is genoeg. We bellen u voor de rest.",
      facts: [
        { label: "Telefoon", value: site.phone, href: site.phoneHref, test: true },
        { label: "E-mail", value: site.email, href: site.emailHref, test: true },
        { label: "Reactietijd", value: "Binnen twee werkdagen" },
      ],
      form: {
        title: "Gegevens van het pand",
        intro:
          "Het adres en het type pand zijn genoeg om te beginnen. De huurovereenkomst en de huidige huur helpen, maar kunnen later volgen.",
        name: "Uw naam",
        nameError: "Vul uw naam in.",
        email: "E-mailadres",
        emailError: "Vul een geldig e-mailadres in.",
        phone: "Telefoonnummer",
        address: "Adres van het pand",
        addressError: "Vul het adres van het pand in.",
        type: "Type pand",
        typePlaceholder: "Maak een keuze",
        typeError: "Kies een type pand.",
        types: [
          { value: "individual", label: "Verhuurd appartement" },
          { value: "single", label: "Eengezinswoning" },
          { value: "building", label: "Appartementencomplex" },
          { value: "mixed", label: "Gemengd gebruik" },
          { value: "portfolio", label: "Meerdere panden of portefeuille" },
        ],
        units: "Aantal verhuureenheden",
        info: "Iets anders dat we moeten weten",
        submit: "Verstuur pandgegevens",
        sending: "Versturen…",
        note: "Uw gegevens worden vertrouwelijk behandeld. Er is geen verplichting om te verkopen.",
        statusInvalid: "Controleer de gemarkeerde velden en probeer het opnieuw.",
        statusError: `Uw gegevens konden niet worden verzonden. Probeer het opnieuw of bel ${site.phone}.`,
      },
    },
  },

  about: {
    meta: {
      title: "Over ons | Huurbaken",
      description:
        "Huurbaken koopt verhuurde woningen en gebouwen rechtstreeks van eigenaren in Nederland.",
    },
    hero: {
      eyebrow: "Over ons",
      title: "Wij kopen het pand en laten de huurders waar ze zijn.",
      lede: "Huurbaken koopt verhuurde woningen en appartementencomplexen rechtstreeks van eigenaren in Nederland. Eén vaste persoon begeleidt de verkoop van het eerste gesprek tot de ondertekening.",
    },
    band: {
      src: "/images/street-dusk.jpg",
      alt: "Een grachtenstraat in de schemering met verlichte ramen in bakstenen huizen",
    },
    intro: {
      eyebrow: "Wie we zijn",
      title: "Een koper, geen makelaar.",
      lede: "Wij zijn geen makelaar en zetten geen panden te koop. We kopen voor onszelf, daarom zijn er geen makelaarskosten en is er geen zoektocht naar een nieuwe koper.",
      items: [
        {
          k: "Voor wie we werken",
          v: "Eigenaren van verhuurd vastgoed die een duidelijke verkoop willen, zonder bezichtigingen of zoektocht naar een nieuwe huurder. Dat geldt voor de eigenaar van één appartement die geld nodig heeft, en voor de eigenaar van een gebouw die het niet langer wil beheren.",
        },
        {
          k: "Hoe we werken",
          v: "Eén vaste persoon begeleidt de verkoop van het eerste gesprek tot de ondertekening. Die persoon bezoekt het pand, schrijft het bod en beantwoordt de vragen die daarna komen.",
        },
        {
          k: "Wat we niet doen",
          v: "We regelen geen bezichtigingen van een verhuurde woning. We zetten het pand niet op een platform en we wijzigen geen huurovereenkomst omdat er een verkoop loopt.",
        },
      ],
    },
    principles: {
      eyebrow: "Hoe we werken",
      title: "Vier uitgangspunten.",
      items: [
        {
          n: "01",
          title: "Elk bedrag is zichtbaar",
          text: "Elk bod vermeldt de posten en de redenen, zodat het totaal nooit een verrassing is.",
        },
        {
          n: "02",
          title: "Huurders horen het van ons, of van u",
          text: "Niemand in het gebouw leert over de verkoop van een vreemde.",
        },
        {
          n: "03",
          title: "Het bod jaagt u niet op",
          text: "Het vermeldt de geldigheidsdatum en verandert niet in de laatste dagen om een beslissing af te dwingen.",
        },
        {
          n: "04",
          title: "We zeggen het als we iets niet weten",
          text: "Als het bezoek een vraag oproept die we nog niet kunnen beantwoorden, staat dat in het bod, met wat er nodig is om het op te lossen.",
        },
      ],
    },
    cta: {
      title: "Vertel ons over het pand. We reageren binnen twee werkdagen.",
      button: "Vertel ons over uw pand",
    },
  },

  process: {
    meta: {
      title: "Proces | Huurbaken",
      description: "Drie fasen van het eerste bericht tot een schriftelijk bod. U beslist bij elke fase.",
    },
    hero: {
      eyebrow: "Hoe het werkt",
      title: "Drie fasen, en bij elke fase een keuze.",
      lede: "Niets gaat naar de volgende fase voordat u akkoord bent. Elke fase hieronder laat zien wat wij doen en wat u beslist.",
    },
    stages: {
      eyebrow: "De fasen",
      title: "Van het eerste bericht tot het bod.",
      weDo: "Wij doen",
      youDecide: "U beslist",
      steps: [
        {
          title: "Stuur het adres",
          text: "Gebruik het formulier of bel ons. Stuur de huurovereenkomst en de huidige huur mee als u die hebt. Hebt u ze niet, dan vragen we er later naar, als u hebt besloten door te gaan.",
          weDo: "Binnen twee werkdagen reageren, meestal eerst telefonisch.",
          youDecide: "Of u doorgaat, en wanneer we langskomen.",
        },
        {
          title: "Eén bezoek aan het pand",
          text: "We komen één keer langs. We bekijken de staat van het pand, de meters, de gedeelde delen waar van toepassing en elke reparatie die moet worden becijferd. De timing stemmen we vooraf af met de huurders.",
          weDo: "Bezoeken, fotograferen en elke reparatie als aparte post becijferen.",
          youDecide: "Of u vragen wilt stellen over wat we hebben gezien.",
        },
        {
          title: "Het bod, en uw beslissing",
          text: "U ontvangt een schriftelijk bod met elk bedrag erachter en de datum waarop het verloopt. U kunt accepteren, om aanpassingen vragen, de tijd nemen om het met uw eigen adviseur te vergelijken, of afwijzen.",
          weDo: "Elke vraag over het bod schriftelijk beantwoorden.",
          youDecide: "Of u tekent. Daarna regelt een notaris de overdracht.",
        },
      ],
      image: {
        src: "/images/step-1-desk.jpg",
        alt: "Een bureau met een open notitieboek, een plattegrond en een telefoon",
      },
    },
    decisions: {
      eyebrow: "Uw beslissing",
      title: "Niets gebeurt zonder uw akkoord.",
      lede: "Een verkoop is een reeks kleine beslissingen. We houden ze apart, zodat u altijd weet waar het proces staat.",
      items: [
        {
          k: "Het bezoek",
          v: "We stemmen de datum af met u en uw huurders. We betreden geen woning zonder hun toestemming.",
        },
        {
          k: "Het bod",
          v: "Elke post wordt toegelicht en de geldigheidsdatum staat erop. U kunt het aan uw eigen adviseur voorleggen.",
        },
        {
          k: "De ondertekening",
          v: "U beslist of u tekent. Een notaris regelt de overdracht en de kosten staan in het bod.",
        },
      ],
      image: {
        src: "/images/step-3-keys.jpg",
        alt: "Twee handen die een bos sleutels over een tafel aangeven",
      },
    },
    cta: {
      title: "Stuur het adres. We reageren binnen twee werkdagen.",
      button: "Vertel ons over uw pand",
    },
  },

  whatWeBuy: {
    meta: {
      title: "Wat wij kopen | Huurbaken",
      description:
        "Wij kopen eengezinswoningen, appartementencomplexen, gemengd gebruik en portefeuilles, rechtstreeks van eigenaren.",
    },
    hero: {
      eyebrow: "Wat wij kopen",
      title: "Van één verhuurd appartement tot een hele straat.",
      lede: "Wij kopen verhuurd vastgoed in Nederland van eigenaren. Kies het type dat het beste bij u past en lees waar we naar kijken.",
    },
    cards: [
      {
        n: "01",
        title: "Eengezinswoningen",
        text: "Eén huishouden, op een huurovereenkomst die ongewijzigd overgaat. Het meest voorkomende geval, en het eenvoudigst uit te leggen.",
        href: "/single-houses",
        image: { src: "/images/buy-single.jpg", alt: "Een bakstenen stadswoning met een trapgevel" },
      },
      {
        n: "02",
        title: "Appartementencomplexen",
        text: "Een heel gebouw, of een aandeel daarin. De gedeelde beslissingen en het onderhoudsfonds komen eerst.",
        href: "/apartment-buildings",
        image: {
          src: "/images/buy-apartments.jpg",
          alt: "Een bakstenen appartementencomplex uit het midden van de vorige eeuw met balkons",
        },
      },
      {
        n: "03",
        title: "Gemengd gebruik",
        text: "Een winkel of kantoor beneden en appartementen boven, elk met een eigen huurovereenkomst en eigen regels.",
        href: "/mixed-use",
        image: {
          src: "/images/buy-mixed.jpg",
          alt: "Een bakstenen gebouw met een winkelpui beneden en appartementen boven",
        },
      },
      {
        n: "04",
        title: "Portefeuilles",
        text: "Meerdere panden, één bod, en elk adres gespecificeerd zodat u ze kunt vergelijken.",
        href: "/portfolios",
        image: { src: "/images/buy-portfolio.jpg", alt: "Een rij bakstenen huizen langs een straat" },
      },
    ],
    note: "Weet u niet welk type past? Stuur het adres. We vertellen u welk type van toepassing is en wat we zouden willen zien.",
    cta: {
      title: "Vertel ons over het pand. We reageren binnen twee werkdagen.",
      button: "Vertel ons over uw pand",
    },
  },

  detailPages: {
    singleHouses: {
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
    apartmentBuildings: {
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
    mixedUse: {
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
    portfolios: {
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

  pricing: {
    meta: {
      title: "Prijzen | Huurbaken",
      description:
        "Elk bod van Huurbaken vermeldt de bedragen erachter, met de redenen ernaast.",
    },
    hero: {
      eyebrow: "Prijzen",
      title: "Elk bod is een verklaring die u kunt controleren.",
      lede: "Elke regel toont een bedrag en de reden ervan. Het bod volgt uit deze regels en er wordt niets toegevoegd dat niet zichtbaar is.",
    },
    statement: {
      tag: "Illustratief, één appartement",
      lineLabel: "Regel",
      amountLabel: "Bedrag",
      lines: [
        {
          label: "Ontvangen huur per jaar",
          note: "Uit de huurrol, huidige huurovereenkomst",
          value: "€ 13.680",
        },
        {
          label: "Reparaties gevonden bij het bezoek",
          note: "Per post becijferd, met foto’s",
          value: "− € 9.200",
        },
        {
          label: "Notaris- en overdrachtskosten",
          note: "Verdeeld zoals vermeld in het bod",
          value: "− € 2.850",
        },
        {
          label: "Aanpassing huurovereenkomst",
          note: "Alleen als de huur boven het gereguleerde maximum ligt",
          value: "€ 0",
        },
      ],
      foot: "Het bodbedrag staat volledig in uw bod. Het is alleen opgebouwd uit de regels hierboven.",
      caption: "Illustratieve bedragen voor één appartement. Dit is geen bod.",
    },
    factors: {
      eyebrow: "Wat erin zit",
      title: "Vier factoren, elk zichtbaar.",
      items: [
        {
          k: "Huurrol",
          v: "De huur die nu wordt ontvangen en de huur die de overeenkomst bij de volgende herziening toestaat.",
        },
        {
          k: "Staat",
          v: "Eén inspectie ter plaatse. Elke reparatie is een becijferde post met foto’s, geen ronde aftrek.",
        },
        {
          k: "Huurvoorwaarden",
          v: "Het type huurovereenkomst, de looptijd en hoe de huur zich verhoudt tot het gereguleerde maximum.",
        },
        {
          k: "Vergelijkbare panden",
          v: "Recente verkopen van vergelijkbaar verhuurd vastgoed in dezelfde buurt, met data.",
        },
      ],
      note: "Gaat u het aan uw eigen adviseur voorleggen? Stuur het bod door. We beantwoorden hun vragen rechtstreeks en vragen u niet om dezelfde dag te beslissen.",
    },
    cta: {
      title: "Vraag een bod aan. Er zijn geen kosten en geen verplichting.",
      button: "Vertel ons over uw pand",
    },
  },

  tenantsPage: {
    meta: {
      title: "Uw huurders | Huurbaken",
      description:
        "Wanneer Huurbaken een verhuurd pand koopt, behouden de huurders hun woning en hun huurovereenkomst.",
    },
    hero: {
      eyebrow: "Uw huurders",
      title: "De huurder houdt de woning en de huurovereenkomst.",
      lede: "In Nederland neemt een koper van een verhuurd pand de bestaande huurovereenkomst over. De huur, de looptijd en de rechten van de huurder blijven zoals ze waren. We bevestigen de huurpositie schriftelijk voordat u tekent.",
      image: {
        src: "/images/owner-tenant-interior.jpg",
        alt: "Een bewoonde woonkamer met een fauteuil naast een raam",
      },
    },
    stages: {
      eyebrow: "Voor, tijdens en na",
      title: "Wat de verkoop voor hen betekent.",
      items: [
        {
          when: "Voor de verkoop",
          title: "U vertelt het eerst, of wij doen het samen",
          text: "We spreken met u af hoe en wanneer de huurders over de verkoop horen. Liever horen ze het van u, met ons erbij of aan de telefoon, dan uit een brief die ze niet verwachtten.",
        },
        {
          when: "Bij de ondertekening",
          title: "De huurovereenkomst gaat ongewijzigd op ons over",
          text: "Volgens Nederlands recht neemt een koper van een verhuurd pand de bestaande huurovereenkomst over. De huur, de looptijd en de rechten van de huurder blijven zoals ze zijn.",
        },
        {
          when: "Na de verkoop",
          title: "Eén vaste contactpersoon voor het gebouw",
          text: "Reparaties blijven naar hetzelfde contactpunt gaan. Vanaf de ondertekeningsdatum neemt een vaste persoon bij Huurbaken het gebouw over en beantwoordt de telefoontjes van de huurders.",
        },
      ],
    },
    callout: {
      eyebrow: "Wat niet verandert",
      title: "De huur, de huurovereenkomst en de rechten van de huurder.",
      text: "Als we ooit een wijziging plannen, hoort u dat voordat u tekent, niet erna. De positie van de huurder staat in het bod, zodat er geen versie van de verkoop is waarin zij in het ongewisse blijven.",
      items: [
        {
          k: "De huurovereenkomst en de looptijd",
          v: "De bestaande overeenkomst loopt door met ons als nieuwe eigenaar, op dezelfde voorwaarden.",
        },
        {
          k: "De huidige huur",
          v: "Binnen de voorwaarden van de overeenkomst en de wettelijke regels blijft de huur bij de overdracht gelijk.",
        },
        {
          k: "Het contactpunt voor reparaties",
          v: "Een vaste persoon neemt over en de huurder ontvangt de gegevens bij de ondertekening.",
        },
      ],
    },
    cta: { title: "Vertel ons over het pand en de huurovereenkomst.", button: "Vertel ons over uw pand" },
  },

  faqPage: {
    meta: {
      title: "Vragen | Huurbaken",
      description:
        "Antwoorden op de vragen die eigenaren stellen voordat ze een verhuurd pand aan Huurbaken verkopen.",
    },
    eyebrow: "Vragen",
    title: "Vragen die we het vaakst krijgen.",
    lede: "Staat uw vraag er niet bij, stuur hem dan naar ons. We reageren binnen twee werkdagen.",
    navLabel: "Vraaggroepen",
    groups: [
      {
        id: "money",
        title: "Geld",
        items: [
          {
            q: "Betaal ik kosten?",
            a: "We rekenen geen makelaarskosten en niets voor het bod zelf. Notaris- en kadasterkosten staan als aparte post in het bod, zodat u ze ziet voordat u beslist.",
          },
          {
            q: "Wat zit er in het bodbedrag?",
            a: "Het bod is opgebouwd uit de huurrol, de reparaties die we bij het bezoek aantroffen, de huurvoorwaarden en de vergelijkbare panden. Elke post staat met zijn reden vermeld, zodat u het totaal zelf kunt controleren.",
          },
        ],
      },
      {
        id: "process",
        title: "Het proces",
        items: [
          {
            q: "Hoe snel hoor ik iets terug?",
            a: "We reageren binnen twee werkdagen, meestal eerst telefonisch en daarna schriftelijk. Als we meer tijd nodig hebben voor een vraag, zeggen we dat en noemen we een datum.",
          },
          {
            q: "Moet ik het appartement laten zien?",
            a: "We bezichtigen verhuurde woningen niet met potentiële kopers. We bezoeken het pand één keer, op een moment dat de huurders schikt, en betreden geen woning zonder hun akkoord.",
          },
          {
            q: "Moet ik het bod accepteren?",
            a: "Nee. Het bod blijft open gedurende de periode die erop staat. U kunt voor die tijd om aanpassingen vragen, de tijd nemen om te vergelijken of het laten verlopen.",
          },
        ],
      },
      {
        id: "tenants",
        title: "Huurders",
        items: [
          {
            q: "Wat gebeurt er met mijn huurders?",
            a: "De huurovereenkomst gaat ongewijzigd op ons over. Voordat u tekent, spreken we met u af wat de huurders horen, en wanneer.",
          },
          {
            q: "Kan een huurder de verkoop tegenhouden?",
            a: "Een huurder kan de verkoop van het pand niet tegenhouden, maar zijn rechten uit de huurovereenkomst blijven daarna ongewijzigd doorlopen.",
          },
        ],
      },
      {
        id: "decisions",
        title: "Beslissingen",
        items: [
          {
            q: "Kan ik me bedenken?",
            a: "Tot de verkoop bij de notaris is ondertekend, kunt u zich terugtrekken. Uw notaris legt het exacte moment uit waarop de verkoop bindend wordt, en we nemen dat op in het bod.",
          },
          {
            q: "Kan ik alleen een deel van een gebouw verkopen?",
            a: "Ja. We kopen hele gebouwen en aandelen daarin, en het bod toont precies wat inbegrepen is.",
          },
        ],
      },
    ],
    cta: { title: "Nog een vraag? Stel hem rechtstreeks aan ons.", button: "Vertel ons over uw pand" },
  },

  contactPage: {
    meta: {
      title: "Contact | Huurbaken",
      description:
        "Vertel ons over het pand. We bellen u terug binnen twee werkdagen.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Vertel ons over het pand.",
      lede: "Een korte introductie is genoeg. We bellen u voor de rest en reageren binnen twee werkdagen.",
      facts: [
        { label: "Telefoon", value: site.phone, href: site.phoneHref, test: true },
        { label: "E-mail", value: site.email, href: site.emailHref, test: true },
        { label: "Openingstijden", value: "Werkdagen, 9:00 tot 17:00" },
        { label: "Reactietijd", value: "Binnen twee werkdagen" },
      ],
      form: {
        title: "Gegevens van het pand",
        intro:
          "Het adres en het type pand zijn genoeg om te beginnen. De huurovereenkomst en de huidige huur helpen, maar kunnen later volgen.",
        name: "Uw naam",
        nameError: "Vul uw naam in.",
        email: "E-mailadres",
        emailError: "Vul een geldig e-mailadres in.",
        phone: "Telefoonnummer",
        address: "Adres van het pand",
        addressError: "Vul het adres van het pand in.",
        type: "Type pand",
        typePlaceholder: "Maak een keuze",
        typeError: "Kies een type pand.",
        types: [
          { value: "individual", label: "Verhuurd appartement" },
          { value: "single", label: "Eengezinswoning" },
          { value: "building", label: "Appartementencomplex" },
          { value: "mixed", label: "Gemengd gebruik" },
          { value: "portfolio", label: "Meerdere panden of portefeuille" },
        ],
        units: "Aantal verhuureenheden",
        info: "Iets anders dat we moeten weten",
        submit: "Verstuur pandgegevens",
        sending: "Versturen…",
        note: "Uw gegevens worden vertrouwelijk behandeld. Er is geen verplichting om te verkopen.",
        statusInvalid: "Controleer de gemarkeerde velden en probeer het opnieuw.",
        statusError: `Uw gegevens konden niet worden verzonden. Probeer het opnieuw of bel ${site.phone}.`,
      },
    },
  },

  privacy: {
    meta: {
      title: "Privacy | Huurbaken",
      description:
        "Hoe Huurbaken de persoonsgegevens die u ons stuurt verzamelt, gebruikt en beschermt.",
    },
    eyebrow: "Privacy",
    title: "Hoe we met uw gegevens omgaan.",
    updated: "Laatst bijgewerkt 1 december 2026",
    navLabel: "Op deze pagina",
    sections: [
      {
        id: "collect",
        title: "Wat we verzamelen",
        paragraphs: [
          "Wanneer u ons een adres of het contactformulier stuurt, verzamelen we uw naam, e-mailadres, telefoonnummer als u dat geeft, het adres van het pand en elke tekst die u schrijft. We verzamelen geen gegevens die u niet hebt gestuurd.",
        ],
      },
      {
        id: "why",
        title: "Waarom we het gebruiken",
        paragraphs: [
          "We gebruiken deze gegevens alleen om contact met u op te nemen over het pand waarover u ons hebt benaderd, en om een bod voor te bereiden als u daarom vraagt. We verkopen ze niet en delen ze niet met derden voor marketing.",
        ],
      },
      {
        id: "keep",
        title: "Hoe lang we het bewaren",
        paragraphs: [
          "We bewaren uw gegevens zolang er over een verkoop wordt gesproken, en daarna voor de periode die de wet vereist. Daarna verwijderen we ze.",
        ],
      },
      {
        id: "rights",
        title: "Uw rechten",
        paragraphs: [
          "U kunt ons vragen welke gegevens we van u hebben, ze laten corrigeren of laten verwijderen. Op grond van de AVG kunt u ook een klacht indienen bij de Autoriteit Persoonsgegevens.",
        ],
      },
      {
        id: "contact",
        title: "Contact",
        paragraphs: [
          "Bel ons tijdens kantooruren of stuur uw vraag via het contactformulier. We reageren binnen twee werkdagen.",
        ],
      },
    ],
  },

  terms: {
    meta: {
      title: "Voorwaarden | Huurbaken",
      description:
        "De voorwaarden voor het gebruik van de website van Huurbaken en het aanvragen van een bod.",
    },
    eyebrow: "Voorwaarden",
    title: "Gebruiksvoorwaarden.",
    updated: "Laatst bijgewerkt 1 december 2026",
    navLabel: "Op deze pagina",
    sections: [
      {
        id: "site",
        title: "Gebruik van deze site",
        paragraphs: [
          "Deze website geeft algemene informatie over hoe we werken. Controleer de details bij ons voordat u er een beslissing op baseert.",
        ],
      },
      {
        id: "offers",
        title: "Biedingen",
        paragraphs: [
          "Een bod van Huurbaken is niet bindend voor u totdat u een contract tekent. U kunt een bod op elk moment vóór ondertekening afwijzen, op de manier die in het bod staat beschreven.",
        ],
      },
      {
        id: "limits",
        title: "Beperkingen",
        paragraphs: [
          "We zijn zorgvuldig met de informatie die we publiceren, maar garanderen niet dat die volledig of actueel is. We zijn niet aansprakelijk voor verlies door beslissingen die uitsluitend op deze website zijn gebaseerd.",
        ],
      },
      {
        id: "law",
        title: "Toepasselijk recht",
        paragraphs: [
          "Op deze voorwaarden is Nederlands recht van toepassing. Geschillen worden voorgelegd aan de Nederlandse rechter.",
        ],
      },
    ],
  },

  thankYou: {
    meta: {
      title: "Dank u | Huurbaken",
      description: "Dank u. We bellen u binnen twee werkdagen.",
      noindex: true,
    },
    title: "Dank u. We hebben uw gegevens.",
    lede: "Een vaste persoon belt u binnen twee werkdagen. Er is geen verplichting om te verkopen en in deze fase wordt niets ondertekend.",
    steps: [
      {
        title: "We bellen u",
        text: "Binnen twee werkdagen, om het adres, de huurovereenkomst en een dag voor het bezoek te bevestigen die u en uw huurders schikt.",
      },
      {
        title: "Eén bezoek aan het pand",
        text: "We stemmen de tijd vooraf met de huurders af en betreden geen woning zonder hun akkoord.",
      },
      {
        title: "Een schriftelijk bod",
        text: "Elk bedrag erachter, en de datum waarop het verloopt. U beslist wanneer u er klaar voor bent, niet eerder.",
      },
    ],
    links: [
      { label: "Lees hoe het proces werkt", href: "/process" },
      { label: "Bekijk hoe een bod is opgebouwd", href: "/pricing" },
      { label: "Terug naar home", href: "/" },
    ],
  },

  notFound: {
    meta: {
      title: "Pagina niet gevonden | Huurbaken",
      description: "Deze pagina bestaat niet.",
      noindex: true,
    },
    eyebrow: "Fout 404",
    title: "Dit adres staat niet op onze kaart.",
    lede: "De link is misschien verouderd, of het adres bevat een typefout. Deze pagina’s zoeken de meeste mensen.",
    directoryLabel: "Voorgestelde pagina’s",
    links: [
      { label: "Het proces", small: "Drie fasen", href: "/process" },
      { label: "Wat wij kopen", small: "Vier soorten vastgoed", href: "/what-we-buy" },
      { label: "Prijzen", small: "Hoe een bod is opgebouwd", href: "/pricing" },
      { label: "Vraag een bod aan", small: "Twee werkdagen", href: "/contact" },
    ],
    image: {
      src: "/images/street-dusk.jpg",
      alt: "Een grachtenstraat in de schemering met verlichte ramen in bakstenen huizen",
    },
  },
};
