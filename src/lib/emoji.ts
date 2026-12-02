import type { ListType } from '@/types'

// Emoji shown when nothing in the item text matches.
const TYPE_FALLBACK: Record<ListType, string> = {
  grocery: '🛒',
  shopping: '🛍️',
  travel: '📍',
  reading: '📖',
  watching: '🎬',
  todo: '☑️',
  other: '📝',
}

// Multi-word phrases, checked before single words ("coffee beans" is coffee, not beans).
const PHRASES: Record<string, string> = {
  'coffee bean': '☕',
  'ice cream': '🍦',
  'olive oil': '🫒',
  'peanut butter': '🥜',
  'toilet paper': '🧻',
  'paper towel': '🧻',
  'sweet potato': '🍠',
  'hot dog': '🌭',
  'orange juice': '🧃',
  'apple juice': '🧃',
  'green tea': '🍵',
  'dish soap': '🧼',
  'hand soap': '🧼',
  'sun cream': '🧴',
  'phone charger': '🔌',
  'laptop charger': '🔌',
  'running shoe': '👟',
  'hotel booking': '🏨',
  'book hotel': '🏨',
  'book flight': '✈️',
  'book ticket': '🎫',
  'car rental': '🚗',
  'rent car': '🚗',
  'travel insurance': '🛡️',
  'sci fi': '🚀',
  'tv show': '📺',
}

