export const TRADITIONS = [
  { id: 'smartha-south', label: 'South Indian Vedic (Sanskrit / Tamil / Telugu / Kannada)' },
  { id: 'north-vedic', label: 'North Indian Vedic (Sanskrit / Hindi)' },
  { id: 'maharashtra-guruji', label: 'Maharashtra Smartha / Rigvedi (Sanskrit / Marathi)' },
  { id: 'bengali-purohit', label: 'Bengali Smriti Tradition (Sanskrit / Bengali)' },
  { id: 'gujarati-shastri', label: 'Gujarati Yajurvedi (Sanskrit / Gujarati)' }
];

export const MUHURAT_SLOTS = [
  { id: 'brahma', label: 'Early Morning Muhurat', window: '6:30 AM – 9:00 AM', note: 'Ideal for Homams, Rudrabhishekam & Griha Pravesha' },
  { id: 'forenoon', label: 'Abhijit / Forenoon Muhurat', window: '9:30 AM – 12:00 PM', note: 'Auspicious for Satyanarayana, Lakshmi & Family Poojas' },
  { id: 'pradosh', label: 'Evening Pradosh Muhurat', window: '5:00 PM – 7:30 PM', note: 'Suited for Satyanarayana Katha, Lakshmi & Devi Poojas' }
];

