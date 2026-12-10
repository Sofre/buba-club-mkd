export type EventItem = {
  id: string
  title: string
  date: string
  location: string
  description: string
  details: string
  translations?: {
    mkd: Omit<EventItem, 'id' | 'date' | 'translations'>
  }
}

export const getLocalizedEvent = (event: EventItem, language: 'eng' | 'mkd'): EventItem =>
  language === 'mkd' && event.translations
    ? { ...event, ...event.translations.mkd }
    : event

export const events: EventItem[] = [
  {
    id: 'novosobir2026',
    title: 'New Years Eve Gathering 2026/27',
    date: '2026-12-20T20:00:00',
    location: 'Lounge Bar "Bis", Skopje, Municipality of Karpos',
    description: 'Join us at Lounge Bar Bis for a night of good vibes, great company, laughter, and a little VW magic.',
    details: 'REGISTRATION VIA MOBILE PHONE, WHATSAPP OR VIBER IS OPEN UNTIL DECEMBER 15 ( +389 71 592 066 ). Lounge Bar Bis is opposite of the  City General Hospital "8th September',
    translations: {
      mkd: {
        title: 'Новогодишен Собир 2026/27',
        location: 'Ресторан "Бис", Скопје, Општина Карпош',
        description: 'Придружете ни се во барот „Ел Президанте“ на вечер исполнета со позитивна енергија, одлично друштво, смеа и малку VW магија!',
        details: 'ПРИЈАВУВАЊЕ ПРЕКУ МОБИЛЕН ТЕЛЕФОН, WHATSAPP ИЛИ VIBER Е ОТВОРЕНО ДО 15 ДЕКЕМВРИ (+389 71 592 066). Ресторанот Бис се наога спроти "8ми Септември',
      },
    },
  },


  {
    id:'clubaniv2027',
    title:'Beetle Club Macedonia – Celebrating 17 Years ',
    date:'2027-04-17',
    location:'To be announced',
    description:'',
    details:'givenn time is not true',
    translations:{
      mkd:{
        title:'Буба Клуб Македонија – Прославува 17 години',
        location:'Ќе биде дополнително објавено,',
        description:'дадено време е неточно',
        details:''
    }


  },
}
 
]