const WORDS: Record<string, string> = {
  // fruit & veg
  apple: '🍎', banana: '🍌', orange: '🍊', lemon: '🍋', lime: '🍋', grape: '🍇', strawberry: '🍓',
  blueberry: '🫐', berry: '🫐', cherry: '🍒', peach: '🍑', pear: '🍐', mango: '🥭', pineapple: '🍍',
  watermelon: '🍉', melon: '🍈', kiwi: '🥝', avocado: '🥑', coconut: '🥥', tomato: '🍅',
  potato: '🥔', carrot: '🥕', corn: '🌽', pepper: '🫑', chili: '🌶️', cucumber: '🥒', broccoli: '🥦',
  lettuce: '🥬', salad: '🥗', spinach: '🥬', kale: '🥬', onion: '🧅', garlic: '🧄', mushroom: '🍄',
  eggplant: '🍆', pumpkin: '🎃', bean: '🫘', pea: '🫛', olive: '🫒', ginger: '🫚',
  // dairy, meat, pantry
  milk: '🥛', cheese: '🧀', butter: '🧈', egg: '🥚', yogurt: '🥛', yoghurt: '🥛', cream: '🥛',
  bread: '🍞', bagel: '🥯', croissant: '🥐', baguette: '🥖', toast: '🍞', pretzel: '🥨',
  pancake: '🥞', waffle: '🧇', rice: '🍚', pasta: '🍝', spaghetti: '🍝', noodle: '🍜', ramen: '🍜',
  pizza: '🍕', burger: '🍔', sandwich: '🥪', taco: '🌮', burrito: '🌯', sushi: '🍣', soup: '🍲',
  curry: '🍛', steak: '🥩', beef: '🥩', meat: '🥩', pork: '🥓', bacon: '🥓', chicken: '🍗',
  turkey: '🦃', ham: '🍖', sausage: '🌭', fish: '🐟', salmon: '🐟', tuna: '🐟', shrimp: '🍤',
  prawn: '🍤', crab: '🦀', lobster: '🦞', honey: '🍯', jam: '🍓', sugar: '🍬', salt: '🧂',
  flour: '🌾', oat: '🌾', cereal: '🥣', granola: '🥣', nut: '🥜', peanut: '🥜', almond: '🥜',
  chocolate: '🍫', candy: '🍬', cookie: '🍪', biscuit: '🍪', cake: '🍰', cupcake: '🧁', pie: '🥧',
  donut: '🍩', doughnut: '🍩', chip: '🥔', popcorn: '🍿', oil: '🫒', vinegar: '🫙', sauce: '🥫',
  ketchup: '🥫', can: '🥫', tofu: '🫘',
  // drinks
  water: '💧', juice: '🧃', soda: '🥤', cola: '🥤', coffee: '☕', espresso: '☕', latte: '☕',
  tea: '🍵', beer: '🍺', wine: '🍷', champagne: '🍾', whiskey: '🥃', vodka: '🍸', cocktail: '🍹',
  smoothie: '🥤',
  // household & personal care
  soap: '🧼', shampoo: '🧴', lotion: '🧴', toothpaste: '🪥', toothbrush: '🪥', razor: '🪒',
  sponge: '🧽', detergent: '🧺', laundry: '🧺', bleach: '🧴', broom: '🧹', trash: '🗑️', bin: '🗑️',
  bag: '🛍️', candle: '🕯️', battery: '🔋', bulb: '💡', lightbulb: '💡', tissue: '🧻',
  diaper: '👶', baby: '👶', dog: '🐶', cat: '🐱', pet: '🐾', plant: '🪴', flower: '💐', rose: '🌹',
  // shopping & gifts
  shirt: '👕', tshirt: '👕', dress: '👗', jeans: '👖', pant: '👖', jacket: '🧥', coat: '🧥',
  sweater: '🧶', hoodie: '🧥', sock: '🧦', shoe: '👟', sneaker: '👟', boot: '🥾', sandal: '🩴',
  hat: '🧢', cap: '🧢', scarf: '🧣', glove: '🧤', glass: '👓', sunglass: '🕶️', watch: '⌚',
  ring: '💍', necklace: '📿', purse: '👜', backpack: '🎒', wallet: '👛', umbrella: '☂️',
  gift: '🎁', present: '🎁', toy: '🧸', lego: '🧱', game: '🎮', console: '🎮', controller: '🎮',
  phone: '📱', iphone: '📱', laptop: '💻', computer: '💻', keyboard: '⌨️', mouse: '🖱️',
  monitor: '🖥️', tv: '📺', television: '📺', headphone: '🎧', earbud: '🎧', speaker: '🔊',
  camera: '📷', charger: '🔌', cable: '🔌', printer: '🖨️', lamp: '💡', chair: '🪑', desk: '🪑',
  table: '🪑', sofa: '🛋️', couch: '🛋️', bed: '🛏️', pillow: '🛏️', mattress: '🛏️', rug: '🧶',
  pan: '🍳', pot: '🍲', knife: '🔪', fork: '🍴', spoon: '🥄', plate: '🍽️', mug: '☕', cup: '☕',
  bottle: '🍼', drill: '🔧', hammer: '🔨', wrench: '🔧', tool: '🧰', paint: '🎨', brush: '🖌️',
  pen: '🖊️', pencil: '✏️', notebook: '📓', paper: '📄', tape: '📼', scissors: '✂️',
  bike: '🚲', bicycle: '🚲', helmet: '⛑️', ball: '⚽', racket: '🎾', yoga: '🧘', dumbbell: '🏋️',
  perfume: '🧴', makeup: '💄', lipstick: '💄', vitamin: '💊', medicine: '💊', pill: '💊',
  // travel
  passport: '🛂', visa: '🛂', ticket: '🎫', flight: '✈️', plane: '✈️', airport: '✈️', train: '🚆',
  bus: '🚌', taxi: '🚕', car: '🚗', ferry: '⛴️', cruise: '🚢', hotel: '🏨', hostel: '🏨',
  airbnb: '🏠', house: '🏠', luggage: '🧳', suitcase: '🧳', pack: '🧳', itinerary: '🗺️', map: '🗺️',
  tent: '⛺', camp: '⛺', hike: '🥾', beach: '🏖️', swim: '🏊', swimsuit: '🩱', sunscreen: '🧴',
  ski: '⛷️', snowboard: '🏂', museum: '🏛️', temple: '⛩️', castle: '🏰', mountain: '⛰️',
  island: '🏝️', lake: '🏞️', park: '🌳', zoo: '🦁', insurance: '🛡️', money: '💶', cash: '💵',
  currency: '💱', sim: '📶', adapter: '🔌', reservation: '📅', booking: '📅',
  japan: '🗾', tokyo: '🗼', kyoto: '⛩️', paris: '🗼', france: '🇫🇷', italy: '🇮🇹', rome: '🏛️',
  spain: '🇪🇸', barcelona: '🇪🇸', london: '🎡', england: '🇬🇧', uk: '🇬🇧', ireland: '🇮🇪',
  germany: '🇩🇪', berlin: '🇩🇪', greece: '🇬🇷', portugal: '🇵🇹', lisbon: '🇵🇹', mexico: '🇲🇽',
  canada: '🇨🇦', iceland: '🇮🇸', norway: '🇳🇴', sweden: '🇸🇪', thailand: '🇹🇭', bali: '🌴',
  india: '🇮🇳', china: '🇨🇳', korea: '🇰🇷', seoul: '🇰🇷', australia: '🇦🇺', sydney: '🇦🇺',
  brazil: '🇧🇷', peru: '🇵🇪', egypt: '🇪🇬', morocco: '🇲🇦', hawaii: '🌺', york: '🗽', nyc: '🗽',
  // reading & watching
  book: '📖', novel: '📖', ebook: '📱', magazine: '📰', newspaper: '📰', article: '📰', essay: '📝',
  poem: '📜', poetry: '📜', comic: '💥', manga: '📚', textbook: '📚', biography: '📚',
  audiobook: '🎧', podcast: '🎙️', movie: '🎬', film: '🎬', cinema: '🎬', show: '📺', series: '📺',
  episode: '📺', season: '📺', documentary: '🎞️', anime: '📺', cartoon: '📺', concert: '🎤',
  album: '💿', song: '🎵', music: '🎵', theatre: '🎭', theater: '🎭', musical: '🎭',
  // to-do
  email: '📧', call: '📞', meeting: '👥', appointment: '📅', dentist: '🦷', doctor: '🩺',
  gym: '🏋️', workout: '🏋️', run: '🏃', walk: '🚶', clean: '🧹', cook: '🍳', bill: '🧾',
  invoice: '🧾', tax: '🧾', pay: '💳', rent: '🏠', bank: '🏦', birthday: '🎂', party: '🎉',
  wedding: '💒', renew: '🔄', fix: '🔧', repair: '🔧', buy: '🛒', study: '📚', homework: '📚',
  exam: '📝', report: '📊', presentation: '📊', code: '💻', deploy: '🚀',
}

