import { propertyPath } from '@/data/property-slugs'
import { site } from '@/data/site'

export const en = {
  nav: {
    mainLabel: 'Main',
    mobileLabel: 'Mobile',
    footerLabel: 'Footer',
    brandHome: 'Huurbaken, home',
    brandTop: 'Huurbaken, back to top',
    skip: 'Skip to content',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    languageLabel: 'Language',
    links: [
      { href: '/process', label: 'How it works' },
      { href: '/what-we-buy', label: 'What we buy' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/tenants', label: 'Your tenants' },
      { href: '/about', label: 'About' },
      { href: '/faq', label: 'Questions' },
    ],
    cta: 'Tell us about your property',
  },

  footer: {
    title: site.name,
    sub: 'We buy rented homes and buildings directly from their owners in the Netherlands.',
    cta: 'Tell us about your property',
    contactTitle: 'Contact',
    exploreTitle: 'Explore',
    companyTitle: 'Company',
    legalTitle: 'Legal',
    about: 'About',
    privacy: 'Privacy',
    terms: 'Terms',
    copyright: `© ${site.copyrightYear} Huurbaken. All rights reserved.`,
    disclaimer:
      'Fictional company. Names, addresses and registration numbers are test data.',
  },

  common: {
    testData: 'Test data',
    readMore: 'Read what we look at',
    cta: 'Tell us about your property',
    replyTime: 'Within two working days',
    optional: '(optional)',
  },

  home: {
    meta: {
      title:
        'Huurbaken | Sell your rented property. Your tenants keep their home.',
      description:
        'Huurbaken buys rented houses and apartment buildings directly from their owners in the Netherlands. No viewings, no agent, and the tenancy continues. Fictional test company.',
    },
    hero: {
      eyebrow: 'For owners of rented property in the Netherlands',
      title: 'Sell your rented property. Your tenants keep their home.',
      lede: 'Huurbaken buys rented houses and apartment buildings directly from their owners. No viewings, no agent, and no search for a new buyer. The tenancy continues, and we assess every property on its own terms.',
      trust: ['Direct buyer', 'No agent fee', 'No obligation to sell'],
      hint: 'We reply within two working days.',
      cta: 'Tell us about your property',
      image: {
        src: '/images/hero-street-overcast.jpg',
        alt: 'A row of brick townhouses with stepped gables on a wet street under an overcast sky',
      },
    },
    why: {
      eyebrow: 'Why owners sell to us',
      title: 'Selling directly changes what you handle.',
      lede: 'With an agent, you manage viewings, negotiation and the search for a buyer. With us, the sale is one conversation with one person.',
      items: [
        {
          k: 'We are the buyer',
          v: 'You deal with the company that buys the property. No agent sits between you, and there is no agent fee.',
        },
        {
          k: 'Your tenants stay',
          v: 'The tenancy continues with the new owner. You do not need to arrange viewings or end a lease early.',
        },
        {
          k: 'One contact',
          v: 'A named person handles the sale from the first call to the signing.',
        },
        {
          k: 'No obligation',
          v: 'Sending your details commits you to nothing. You receive a written offer and decide whether to accept it.',
        },
      ],
    },
    how: {
      eyebrow: 'How it works',
      title: 'Three steps, and a decision at each one.',
      steps: [
        {
          title: 'Share the property',
          text: 'Send the address and a phone number. If you have the lease and the current rent, include them. We reply within two working days.',
        },
        {
          title: 'Receive an assessment',
          text: 'We visit the building once, at a time agreed with you and your tenants. You receive a written assessment with each figure explained.',
        },
        {
          title: 'Decide when you are ready',
          text: 'Accept, ask for changes or decline. If you accept, a notary prepares the transfer.',
        },
      ],
      image: {
        src: '/images/step-2-inspection.jpg',
        alt: 'A person seen from behind looking at a brick facade',
      },
    },
    buy: {
      eyebrow: 'What we buy',
      title: 'Individual flats, houses and whole buildings.',
      items: [
        {
          title: 'Individual rented apartments',
          text: 'A flat in a building shared with other owners. We read the owners’ association minutes before we make an offer.',
          href: propertyPath('apartment-buildings'),
        },
        {
          title: 'Single-family rental homes',
          text: 'A house let to one household. The lease passes to us unchanged.',
          href: propertyPath('single-houses'),
        },
        {
          title: 'Apartment buildings',
          text: 'A whole building, or your share of one. We review the shared costs and planned maintenance.',
          href: propertyPath('apartment-buildings'),
        },
        {
          title: 'Multiple properties and portfolios',
          text: 'Several addresses in one offer, each itemised so you can compare them.',
          href: propertyPath('portfolios'),
        },
      ],
      image: {
        src: '/images/buy-apartments.jpg',
        alt: 'A mid-century brick apartment block with balconies',
      },
    },
    tenants: {
      eyebrow: 'Your tenants',
      title: 'Your tenants keep their home.',
      lede: 'In the Netherlands, a buyer of a let property takes over the existing tenancy. The rent, the term and the tenant’s rights continue as they were. Each sale is assessed on its own terms, and we confirm the tenancy position in writing before you sign.',
      pairs: [
        {
          title: 'What stays the same',
          items: [
            'The lease and its term',
            'The current rent, within the lease terms',
            'The contact for repairs',
          ],
        },
        {
          title: 'What we agree with you',
          items: [
            'How and when the tenants hear about the sale',
            'Which contact details the tenants receive',
            'The date the transfer takes effect',
          ],
        },
      ],
      image: {
        src: '/images/owner-tenant-interior.jpg',
        alt: 'A lived-in living room with an armchair beside a window',
      },
    },
    offer: {
      eyebrow: 'How we price',
      title: 'A clear offer. Nothing hidden.',
      lede: 'Every offer is built from the same four parts. Each part is explained in writing, so you can check the figure yourself or take it to your own adviser.',
      items: [
        {
          k: 'Property valuation',
          v: 'Recent comparable sales of let property in the same area, with their dates.',
        },
        {
          k: 'Rental income and tenancy',
          v: 'The rent collected now, the lease terms, and how the rent compares with the regulated maximum.',
        },
        {
          k: 'Property condition',
          v: 'One survey in person. Each repair is a costed line, with photographs.',
        },
        {
          k: 'Transaction costs and terms',
          v: 'Notary and registry costs, the expiry date of the offer, and the expected transfer date.',
        },
      ],
    },
    case: {
      eyebrow: 'Illustrative case',
      title: 'A two-flat building, assessed.',
      tag: 'Test data, not a real transaction',
      rows: [
        {
          dt: 'Property',
          dd: 'Two flats in one building, ground and first floor, both let.',
        },
        {
          dt: 'Assessment',
          dd: 'One visit. Repairs costed line by line. Rents compared with the lease terms.',
        },
        {
          dt: 'Offer',
          dd: 'Written, nine days after the visit, with each line explained.',
        },
        {
          dt: 'Outcome',
          dd: 'Signed at the notary on the date the offer stated.',
        },
      ],
      note: 'A fictional example to show how an assessment is laid out.',
      image: {
        src: '/images/testimonial-front-door.jpg',
        alt: 'Close view of a worn dark green front door with a brass letterbox',
      },
    },
    team: {
      eyebrow: 'Who is behind Huurbaken',
      title: 'The people you speak to.',
      lede: 'Two people handle every property from the first call to the signing. They are the people who answer your questions.',
      company: [
        { dt: 'Company', dd: 'Huurbaken B.V.', test: true },
        { dt: 'Registration', dd: 'KvK 00000000', test: true },
        {
          dt: 'Office',
          dd: 'Example street 00, 1000 AA Amsterdam, Netherlands',
          test: true,
        },
      ],
      people: [
        {
          initials: 'MJ',
          name: 'Mark Jansen',
          role: 'Acquisitions manager',
          text: 'Mark reviews every property personally and is your contact from the first call to the signing.',
        },
        {
          initials: 'SV',
          name: 'Sanne de Vries',
          role: 'Lease and tenancy specialist',
          text: 'Sanne checks each tenancy and explains its position to you, and to the tenants where that is needed.',
        },
      ],
    },
    faq: {
      eyebrow: 'Questions',
      title: 'What owners ask first.',
      items: [
        {
          q: 'Can I sell my property with tenants living in it?',
          a: 'Yes. That is what we are set up for. The tenancy continues, and we agree with you how and when the tenants hear about the sale.',
        },
        {
          q: 'Does Huurbaken buy individual apartments?',
          a: 'Yes, including flats in buildings shared with other owners. We review the owners’ association before we make an offer.',
        },
        {
          q: 'Do you purchase entire rental buildings?',
          a: 'Yes. We buy whole buildings and portfolios, and each one is assessed individually.',
        },
        {
          q: 'How is the property valued?',
          a: 'From recent comparable sales, the rental income and lease terms, and the condition found at our visit. Each factor is shown in the offer.',
        },
        {
          q: 'Do I need to pay anything to receive an offer?',
          a: 'No. There is no fee for the assessment or the offer. Notary and registry costs appear as a line in the offer.',
        },
        {
          q: 'How long does the process take?',
          a: 'We reply within two working days. The visit date is agreed with you and your tenants. The offer states its expiry date and the expected transfer date.',
        },
        {
          q: 'Is my enquiry confidential?',
          a: 'Yes. We use your details only to contact you about the property. We do not share them for marketing or with other buyers.',
        },
        {
          q: 'Am I committed to selling after I contact you?',
          a: 'No. Sending your details commits you to nothing. You receive a written offer and can decline it, ask for changes, or take time to compare.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Tell us about the property.',
      lede: 'A short introduction is enough. We call you to ask the rest.',
      facts: [
        { label: 'Phone', value: site.phone, href: site.phoneHref, test: true },
        { label: 'Email', value: site.email, href: site.emailHref, test: true },
        { label: 'Reply time', value: 'Within two working days' },
      ],
      form: {
        title: 'Property details',
        intro:
          'The address and property type are enough to start. The lease and the current rent help, but can follow later.',
        name: 'Your name',
        nameError: 'Enter your name.',
        email: 'Email address',
        emailError: 'Enter a valid email address.',
        phone: 'Phone number',
        address: 'Property address',
        addressError: 'Enter the address of the property.',
        type: 'Property type',
        typePlaceholder: 'Choose one',
        typeError: 'Choose a property type.',
        types: [
          { value: 'individual', label: 'Individual rented apartment' },
          { value: 'single', label: 'Single-family rental home' },
          { value: 'building', label: 'Apartment building' },
          { value: 'mixed', label: 'Mixed-use property' },
          { value: 'portfolio', label: 'Multiple properties or portfolio' },
        ],
        units: 'Number of rental units',
        info: 'Anything else we should know',
        submit: 'Send property details',
        sending: 'Sending…',
        note: 'Your information is treated confidentially. There is no obligation to sell.',
        statusInvalid: 'Check the highlighted fields and try again.',
        statusError: `Your details could not be sent. Please try again, or call ${site.phone}.`,
      },
    },
  },

  about: {
    meta: {
      title: 'About | Huurbaken',
      description:
        'Huurbaken buys rented homes and buildings directly from their owners in the Netherlands.',
    },
    hero: {
      eyebrow: 'About',
      title: 'We buy the building, and keep its tenants where they are.',
      lede: 'Huurbaken buys rented homes and apartment buildings directly from their owners in the Netherlands. One named person handles the sale from the first call to the signing.',
    },
    band: {
      src: '/images/street-dusk.jpg',
      alt: 'A canal street at dusk with lit windows in brick houses',
    },
    intro: {
      eyebrow: 'Who we are',
      title: 'A buyer, not an agent.',
      lede: 'We are not a broker and we do not list property. We buy it for ourselves, which is why there is no agent fee and no search for a new buyer.',
      items: [
        {
          k: 'Who we work for',
          v: 'Owners of let property who want a clear sale, without viewings or a search for a new tenant. That includes the owner of one flat who needs the money, and the owner of a building who no longer wants to manage it.',
        },
        {
          k: 'How we work',
          v: 'One named person handles the sale from the first call to the signing. They visit the building, write the offer, and answer the questions that come after it.',
        },
        {
          k: 'What we will not do',
          v: 'We will not arrange viewings of a home that is let. We will not list the property on a portal, and we will not change a lease because a sale is under way.',
        },
      ],
    },
    principles: {
      eyebrow: 'How we work',
      title: 'Four things we hold to.',
      items: [
        {
          n: '01',
          title: 'Every figure is shown',
          text: 'Each offer lists its lines and their reasons, so the total is never a surprise.',
        },
        {
          n: '02',
          title: 'Tenants hear it from us, or from you',
          text: 'Nobody in the building learns about the sale from a stranger.',
        },
        {
          n: '03',
          title: 'The offer does not rush you',
          text: 'It states its expiry date, and it does not change in the final days to pressure a decision.',
        },
        {
          n: '04',
          title: 'We say when we do not know',
          text: 'If the visit raises a question we cannot answer yet, the offer says so, and states what would settle it.',
        },
      ],
    },
    cta: {
      title: 'Tell us about the property. We reply within two working days.',
      button: 'Tell us about your property',
    },
  },

  process: {
    meta: {
      title: 'Process | Huurbaken',
      description:
        'Three stages from the first message to a written offer. You decide at each one.',
    },
    hero: {
      eyebrow: 'How it works',
      title: 'Three stages, and a decision at each one.',
      lede: 'Nothing moves to the next stage until you have agreed to it. Each stage below shows what we do, and what is yours to decide.',
    },
    stages: {
      eyebrow: 'The stages',
      title: 'From the first message to the offer.',
      weDo: 'We do',
      youDecide: 'You decide',
      steps: [
        {
          title: 'Send the address',
          text: 'Use the form or call us. Send the lease and the current rent if you have them. If you do not, we will ask for them later, once you have decided to go ahead.',
          weDo: 'Reply within two working days, usually by phone first.',
          youDecide: 'Whether to go ahead, and when we visit.',
        },
        {
          title: 'One visit to the building',
          text: 'We visit once. We look at the condition of the building, the meters, the shared parts where they apply, and every repair that will need pricing. We agree the timing with the tenants beforehand.',
          weDo: 'Visit, photograph, and price each repair as its own line.',
          youDecide: 'Whether to ask questions about anything we found.',
        },
        {
          title: 'The offer, and your decision',
          text: 'You receive a written offer with every figure behind it, and the date it expires. You can accept, ask for changes, take time to compare with your own adviser, or decline.',
          weDo: 'Answer every question about the offer in writing.',
          youDecide:
            'Whether to sign. A notary handles the transfer after that.',
        },
      ],
      image: {
        src: '/images/step-1-desk.jpg',
        alt: 'A desk with an open notebook, a floor plan and a phone',
      },
    },
    decisions: {
      eyebrow: 'Your decision',
      title: 'Nothing happens without your agreement.',
      lede: 'A sale is a sequence of small decisions. We keep each one separate, so you always know where the process stands.',
      items: [
        {
          k: 'The visit',
          v: 'We agree the date with you and your tenants. We do not enter a home without their consent.',
        },
        {
          k: 'The offer',
          v: 'Every line is explained and the expiry date is printed on it. You can take it to your own adviser.',
        },
        {
          k: 'The signing',
          v: 'You decide whether to sign. A notary handles the transfer, and its costs are shown in the offer.',
        },
      ],
      image: {
        src: '/images/step-3-keys.jpg',
        alt: 'Two hands passing a set of keys across a table',
      },
    },
    cta: {
      title: 'Send the address. We reply within two working days.',
      button: 'Tell us about your property',
    },
  },

  whatWeBuy: {
    meta: {
      title: 'What we buy | Huurbaken',
      description:
        'We buy single houses, apartment buildings, mixed-use property and portfolios, directly from their owners.',
    },
    hero: {
      eyebrow: 'What we buy',
      title: 'From one let flat to a whole street.',
      lede: 'We buy rented property in the Netherlands from its owners. Choose the type closest to yours, and read what we look at for it.',
    },
    cards: [
      {
        n: '01',
        title: 'Single houses',
        text: 'One household, on a lease that carries over unchanged. The most common case, and the simplest to explain.',
        href: propertyPath('single-houses'),
        image: {
          src: '/images/buy-single.jpg',
          alt: 'A brick townhouse with a stepped gable',
        },
      },
      {
        n: '02',
        title: 'Apartment buildings',
        text: 'A whole building, or a share of one. The shared decisions and the maintenance fund come first.',
        href: propertyPath('apartment-buildings'),
        image: {
          src: '/images/buy-apartments.jpg',
          alt: 'A mid-century brick apartment block with balconies',
        },
      },
      {
        n: '03',
        title: 'Mixed-use',
        text: 'A shop or office below and flats above, each with its own lease and its own rules.',
        href: propertyPath('mixed-use'),
        image: {
          src: '/images/buy-mixed.jpg',
          alt: 'A brick building with a shopfront below and flats above',
        },
      },
      {
        n: '04',
        title: 'Portfolios',
        text: 'Several properties, one offer, and every address itemised so you can compare them.',
        href: propertyPath('portfolios'),
        image: {
          src: '/images/buy-portfolio.jpg',
          alt: 'A row of brick houses along a street',
        },
      },
    ],
    note: 'Not sure which type fits? Send the address. We will tell you which applies, and what we would need to see.',
    cta: {
      title: 'Tell us about the property. We reply within two working days.',
      button: 'Tell us about your property',
    },
  },

  detailPages: {
    singleHouses: {
      meta: {
        title: 'Single houses | Huurbaken',
        description:
          'We buy single houses with tenants in place, directly from their owners.',
      },
      hero: {
        eyebrow: 'What we buy · Single houses',
        title: 'Single houses, sold with the tenant still in place.',
        lede: 'Most houses we buy are let to one household, on a lease that carries over unchanged. This is what we look at, and what happens on the day of the visit.',
        facts: [
          {
            label: 'Typical case',
            value: 'One household, on an existing lease',
          },
          {
            label: 'The visit',
            value: 'One visit, arranged with the tenant in advance',
          },
          {
            label: 'The offer',
            value: 'Written, with every figure and an expiry date',
          },
          {
            label: 'Transfer',
            value: 'Handled by a notary, with the costs shown as a line',
          },
        ],
        image: {
          src: '/images/buy-single.jpg',
          alt: 'A brick townhouse with a stepped gable',
        },
      },
      checks: {
        eyebrow: 'What we check',
        title: 'Four things decide the offer.',
        items: [
          {
            title: 'Rent and the lease',
            text: 'We compare the current rent with the regulated maximum for the property, and read the lease for its term, its rent review and any special clauses. A rent above the limit appears as a line in the offer, not hidden in the total.',
          },
          {
            title: 'Structure and roof',
            text: 'The roof, the frame and the foundations decide most of the repair cost. We look at them from inside and outside, and note the age of the roof covering and any movement in the brickwork.',
          },
          {
            title: 'Damp and ventilation',
            text: 'Damp is the most common reason a repair estimate changes after a sale is agreed. We check the walls, windows, ventilation grilles and the bathroom, and we price what we see rather than guessing.',
          },
          {
            title: 'Heating and energy label',
            text: 'We record the heating system, its age and the energy label. We include the cost of any upgrade the building needs to stay lettable, shown as its own line.',
          },
        ],
      },
      story: {
        eyebrow: 'The visit and the offer',
        title: 'What happens on the day.',
        paragraphs: [
          'On the visit we arrange a time that suits the tenant. We do not enter the home without their agreement, and we explain what we will look at before we start.',
          'The written offer lists the rent, the repairs we found, and the costs of the transfer, each on its own line. It states when the offer expires. If something from the visit surprises you, ask us to explain it before you decide.',
          'The tenant keeps the lease. Repairs continue to go to the same contact, and we agree with you how the tenant is told about the sale.',
        ],
        image: {
          src: '/images/step-2-inspection.jpg',
          alt: 'A person seen from behind looking at a brick facade',
        },
      },
      cta: {
        title: 'Send the address. We reply within two working days.',
        button: 'Tell us about your property',
      },
    },
    apartmentBuildings: {
      meta: {
        title: 'Apartment buildings | Huurbaken',
        description:
          'We buy apartment buildings and individual rented flats directly from their owners, with the tenancies in place.',
      },
      hero: {
        eyebrow: 'What we buy · Apartment buildings',
        title: 'Whole buildings, or one flat, with the leases in place.',
        lede: 'We buy apartment buildings and individual rented flats from their owners. Before we make an offer, we read the owners’ association papers and look at the shared maintenance.',
        facts: [
          {
            label: 'Typical case',
            value: 'A whole building, or one flat in a shared building',
          },
          {
            label: 'The visit',
            value: 'One visit, including the shared parts where they apply',
          },
          {
            label: 'The offer',
            value: 'Itemised per unit, with the VvE position stated',
          },
          {
            label: 'Transfer',
            value: 'Handled by a notary, with the association handover',
          },
        ],
        image: {
          src: '/images/buy-apartments.jpg',
          alt: 'A mid-century brick apartment block with balconies',
        },
      },
      checks: {
        eyebrow: 'What we check',
        title: 'Four things decide the offer.',
        items: [
          {
            title: 'The owners’ association',
            text: 'We read the minutes and the budget of the owners’ association (VvE). Planned maintenance, reserves and open decisions are shown as their own lines in the offer.',
          },
          {
            title: 'Shared maintenance',
            text: 'The roof, the facade, the lifts and the communal areas are costed separately from the flats. We state which costs fall to the association and which fall to the owner.',
          },
          {
            title: 'Rent roll and service charges',
            text: 'We compare each rent with its lease and the regulated maximum, and separate the service charges from the rent. Every unit is listed on its own line.',
          },
          {
            title: 'Structure, lifts and fire safety',
            text: 'We record the age of the installation and the fire-safety measures. Anything the building needs to stay lettable is priced, not left as an estimate.',
          },
        ],
      },
      story: {
        eyebrow: 'The visit and the offer',
        title: 'The building, read as a whole.',
        paragraphs: [
          'We visit once. We look at the shared parts with the association’s papers in hand, and at each flat with the tenant’s agreement. We do not enter a home without their consent.',
          'The offer lists every unit, its rent, its lease terms and the repairs we found. Association costs and transfer costs are separate lines, so you can see which part of the total belongs to which decision.',
          'The tenants keep their leases. We agree with you how and when they hear about the sale, and which contact they receive for repairs.',
        ],
        image: {
          src: '/images/step-2-inspection.jpg',
          alt: 'A person seen from behind looking at a brick facade',
        },
      },
      cta: {
        title: 'Send the address. We reply within two working days.',
        button: 'Tell us about your property',
      },
    },
    mixedUse: {
      meta: {
        title: 'Mixed-use | Huurbaken',
        description:
          'We buy mixed-use buildings with shops or offices below and rented flats above, directly from their owners.',
      },
      hero: {
        eyebrow: 'What we buy · Mixed-use',
        title: 'A shop below, flats above, bought as one building.',
        lede: 'Mixed-use property carries more than one kind of lease and more than one set of rules. We buy the building as a whole and set out the position of each part in the offer.',
        facts: [
          {
            label: 'Typical case',
            value: 'A commercial ground floor with rented flats above',
          },
          {
            label: 'The visit',
            value: 'One visit, arranged with each tenant separately',
          },
          {
            label: 'The offer',
            value: 'Itemised by unit, with the permitted use stated',
          },
          {
            label: 'Transfer',
            value: 'Handled by a notary, with each lease checked',
          },
        ],
        image: {
          src: '/images/buy-mixed.jpg',
          alt: 'A brick building with a shopfront below and flats above',
        },
      },
      checks: {
        eyebrow: 'What we check',
        title: 'Four things decide the offer.',
        items: [
          {
            title: 'Zoning and permitted use',
            text: 'We check what the building is allowed to be used for. A commercial unit that cannot continue its current use is a different proposition, and the offer says so.',
          },
          {
            title: 'Separate leases',
            text: 'Each lease is read on its own terms: its rent, its review date, its notice period and the rights attached to it. Nothing is averaged across the building.',
          },
          {
            title: 'Fire safety and access',
            text: 'A shared entrance and a commercial kitchen change what the building needs. We record the fire-safety measures and price any upgrade as a line of its own.',
          },
          {
            title: 'Valuation by part',
            text: 'The commercial space and the flats are valued separately. The offer shows both, so you can see how the total is built rather than accepting a single figure.',
          },
        ],
      },
      story: {
        eyebrow: 'The visit and the offer',
        title: 'One address, several conversations.',
        paragraphs: [
          'We arrange the visit separately with each tenant. We do not enter a commercial unit or a home without the tenant’s agreement, and we explain what we will look at before we start.',
          'The offer separates the commercial space from the flats, and separates each lease from the structure of the building. Repairs, transfer costs and any change of use are listed as their own lines.',
          'The existing leases continue. We agree with you how each tenant hears about the sale, and which contact takes over repairs after the signing.',
        ],
        image: {
          src: '/images/step-2-inspection.jpg',
          alt: 'A person seen from behind looking at a brick facade',
        },
      },
      cta: {
        title: 'Send the address. We reply within two working days.',
        button: 'Tell us about your property',
      },
    },
    portfolios: {
      meta: {
        title: 'Portfolios | Huurbaken',
        description:
          'We buy portfolios of rented property, with one offer and every address itemised.',
      },
      hero: {
        eyebrow: 'What we buy · Portfolios',
        title: 'Several addresses, one sale, every figure itemised.',
        lede: 'If you own more than one rented property, we can buy them together. Each address keeps its own valuation, its own repairs and its own lease position inside the offer.',
        facts: [
          {
            label: 'Typical case',
            value: 'Two to twenty rented properties, in one or more towns',
          },
          {
            label: 'The visit',
            value: 'One visit per address, arranged with each tenant',
          },
          {
            label: 'The offer',
            value: 'One document, itemised per address',
          },
          {
            label: 'Transfer',
            value: 'Handled by a notary, and it can be phased',
          },
        ],
        image: {
          src: '/images/buy-portfolio.jpg',
          alt: 'A row of brick houses along a street',
        },
      },
      checks: {
        eyebrow: 'What we check',
        title: 'Four things decide the offer.',
        items: [
          {
            title: 'One offer per address',
            text: 'Each property has its own valuation, repairs and lease position. You can accept the portfolio as a whole or discuss it address by address without guessing which line belongs where.',
          },
          {
            title: 'Condition across the portfolio',
            text: 'We visit every address and cost the repairs for each one. A well-kept house does not carry the repair bill of a neglected one in the same offer.',
          },
          {
            title: 'Lease consistency',
            text: 'We compare the leases with each other and with the regulated rules. Differences in rent, term and review dates are shown, not smoothed into an average.',
          },
          {
            title: 'Timing and phasing',
            text: 'Not every portfolio transfers on one day. If a phased handover suits you better, the offer states the order and the date for each address.',
          },
        ],
      },
      story: {
        eyebrow: 'The visit and the offer',
        title: 'The portfolio, read address by address.',
        paragraphs: [
          'We visit every property once, at a time agreed with its tenant. We do not enter a home without their agreement, and we explain what we will look at before we start.',
          'The offer arrives as one document with a section for each address. Rent, repairs, lease terms and transfer costs stay with their property, so the total is the sum of parts you can check.',
          'Every tenant keeps their lease. We agree with you the order in which addresses are handled and how each tenant hears about the sale.',
        ],
        image: {
          src: '/images/step-2-inspection.jpg',
          alt: 'A person seen from behind looking at a brick facade',
        },
      },
      cta: {
        title: 'Send the first address. We reply within two working days.',
        button: 'Tell us about your property',
      },
    },
  },

  pricing: {
    meta: {
      title: 'Pricing | Huurbaken',
      description:
        'Every Huurbaken offer lists the figures behind it, with the reasons next to each one.',
    },
    hero: {
      eyebrow: 'Pricing',
      title: 'Every offer is a statement you can check.',
      lede: 'Each line shows a figure and the reason for it. The offer figure follows from these lines, and nothing is added that is not shown.',
    },
    statement: {
      tag: 'Illustrative, one flat',
      lineLabel: 'Line',
      amountLabel: 'Amount',
      lines: [
        {
          label: 'Rent collected per year',
          note: 'From the rent roll, current tenancy',
          value: '€13,680',
        },
        {
          label: 'Repairs found at the visit',
          note: 'Costed item by item, with photos',
          value: '−€9,200',
        },
        {
          label: 'Notary and transfer costs',
          note: 'Split as stated in the offer',
          value: '−€2,850',
        },
        {
          label: 'Lease adjustment',
          note: 'Only if the rent is above the regulated maximum',
          value: '€0',
        },
      ],
      foot: 'The offer figure is stated in full in your offer. It is built only from the lines above.',
      caption: 'Illustrative figures for a single flat. This is not an offer.',
    },
    factors: {
      eyebrow: 'What goes into it',
      title: 'Four factors, each shown.',
      items: [
        {
          k: 'Rent roll',
          v: 'The rent collected now, and the rent the lease allows at its next review.',
        },
        {
          k: 'Condition',
          v: 'One survey, in person. Each repair is a costed line with photos, not a round deduction.',
        },
        {
          k: 'Lease terms',
          v: 'The type of lease, how long it runs, and how the rent compares with the regulated maximum.',
        },
        {
          k: 'Comparables',
          v: 'Recent sales of similar let property in the same area, listed with their dates.',
        },
      ],
      note: 'Taking it to your own adviser? Send them the offer. We answer their questions directly, and we do not ask you to decide on the same day.',
    },
    cta: {
      title: 'Request an offer. There is no fee and no obligation.',
      button: 'Tell us about your property',
    },
  },

  tenantsPage: {
    meta: {
      title: 'Your tenants | Huurbaken',
      description:
        'When Huurbaken buys a let property, the tenants keep their home and their lease.',
    },
    hero: {
      eyebrow: 'Your tenants',
      title: 'The tenant keeps the home and the lease.',
      lede: 'In the Netherlands, a buyer of a let property takes over the existing tenancy. The rent, the term and the tenant’s rights continue as they were. We confirm the tenancy position in writing before you sign.',
      image: {
        src: '/images/owner-tenant-interior.jpg',
        alt: 'A lived-in living room with an armchair beside a window',
      },
    },
    stages: {
      eyebrow: 'Before, during and after',
      title: 'What the sale means for them.',
      items: [
        {
          when: 'Before the sale',
          title: 'You tell them first, or we do, together',
          text: 'We agree with you how and when the tenants hear about the sale. We would rather they hear it from you, with us present or on the phone, than from a letter they did not expect.',
        },
        {
          when: 'At signing',
          title: 'The lease passes to us unchanged',
          text: 'Under Dutch law, a buyer of a let property takes over the existing lease. The rent, the term, and the tenant’s rights stay as they are.',
        },
        {
          when: 'After the sale',
          title: 'One named contact for the building',
          text: 'Repairs keep going to the same contact they use now. From the signing date, a named person at Huurbaken takes over the building, and answers the tenants’ calls.',
        },
      ],
    },
    callout: {
      eyebrow: 'What does not change',
      title: 'The rent, the lease and the tenant’s rights.',
      text: 'If we ever plan a change, you hear about it before you sign, not after. The tenant’s position is set out in the offer, so there is no version of the sale where they are left guessing.',
      items: [
        {
          k: 'The lease and its term',
          v: 'The existing agreement continues with us as the new owner, on the same terms.',
        },
        {
          k: 'The current rent',
          v: 'Within the lease terms and the regulated rules, the rent stays as it is at the transfer.',
        },
        {
          k: 'The contact for repairs',
          v: 'A named person takes over, and the tenant receives their details at the signing.',
        },
      ],
    },
    cta: {
      title: 'Tell us about the property and the tenancy.',
      button: 'Tell us about your property',
    },
  },

  faqPage: {
    meta: {
      title: 'Questions | Huurbaken',
      description:
        'Answers to the questions owners ask before selling a let property to Huurbaken.',
    },
    eyebrow: 'Questions',
    title: 'Questions we get most.',
    lede: 'If yours is not here, send it to us. We reply within two working days.',
    navLabel: 'Question groups',
    groups: [
      {
        id: 'money',
        title: 'Money',
        items: [
          {
            q: 'Do I pay any fees?',
            a: 'We charge no agent fee and nothing for the offer itself. Notary and land registry costs appear as a line in the offer, so you see them before you decide.',
          },
          {
            q: 'What is in the offer figure?',
            a: 'The offer is built from the rent roll, the repairs found at the visit, the lease terms, and the comparables. Each line is shown with its reason, so you can check the total yourself.',
          },
        ],
      },
      {
        id: 'process',
        title: 'The process',
        items: [
          {
            q: 'How fast will I hear back?',
            a: 'We reply within two working days, usually by phone first, then in writing. If we need more time for a question, we say so and give a date.',
          },
          {
            q: 'Do I have to show the flat?',
            a: 'We do not view let homes with prospective buyers. We visit the building once, at a time agreed with the tenants, and we do not enter a home without their agreement.',
          },
          {
            q: 'Am I obliged to accept the offer?',
            a: 'No. The offer stays open for the period written on it. You can ask for changes before then, take time to compare, or let it lapse.',
          },
        ],
      },
      {
        id: 'tenants',
        title: 'Tenants',
        items: [
          {
            q: 'What happens to my tenants?',
            a: 'The lease passes to us unchanged. Before you sign, we agree with you what the tenants are told, and when.',
          },
          {
            q: 'Can a tenant stop the sale?',
            a: 'A tenant cannot stop the sale of the property, but their rights under the lease continue unchanged after it.',
          },
        ],
      },
      {
        id: 'decisions',
        title: 'Decisions',
        items: [
          {
            q: 'Can I change my mind?',
            a: 'Until the sale is signed at the notary, you can withdraw. Your notary explains the exact point at which the sale becomes binding, and we include it in the offer.',
          },
          {
            q: 'Can I sell only part of a building?',
            a: 'Yes. We buy whole buildings and shares in them, and the offer shows exactly what is included.',
          },
        ],
      },
    ],
    cta: {
      title: 'Still have a question? Ask us directly.',
      button: 'Tell us about your property',
    },
  },

  contactPage: {
    meta: {
      title: 'Contact | Huurbaken',
      description:
        'Tell us about the property. We call you back within two working days.',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Tell us about the property.',
      lede: 'A short introduction is enough. We call you to ask the rest, and we reply within two working days.',
      facts: [
        { label: 'Phone', value: site.phone, href: site.phoneHref, test: true },
        { label: 'Email', value: site.email, href: site.emailHref, test: true },
        { label: 'Office hours', value: 'Weekdays, 9:00 to 17:00' },
        { label: 'Reply time', value: 'Within two working days' },
      ],
      form: {
        title: 'Property details',
        intro:
          'The address and property type are enough to start. The lease and the current rent help, but can follow later.',
        name: 'Your name',
        nameError: 'Enter your name.',
        email: 'Email address',
        emailError: 'Enter a valid email address.',
        phone: 'Phone number',
        address: 'Property address',
        addressError: 'Enter the address of the property.',
        type: 'Property type',
        typePlaceholder: 'Choose one',
        typeError: 'Choose a property type.',
        types: [
          { value: 'individual', label: 'Individual rented apartment' },
          { value: 'single', label: 'Single-family rental home' },
          { value: 'building', label: 'Apartment building' },
          { value: 'mixed', label: 'Mixed-use property' },
          { value: 'portfolio', label: 'Multiple properties or portfolio' },
        ],
        units: 'Number of rental units',
        info: 'Anything else we should know',
        submit: 'Send property details',
        sending: 'Sending…',
        note: 'Your information is treated confidentially. There is no obligation to sell.',
        statusInvalid: 'Check the highlighted fields and try again.',
        statusError: `Your details could not be sent. Please try again, or call ${site.phone}.`,
      },
    },
  },

  privacy: {
    meta: {
      title: 'Privacy | Huurbaken',
      description:
        'How Huurbaken collects, uses and protects the personal details you send us.',
    },
    eyebrow: 'Privacy',
    title: 'How we handle your details.',
    updated: 'Last updated 1 December 2026',
    navLabel: 'On this page',
    sections: [
      {
        id: 'collect',
        title: 'What we collect',
        paragraphs: [
          'When you send us an address or the contact form, we collect your name, email address, phone number if you give it, the property address, and any message you write. We do not collect details you have not sent us.',
        ],
      },
      {
        id: 'why',
        title: 'Why we use it',
        paragraphs: [
          'We use these details only to contact you about the property you asked us about, and to prepare an offer if you ask for one. We do not sell them, and we do not share them with third parties for marketing.',
        ],
      },
      {
        id: 'keep',
        title: 'How long we keep it',
        paragraphs: [
          'We keep your details for as long as a sale is being discussed, and then for the period the law requires. After that, we delete them.',
        ],
      },
      {
        id: 'rights',
        title: 'Your rights',
        paragraphs: [
          'You can ask us what we hold about you, ask us to correct it, or ask us to delete it. Under the GDPR you can also complain to the Dutch Data Protection Authority (Autoriteit Persoonsgegevens).',
        ],
      },
      {
        id: 'contact',
        title: 'Contact',
        paragraphs: [
          'For any privacy question, call us during office hours or send it through the contact form. We reply within two working days.',
        ],
      },
    ],
  },

  terms: {
    meta: {
      title: 'Terms | Huurbaken',
      description:
        'The terms for using the Huurbaken website and for requesting an offer.',
    },
    eyebrow: 'Terms',
    title: 'Terms of use.',
    updated: 'Last updated 1 December 2026',
    navLabel: 'On this page',
    sections: [
      {
        id: 'site',
        title: 'Using this site',
        paragraphs: [
          'This website gives general information about how we work. Check the details with us before you rely on them for a decision.',
        ],
      },
      {
        id: 'offers',
        title: 'Offers',
        paragraphs: [
          'An offer from Huurbaken is not binding on you until you sign a contract. You can decline an offer at any time before signing, in the way the offer describes.',
        ],
      },
      {
        id: 'limits',
        title: 'Limits',
        paragraphs: [
          'We take care over the information we publish, but we do not guarantee that it is complete or up to date. We are not liable for losses from decisions made on this website alone.',
        ],
      },
      {
        id: 'law',
        title: 'Governing law',
        paragraphs: [
          'These terms are governed by the law of the Netherlands. Disputes are heard by the Dutch courts.',
        ],
      },
    ],
  },

  thankYou: {
    meta: {
      title: 'Thank you | Huurbaken',
      description: 'Thank you. We will call you within two working days.',
      noindex: true,
    },
    title: 'Thank you. We have your details.',
    lede: 'A named person will call you within two working days. There is no obligation to sell, and nothing is signed at this stage.',
    steps: [
      {
        title: 'We call you',
        text: 'Within two working days, to confirm the address, the tenancy, and a day for the visit that suits you and your tenants.',
      },
      {
        title: 'One visit to the building',
        text: 'We agree the time with the tenants in advance and do not enter a home without their agreement.',
      },
      {
        title: 'A written offer',
        text: 'Every figure behind it, and the date it expires. You decide when you are ready, not before.',
      },
    ],
    links: [
      { label: 'Read how the process works', href: '/process' },
      { label: 'See how an offer is built', href: '/pricing' },
      { label: 'Back to home', href: '/' },
    ],
  },

  notFound: {
    meta: {
      title: 'Page not found | Huurbaken',
      description: 'This page does not exist.',
      noindex: true,
    },
    eyebrow: 'Error 404',
    title: 'This address is not on our map.',
    lede: 'The link may be out of date, or the address may contain a typo. These pages are the ones most people are looking for.',
    directoryLabel: 'Suggested pages',
    links: [
      { label: 'The process', small: 'Three stages', href: '/process' },
      {
        label: 'What we buy',
        small: 'Four property types',
        href: '/what-we-buy',
      },
      { label: 'Pricing', small: 'How an offer is built', href: '/pricing' },
      { label: 'Get an offer', small: 'Two working days', href: '/contact' },
    ],
    image: {
      src: '/images/street-dusk.jpg',
      alt: 'A canal street at dusk with lit windows in brick houses',
    },
  },
}