export const POOJAS = [
  {
    id: 'satyanarayana',
    name: 'Sri Satyanarayana Swamy Pooja',
    sanskritName: 'श्री सत्यनारायण स्वामी व्रतम्',
    deity: 'Vishnu',
    category: 'Prosperity',
    occasions: ['Prosperity', 'New Home', 'Family Milestone'],
    tagline: 'Gratitude, truthfulness, and family harmony through the sacred five-chapter Katha.',
    duration: '2 – 2.5 Hours',
    priests: '1 Vedic Pandit',
    baseDakshina: 2500,
    samagriFee: 950,
    image: './assets/images/pooja-kalash-lakshmi.jpg',
    auspiciousDays: ['Purnima (Full Moon)', 'Ekadashi', 'Sankranti', 'Thursday & Saturday'],
    scripturalSources: [
      'Skanda Purana — Reva Khanda (Chapters 1–5)',
      'Narada Samhita — Grihastha Vrata Vidhi',
      'Vishnu Sahasranama & Purusha Suktam'
    ],
    historicalFacts: {
      originEra: 'Puranic & Medieval Bhakti Era (codified c. 6th–14th Century CE)',
      summary: 'Narrated by Suta Puranika to Sage Shaunaka and 88,000 sages in the Naimisharanya forest, the Satyanarayana Vrata was revealed by Lord Vishnu to Sage Narada as a compassionate household path for inner peace and material steadiness in Kali Yuga.',
      evolution: 'Historically, this ritual bridged formal temple liturgy and everyday family life. Unlike grand Vedic yajnas requiring multiple ritviks and specialized fire altars, Satyanarayana Pooja could be performed inside any home with a simple Kalash, banana stem canopy, and heartfelt gathering of neighbors and relatives.',
      culturalHighlights: [
        'In Bengal, Maharashtra, and coastal regions, medieval devotional poets popularized the Katha in vernacular verse alongside Sanskrit shlokas, emphasizing honesty in livelihood and keeping sacred vows.',
        'The five Katha parables—featuring a humble Brahmin of Kashi, a woodcutter, King Ulkamukha, merchant Sadhu Vaishya, and King Tungadhwaja—teach humility across every social station.',
        'Traditionally concludes with Sapada Bhakshya (sooji halwa prasadam prepared with equal quarter-measures of wheat/semolina, ghee, milk, and sugar).'
      ]
    },
    significance: 'Invokes Lord Satyanarayana (Vishnu as the embodiment of Eternal Truth) to express gratitude for milestones, seek harmony before or after a move, and cultivate integrity in family and work.',
    ritualSteps: [
      { title: 'Sankalpam & Ganapathi Dhyanam', detail: 'Invocation of Ganesha to clear obstacles and declaration of the family’s Gotra, Nakshatra, and sacred intent.' },
      { title: 'Purna Kalasha & Navagraha Sthapana', detail: 'Consecration of the brass Kalash with holy water, mango leaves, and coconut alongside planetary offerings.' },
      { title: 'Shodashopachara Pooja', detail: 'Sixteen classical offerings—lamp, incense, tulsi, flowers, and naivedyam—accompanied by Purusha Suktam.' },
      { title: 'Five-Chapter Satyanarayana Katha', detail: 'Recitation and storytelling of the five sacred episodes celebrating faith, gratitude, and truthfulness.' },
      { title: 'Maha Mangala Aarti & Prasadam', detail: 'Camphor lamp offering, Vedic Ashirvadam, and sharing of Sapada Bhakshya prasadam with all guests.' }
    ],
    samagri: {
      byPriest: ['Panchamrita & Sacred Kalash Threads', 'Navadhanya & Betel Nuts', 'Kumkum, Haldi, Chandan & Akshata', 'Camphor, Agarbatti, Ghee Wicks & Panchapatra'],
      byHome: ['1 Brass/Copper Kalash & 2 Oil Lamps', 'Banana Leaf or Wooden Chowki with Yellow Cloth', 'Fresh Fruits, Mango Leaves, Tulsi & Garland', 'Warm Sooji Halwa (Sapada Bhakshya) Prasadam']
    }
  },
  {
    id: 'griha-pravesha',
    name: 'Griha Pravesha & Vastu Shanti',
    sanskritName: 'गृह प्रवेश एवं वास्तु शान्ति',
    deity: 'Vastu',
    category: 'New Home',
    occasions: ['New Home', 'Renovation', 'Purification'],
    tagline: 'Purifying a new home with Rigvedic Vastoshpati hymns, Vastu mandala, and overflowing milk.',
    duration: '3 – 3.5 Hours',
    priests: '2 Vedic Pandits',
    baseDakshina: 4500,
    samagriFee: 1650,
    image: './assets/images/hero-altar.jpg',
    auspiciousDays: ['Uttarayana (Magha, Phalguna, Vaishakha, Jyeshtha)', 'Rohini, Mrigashira, Uttaraphalguni, Anuradha Nakshatras'],
    scripturalSources: [
      'Rigveda (Mandala 7, Hymns 54–55 to Vastoshpati)',
      'Matsya Purana (Chapters 252–270 — Vastu Vidya)',
      'Brihat Samhita of Varahamihira (6th Century CE)'
    ],
    historicalFacts: {
      originEra: 'Vedic Origins (c. 1500 BCE) & Classical Shilpa Codification (5th–11th Century CE)',
      summary: 'The invocation of Vastoshpati ("Guardian Spirit of the Dwelling") appears in the Rigveda, asking the abode to remain free from affliction, luminous, and welcoming to guests and cattle.',
      evolution: 'During the Gupta and medieval architectural renaissance, texts like the Matsya Purana, Brihat Samhita, and Mayamata integrated sacred geometry—the Vastu Purusha Mandala of 64 or 81 squares—with domestic consecration rites so builders and homeowners honor the earth disturbed during construction.',
      culturalHighlights: [
        'Classical manuals classify home entry into three types: Apoorva (brand-new home), Sapoorva (re-entering after prolonged travel), and Dwandwa (returning after major renovation).',
        'Before crossing the threshold, a mango-leaf Torana is hung and turmeric-kumkum footprints or Swastika motifs are drawn at the doorway.',
        'Boiling fresh milk in an earthen or brass vessel until it gently overflows (Ksheerabhishekam / Paal Kaachal) is an ancient agrarian emblem of unbroken nourishment.'
      ]
    },
    significance: 'Harmonizes the five elements (Pancha Mahabhutas) within a newly built or purchased residence, thanking the earth and welcoming peaceful energy before moving in.',
    ritualSteps: [
      { title: 'Dwara Pooja & Threshold Entry', detail: 'Honoring the main entrance with mango leaves, turmeric, coconut breaking, and entering right foot first carrying the Kalash.' },
      { title: 'Ganapathi & Punyahavachanam', detail: 'Water purification chanting Vedic Pavamana mantras sprinkled throughout every room.' },
      { title: 'Vastu Purusha Mandala & Navagraha Homam', detail: 'Installing the Vastu mandala and offering sacred ahutis into the Homa Kund for directional balance.' },
      { title: 'Ksheera-Pakam (Boiling Milk)', detail: 'Simmering milk in the new kitchen hearth until it brims over, symbolizing abundance.' },
      { title: 'Purnahuti & Raksha Bandhan', detail: 'Final silk-wrapped coconut offering into the sacred fire and elders’ blessings.' }
    ],
    samagri: {
      byPriest: ['Homa Kund, Mango Wood & Sacred Samidha', 'Navagraha & Vastu Mandala Grains', 'Pure Cow Ghee, Havan Samagri & Purnahuti Silk', 'Panchagavya & Kalash Thread'],
      byHome: ['New Vessel for Boiling Milk + 1L Fresh Milk', 'Mango Leaf Torana & Flower Garlands for Main Door', '2 Copper/Brass Kalashes & 2 Lamps', 'Coconuts, Bananas, Betel Leaves & Sweets']
    }
  },
  {
    id: 'ganapathi-homam',
    name: 'Maha Ganapathi Homam',
    sanskritName: 'महा गणपति होमम्',
    deity: 'Ganesha',
    category: 'New Venture',
    occasions: ['New Venture', 'New Home', 'Prosperity', 'Education'],
    tagline: 'Vedic fire ritual invoking Prathama Pujya Ganesha for auspicious beginnings and clarity.',
    duration: '2 – 2.5 Hours',
    priests: '1–2 Vedic Pandits',
    baseDakshina: 3100,
    samagriFee: 1200,
    image: './assets/images/pooja-ganesha.jpg',
    auspiciousDays: ['Sankashti & Vinayaka Chaturthi', 'Shravana & Hasta Nakshatra', 'Wednesdays & Fridays'],
    scripturalSources: [
      'Ganapati Atharvashirsha (Atharvaveda Upanishad)',
      'Rigveda 2.23.1 (Gananam Tva Ganapatim)',
      'Mudgala Purana & Ganesha Purana'
    ],
    historicalFacts: {
      originEra: 'Vedic Brahmanaspati Hymns to Classical Ganapatya Tradition (c. 4th–10th Century CE)',
      summary: 'The opening mantra "Gananam Tva Ganapatim Havamahe" traces to the Rigveda’s hymn to Brahmanaspati, the lord of sacred speech and cosmic hosts. Over centuries, Ganesha emerged as Vighnaharta—remover of inner and outer obstacles.',
      evolution: 'Adi Shankaracharya’s Panchayatana Puja system (c. 8th century CE) cemented Ganesha as Prathama Pujya—the first deity honored before any Vedic sacrifice, marriage, or scholarly endeavor. The Ganapati Atharvashirsha became a cornerstone Upanishadic chant across Smartha households.',
      culturalHighlights: [
        'Ashta Dravya (eight auspicious substances)—sugarcane, coconut, banana, modak, puffed rice, sesame, jaggery, and honey—are offered into the fire 108 or 1,008 times.',
        '21 pairs of fresh Durva (Bermuda grass) are offered; Ayurvedic and Puranic sources note Durva’s cooling property as symbolic of calm, unwavering intellect.',
        'Traditionally performed at dawn before launching a business, academic milestone, or major family transition.'
      ]
    },
    significance: 'Dissolves mental hesitation and practical hurdles while anchoring new ventures, studies, or domestic chapters in steady wisdom (Buddhi) and auspicious momentum (Siddhi).',
    ritualSteps: [
      { title: 'Kalasha & Ganesha Avahanam', detail: 'Chanting Ganapati Atharvashirsha while invoking Ganesha into a turmeric idol or brass murti.' },
      { title: 'Agni Mukham (Sacred Fire Lighting)', detail: 'Kindling the Homa Kund with camphor and mango twigs, inviting Agni as divine messenger.' },
      { title: 'Moola Mantra & Ashta Dravya Ahuti', detail: '108+ sacred fire offerings of modak, sugarcane, sesame, and ghee with Vedic mantras.' },
      { title: 'Purnahuti & Vasordhara', detail: 'Concluding full offering of dry coconut, silk cloth, and unbroken stream of ghee.' },
      { title: 'Aarti & Vibhuti / Raksha', detail: 'Blessing the family with sacred homa ash (raksha) and modak prasadam.' }
    ],
    samagri: {
      byPriest: ['Copper Homa Kund & Mango Samidha', 'Ashta Dravya Dry Mix & Pure Cow Ghee', 'Darbha Grass, Pavitram & Kumkum', 'Purnahuti Silk & Navadhanya'],
      byHome: ['Fresh Durva Grass (21 blades) & Red Hibiscus', '6–11 Modaks or Laddoos & Bananas', '2 Coconuts & Betel Leaves', 'Brass Ganesha Idol / Photo & Diya']
    }
  },
  {
    id: 'lakshmi-kubera',
    name: 'Sri Lakshmi Kubera Pooja',
    sanskritName: 'श्री लक्ष्मी कुबेर पूजा',
    deity: 'Devi',
    category: 'Prosperity',
    occasions: ['Prosperity', 'New Venture', 'Festivals'],
    tagline: 'Rigvedic Sri Suktam and Kubera worship for ethical wealth, stewardship, and abundance.',
    duration: '2 Hours',
    priests: '1 Vedic Pandit',
    baseDakshina: 2800,
    samagriFee: 1100,
    image: './assets/images/pooja-kalash-lakshmi.jpg',
    auspiciousDays: ['Fridays', 'Purnima', 'Akshaya Tritiya', 'Dhanteras & Deepavali'],
    scripturalSources: [
      'Sri Suktam (Rigveda Khila Sukta)',
      'Kanakadhara Stotram (Adi Shankaracharya, c. 8th Century CE)',
      'Padma Purana & Vishnu Purana'
    ],
    historicalFacts: {
      originEra: 'Late Vedic Sri Suktam Era through Medieval Temple & Merchant Guilds',
      summary: 'The Sri Suktam—fifteen radiant Rigvedic verses invoking Sri-Lakshmi as lotus-dwelling, gold-hued, and fragrant with earth’s fertility—is among the oldest surviving hymns linking material prosperity to generosity and righteousness.',
      evolution: 'In South Indian Chola and Vijayanagara traditions as well as North Indian merchant communities, Lakshmi was paired with Kubera (Lord of the North and Custodian of Cosmic Treasures) so wealth is not merely earned, but wisely safeguarded and shared.',
      culturalHighlights: [
        'Adi Shankaracharya’s Kanakadhara Stotram is linked by historical legend to a poor household in Kalady (Kerala) that offered a single dried gooseberry (amla) in pure devotion.',
        'Ritual offerings often include lotus seeds (Kamal Gatta), yellow cowrie shells (once maritime currency across the Indian Ocean), and turmeric roots.',
        'Lotus rangolis (Ashtadala Padma) drawn with rice flour invite auspiciousness onto the altar.'
      ]
    },
    significance: 'Cultivates gratitude, financial clarity, and Dharma-aligned abundance for households, entrepreneurs, and seasonal transitions such as Dhanteras or Akshaya Tritiya.',
    ritualSteps: [
      { title: 'Ashtadala Padma Mandala & Kalash', detail: 'Drawing the eight-petaled lotus diagram and consecrating the Lakshmi-Kubera Kalash.' },
      { title: 'Kubera Dikpala Pooja', detail: 'Honoring Lord Kubera facing North with coins, yellow flowers, and Kubera Ashtottaram.' },
      { title: 'Sri Suktam Parayanam & Archana', detail: 'Chanting all 16 Rigvedic verses of Sri Suktam with lotus, kumkum, or tulsi offerings.' },
      { title: 'Kanakadhara Stotram & Coin Blessing', detail: 'Reciting Kanakadhara hymns while consecrating silver/gold coins kept in the family altar.' },
      { title: 'Karpoora Aarti & Payasam Naivedyam', detail: 'Offering milk payasam or saffron sweets and distributing blessed akshata.' }
    ],
    samagri: {
      byPriest: ['Lakshmi-Kubera Yantra / Coins Setup', 'Kamal Gatta, Cowries & Gomati Chakra', 'Kumkum, Haldi, Saffron & Sandalwood', 'Rosewater, Camphor & Incense'],
      byHome: ['Fresh Pink/White Lotus or Marigold Flowers', 'Silver/Gold Coins or Jewelry for Blessing', 'Bowl of Sweet Payasam or Kheer', '2 Brass Oil Lamps & Coconut']
    }
  },
  {
    id: 'rudrabhishekam',
    name: 'Sri Rudrabhishekam',
    sanskritName: 'श्री रुद्राभिषेकम्',
    deity: 'Shiva',
    category: 'Peace & Health',
    occasions: ['Peace & Health', 'Family Milestone', 'Purification'],
    tagline: 'Continuous sacred pouring over the Shiva Lingam to the ancient Yajurvedic Sri Rudram.',
    duration: '2 – 2.5 Hours',
    priests: '1–2 Vedic Pandits',
    baseDakshina: 3200,
    samagriFee: 900,
    image: './assets/images/pooja-shiva-rudra.jpg',
    auspiciousDays: ['Mondays (Somavara)', 'Pradosham (13th Lunar Day)', 'Maha Shivaratri', 'Shravana Month'],
    scripturalSources: [
      'Sri Rudram — Krishna Yajurveda (Taittiriya Samhita 4.5 & 4.7)',
      'Shiva Purana — Vidyeshvara Samhita',
      'Rudrashtadhyayi (Shukla Yajurveda)'
    ],
    historicalFacts: {
      originEra: 'Early 1st Millennium BCE (Krishna Yajurveda Liturgical Tradition)',
      summary: 'Chanted uninterruptedly for nearly three millennia, Sri Rudram comprises Namakam (11 anuvakas saluting the Divine in all beings—rivers, forests, potters, healers, and storms) and Chamakam (praying for health, harmony, and spiritual fulfillment).',
      evolution: 'Temple inscriptions from the Pallava and Chola dynasties record endowments specifically for daily Rudrabhisheka. Over time, Shaiva and Smartha families brought this deeply meditative abhisheka home using a portable Narmadeshwara or Sphatika Lingam.',
      culturalHighlights: [
        'Each liquid poured during Ekadasha Rudra (11 cycles)—milk, curd, ghee, honey, sugarcane juice, sandalwood water, tender coconut—carries a classical restorative intention.',
        'Bilva (wood-apple) leaves with three leaflets symbolize the balance of Will (Ichha), Knowledge (Jnana), and Action (Kriya).',
        'A suspended copper Dhara Patra allows water to drip steadily, mirroring uninterrupted contemplative focus.'
      ]
    },
    significance: 'Promotes emotional stillness, physical vitality, and release from anxiety or prolonged obstacles through the soothing resonance of Yajurvedic chanting.',
    ritualSteps: [
      { title: 'Shiva Panchakshari & Sankalpam', detail: 'Purifying the space and taking Sankalpa for family health, peace, and spiritual steadiness.' },
      { title: 'Mahanyasa & Kalasha Sthapana', detail: 'Vedic nyasa invoking cosmic forces into the elements before beginning the Abhisheka.' },
      { title: 'Panchamrita & Dravya Abhishekam', detail: 'Sequential sacred bathing of the Lingam with milk, yogurt, honey, tender coconut, and sandal water during Sri Rudram.' },
      { title: 'Bilva Archana & Bhasma Alankaram', detail: 'Adorning the Shiva Lingam with sacred vibhuti, rudraksha, and 108 Bilva leaves.' },
      { title: 'Maha Aarti & Rudra Prasadam', detail: 'Offering white flowers, camphor flame, and distributing sanctified Panchamrita.' }
    ],
    samagri: {
      byPriest: ['Abhisheka Copper Tray & Vibhuti', 'Rudraksha, Chandan & Ashtagandha', 'Camphor, Agarbatti & Darbha', 'Sacred Thread & Kalash Items'],
      byHome: ['Shiva Lingam (or Narmadeshwara provided on request)', 'Fresh Milk, Curd, Honey, Tender Coconut Water', 'Fresh Bilva Leaves & White Flowers', 'Fruits & Simple Dry-Fruit Naivedyam']
    }
  },
  {
    id: 'navagraha-shanti',
    name: 'Navagraha Shanti Pooja',
    sanskritName: 'नवग्रह शान्ति पूजा',
    deity: 'Navagraha',
    category: 'Peace & Health',
    occasions: ['Peace & Health', 'New Venture', 'Family Milestone'],
    tagline: 'Harmonizing the nine celestial forces with Vedic mantras, nine grains, and sacred fire.',
    duration: '2.5 – 3 Hours',
    priests: '2 Vedic Pandits',
    baseDakshina: 3800,
    samagriFee: 1450,
    image: './assets/images/pooja-shiva-rudra.jpg',
    auspiciousDays: ['Saturdays & Sundays', 'Amavasya / Transit Days', 'Based on Janma Nakshatra'],
    scripturalSources: [
      'Yajnavalkya Smriti — Graha Shanti Prakarana',
      'Matsya Purana & Atharvaveda Shanti Suktas',
      'Navagraha Stotram (attributed to Sage Vyasa)'
    ],
    historicalFacts: {
      originEra: 'Early Astronomical & Smriti Period (c. 2nd Century BCE – 5th Century CE)',
      summary: 'Ancient Indian Jyotisha viewed the nine Grahas—Surya, Chandra, Mangala, Budha, Brihaspati, Shukra, Shani, Rahu, and Ketu—not as arbitrary fates, but as luminous indicators of Karma and seasonal rhythm.',
      evolution: 'The Yajnavalkya Smriti codified the precise household mandala for Navagraha Shanti, assigning each planet a cardinal direction, colored silk square, specific grain (Navadhanya), and medicinal wood twig (Samidha) for the sacred fire.',
      culturalHighlights: [
        'Nine specific botanical twigs—Arka, Palasha, Khadira, Apamarga, Ashwattha, Audumbara, Shami, Durva, and Kusha—are offered to balance each planetary energy.',
        'Nine whole grains (wheat, paddy, toor, moong, chickpea, white hyacinth bean, black sesame, urad, and horse gram) are arranged and later donated in charity (Dana) to support community welfare.',
        'Often performed ahead of weddings, housewarmings, or major career transitions.'
      ]
    },
    significance: 'Brings balanced composure during challenging planetary periods (Dashas or Saturn/Rahu transits) while encouraging charity, patience, and self-reflection.',
    ritualSteps: [
      { title: 'Ganapathi & Navagraha Mandala Setup', detail: 'Arranging the 3×3 directional altar with nine colored cloths and Navadhanya heaps.' },
      { title: 'Adhidevata & Pratyadhidevata Pooja', detail: 'Honoring the nine planetary deities along with their presiding Vedic deities.' },
      { title: 'Navagraha Japa & Samidha Homam', detail: 'Chanting Vyasa’s Navagraha Suktas and offering nine sacred twigs dipped in ghee into the fire.' },
      { title: 'Purnahuti & Navadhanya Dana Sankalpa', detail: 'Concluding the fire ritual and consecrating grains meant for charitable giving.' },
      { title: 'Shanti Path & Aarti', detail: 'Vedic peace chants for household harmony and elder blessings.' }
    ],
    samagri: {
      byPriest: ['9 Colored Cloth Pieces & Navadhanya Kit', '9 Sacred Samidha Twigs & Homa Kund', 'Pure Cow Ghee, Sesame & Havan Mix', 'Navagraha Yantra & Kalash Supplies'],
      byHome: ['Mixed Assorted Flowers (Red, White, Yellow)', 'Fruits, Coconuts & Betel Leaves', '2 Brass Lamps & 1 Brass Kalash', 'Small Bag of Rice / Donations for Dana']
    }
  },
  {
    id: 'saraswati-vidyarambham',
    name: 'Saraswati Pooja & Vidyarambham',
    sanskritName: 'सरस्वती पूजा एवं विद्यारम्भम्',
    deity: 'Devi',
    category: 'Education',
    occasions: ['Education', 'Family Milestone', 'Festivals'],
    tagline: 'Celebrating sacred learning, music, and a child’s auspicious first writing on rice grains.',
    duration: '1.5 – 2 Hours',
    priests: '1 Vedic Pandit',
    baseDakshina: 2200,
    samagriFee: 750,
    image: './assets/images/pooja-kalash-lakshmi.jpg',
    auspiciousDays: ['Vasant Panchami', 'Vijayadashami (Dussehra)', 'Thursdays & Wednesdays', 'Moola Nakshatra'],
    scripturalSources: [
      'Rigveda (Saraswati Sukta 6.61 & 10.17)',
      'Grihya Sutras — Vidyarambha Samskara',
      'Devi Mahatmyam (Markandeya Purana)'
    ],
    historicalFacts: {
      originEra: 'Early Rigvedic River & Speech Hymns to Classical Samskara Tradition',
      summary: 'In the Rigveda, Saraswati is revered simultaneously as the sacred river cradling early scholarship and as Vach—the luminous Goddess of eloquent speech, poetic insight, and discernment.',
      evolution: 'Classical Grihya Sutras institutionalized Vidyarambham (or Aksharabhyasam) as a core childhood rite of passage around age three to five. Across Kerala, Tamil Nadu, Bengal, and North India, books, pens, and musical instruments are rested at her altar on Vasant Panchami and Vijayadashami.',
      culturalHighlights: [
        'During Vidyarambham, the child’s finger is gently guided by a parent or guru to trace "Om Hari Sri Ganapataye Namah" in a brass platter of raw rice.',
        'White garments, white flowers, and saffron-hued sandalwood reflect clarity of mind (Sattva Guna) free from confusion.',
        'Artists, musicians, engineers, and students alike perform this pooja before exams or new creative endeavors.'
      ]
    },
    significance: 'Blesses students, young children beginning school, and creative practitioners with curiosity, focus, eloquence, and lifelong love of learning.',
    ritualSteps: [
      { title: 'Ganapathi & Guru Vandana', detail: 'Honoring Ganesha and the lineage of teachers before invoking Goddess Saraswati.' },
      { title: 'Pustaka & Vadya Pooja', detail: 'Placing books, notebooks, laptops, or musical instruments neatly before the altar.' },
      { title: 'Saraswati Ashtottaram & Medha Suktam', detail: 'Chanting Vedic Medha Suktam for sharp memory, comprehension, and calm speech.' },
      { title: 'Aksharabhyasam (First Letters on Rice)', detail: 'Guiding young children to write their first auspicious invocation in raw rice grains.' },
      { title: 'Aarti & Honey-Ghee Prasadam', detail: 'Offering saffron sweets and blessings for academic and artistic growth.' }
    ],
    samagri: {
      byPriest: ['Saraswati Yantra / Photo Support', 'White Sandalwood, Kumkum & Haldi', 'Camphor, Wicks & Sacred Thread', 'Turmeric Pieces & Akshata'],
      byHome: ['Brass Plate with Raw Rice (for Vidyarambham)', 'Books, Pen, Slate or Musical Instrument', 'White & Yellow Flowers + Fruits', 'Small Spoon of Honey & Sweet Prasadam']
    }
  },
  {
    id: 'ayushya-homam',
    name: 'Ayushya Homam',
    sanskritName: 'आयुष्य होमम्',
    deity: 'Ganesha',
    category: 'Family Milestone',
    occasions: ['Family Milestone', 'Peace & Health'],
    tagline: 'Ancient Grihya Sutra fire blessing for a child’s birthday, vitality, and longevity milestones.',
    duration: '2 Hours',
    priests: '1–2 Vedic Pandits',
    baseDakshina: 2900,
    samagriFee: 1100,
    image: './assets/images/pooja-ganesha.jpg',
    auspiciousDays: ['Annual Janma Nakshatra (Lunar Birthday)', '1st Birthday (Abda Poorti)', '60th / 70th / 80th Milestones'],
    scripturalSources: [
      'Bodhayana Grihya Sutra (Ayushya Homam Vidhi)',
      'Atharvaveda — Ayushya Suktam',
      'Rigveda 7.59.12 (Maha Mrityunjaya Mantra)'
    ],
    historicalFacts: {
      originEra: 'Sutra Period (c. 800 – 400 BCE)',
      summary: 'Recorded in the Bodhayana and Apastamba Grihya Sutras, Ayushya Homam is one of the oldest personal birthday observances in Hindu family life—marking the lunar birthday (Janma Nakshatra) with gratitude rather than mere festivity.',
      evolution: 'While first performed on a baby’s first annual Nakshatra (Abda Poorti), the same Vedic framework expands into milestone celebrations like Shashtiabdapoorthi (60th year) and Sahasra Chandra Darshanam (80+ years, having beheld a thousand full moons).',
      culturalHighlights: [
        'Invokes the Sapta Chiranjeevis (seven symbols of enduring resilience, including Markandeya, Hanuman, and Vyasa) alongside the Ashtadikpalas.',
        'Warm Charu (cooked rice bathed in pure cow ghee) and black sesame seeds are offered into the sacred fire to nourish Prana.',
        'Concludes with elders showering turmeric-tinted rice (Akshata Ashirvadam) over the celebrant’s head.'
      ]
    },
    significance: 'Celebrates a child’s first year or a loved one’s milestone birthday with Vedic prayers for resilience, inner joy, long life, and protective grace.',
    ritualSteps: [
      { title: 'Janma Nakshatra Sankalpam', detail: 'Chanting the celebrant’s exact birth star, Rashi, and family lineage.' },
      { title: 'Ganapathi & Punyahavachanam', detail: 'Sacred water sanctification and invocation of Ganesha and family Kuladevata.' },
      { title: 'Ayushya Suktam & Mrityunjaya Homam', detail: 'Offering ghee, Charu rice, and black sesame into the Homa fire for vitality.' },
      { title: 'Purnahuti & Raksha Tilakam', detail: 'Applying protective homa bhasma on the forehead and tying the sacred wrist thread.' },
      { title: 'Elders’ Ashirvadam & Sweet Payasam', detail: 'Blessing the birthday celebrant with Akshata and festive family meal.' }
    ],
    samagri: {
      byPriest: ['Homa Kund, Samidha & Pure Ghee', 'Black Sesame, Durva & Raksha Thread', 'Kalash Items, Haldi & Kumkum', 'Purnahuti Coconut & Silk Cloth'],
      byHome: ['Freshly Cooked White Rice (Charu) & Ghee', 'New Traditional Attire for Celebrant', 'Flower Garlands, Fruits & Sweet Payasam', '2 Brass Lamps & 1 Kalash']
    }
  }
];