// "tomatoes" → tomato, "berries" → berry, "beans" → bean. Returns candidate base forms.
function singulars(word: string): string[] {
  const out = [word]
  if (word.endsWith('ies') && word.length > 4) out.push(word.slice(0, -3) + 'y')
  if (word.endsWith('es') && word.length > 3) out.push(word.slice(0, -2))
  if (word.endsWith('s') && word.length > 3) out.push(word.slice(0, -1))
  return out
}

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .split(/[^a-z]+/)
    .filter(Boolean)
}

/** Picks an emoji for an item from its text, falling back to one for the list type. */
export function emojiForItem(text: string, type: ListType): string {
  const tokens = tokenize(text)
  const forms = tokens.map(singulars)

  // Phrases: any adjacent pair of words.
  for (let i = 0; i < tokens.length - 1; i++) {
    for (const a of forms[i]) {
      for (const b of forms[i + 1]) {
        const hit = PHRASES[`${a} ${b}`]
        if (hit) return hit
      }
    }
  }

  // Single words, last word first: in English the final word is usually the thing ("oat milk" → milk).
  for (let i = forms.length - 1; i >= 0; i--) {
    for (const form of forms[i]) {
      const hit = WORDS[form]
      if (hit) return hit
    }
  }

  return TYPE_FALLBACK[type] ?? TYPE_FALLBACK.other
}
