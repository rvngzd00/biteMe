import {labels} from './index.js'

const sharedKeys = [
  'navMenu','navSpace','navVisit','order','subtitle','unknownAllergens','hours','source',
  'visit','demo','close','next','previous','noMatches',
]
const fromPack = code => Object.fromEntries(sharedKeys.map(key=>[key,labels[code][key]]))

export const copy = {
  lv: {
    ...fromPack('lv'), lang:'lv',skip:'Uz saturu',navigation:'Navigācija',toggle:'Izvēlne',
    language:'Valoda',city:'Rīga',country:'LATVIJA',type:'Grilmaizes',inside:'Kas iekšā?',back:'Atpakaļ',
    ingredients:'Sastāvdaļas',inspect:'Virzi lupu pār grilmaizi.',delivery:'Wolt piegāde',illustration:'MI ilustrācija',
    all:'Viss',categories:'Kategorijas',incomplete:'Norādītas tikai Wolt minētās sastāvdaļas.',map:'Skatīt kartē',
    days:['Pirmdien','Otrdien – ceturtdien','Piektdien – sestdien','Svētdien'],unknown:'Slēgts',
    demoShort:'Privāts koncepts',concept:'Neatkarīgs dizaina piedāvājums',
    venueHours:'Darba laiks uz vietas nav apstiprināts. Pirms apmeklējuma piezvani.',
    results:'Atrasti ēdieni un dzērieni',missing:'Foto nav pieejams',
    top:'Uz sākumu',menuTitle:'Ēdienkarte',preview:'Apskatīt grilmaizi',
    spaceTitle:'Ienāc BITE ME',design:'Interjers',render:'MI vizualizācija',zoomIn:'Tuvināt attēlu',zoomOut:'Attālināt attēlu',
    views:['Bārs','Pie ieejas','Detaļas'],
    descriptions:[
      'Bārs atrodas galvenajā zālē. Egles saplākšņa plauktus var pārkārtot, kad telpai vajadzīgs cits iekārtojums.',
      'Apaļajā priekštelpā gar sienu lokās violets sols. Vietās, kur vecā grīda nodilusi visvairāk, to sargā nerūsējošais tērauds.',
      'Edgars Spridzāns katru OPIECE gaismekli darinājis ar rokām. Zālē nav divu vienādu lampu.',
    ],
  },
  en: {
    ...fromPack('en'),lang:'en',skip:'Skip to content',navigation:'Navigation',toggle:'Menu',
    language:'Language',city:'Riga',country:'LATVIA',type:'Grilled sandwiches',inside:'What’s inside?',back:'Go back',
    ingredients:'Ingredients',inspect:'Move the lens over the sandwich.',delivery:'Wolt delivery',illustration:'AI illustration',
    all:'All',categories:'Categories',incomplete:'Only ingredients listed on Wolt are shown.',map:'View on map',
    days:['Monday','Tuesday – Thursday','Friday – Saturday','Sunday'],unknown:'Closed',
    demoShort:'Private concept',concept:'Independent design proposal',
    venueHours:'Venue hours are unconfirmed. Please call before visiting.',
    results:'Menu items found',missing:'Photo unavailable',
    top:'Back to top',menuTitle:'The menu',preview:'View sandwich',
    spaceTitle:'Inside BITE ME',design:'Interior design',render:'AI concept image',zoomIn:'Zoom in',zoomOut:'Zoom out',
    views:['The bar','The entrance','Details'],
    descriptions:[
      'The bar shares the main dining room. Modular spruce plywood shelves can be rearranged as the room changes.',
      'A purple bench follows the curve of the round entrance hall. Stainless steel protects the most worn patches of the original floor.',
      'Edgars Spridzāns made each OPIECE light by hand. No two lamps in the dining room are alike.',
    ],
  },
  ru: {
    lang:'ru',skip:'К содержанию',navigation:'Навигация',toggle:'Разделы',close:'Закрыть',
    language:'Язык',city:'Рига',country:'ЛАТВИЯ',type:'Сэндвичи',inside:'Что внутри?',back:'Назад',
    navMenu:'Меню',navSpace:'Интерьер',navVisit:'Контакты',order:'Заказать в Wolt',subtitle:'Горячие сэндвичи в Риге.',
    next:'Следующий сэндвич',previous:'Предыдущий сэндвич',source:'Цены на доставку от 15.12.2026',
    ingredients:'Состав',inspect:'Проведите лупой по сэндвичу.',delivery:'Доставка Wolt (EN)',illustration:'ИИ-иллюстрация',
    all:'Всё',categories:'Категории',incomplete:'Указаны только ингредиенты из меню Wolt.',map:'На карте',
    unknownAllergens:'Об аллергенах уточняйте в ресторане.',noMatches:'Ничего не найдено.',
    hours:'Часы доставки Wolt',visit:'Как нас найти',demo:'Частный дизайн-концепт · неофициальный сайт',
    days:['Понедельник','Вторник – четверг','Пятница – суббота','Воскресенье'],unknown:'Закрыто',
    demoShort:'Частный концепт',concept:'Независимый дизайн-проект',
    venueHours:'Часы работы ресторана не подтверждены. Перед визитом позвоните.',
    results:'Найдено блюд и напитков',missing:'Фото недоступно',
    top:'Наверх',menuTitle:'Меню',preview:'Посмотреть сэндвич',
    spaceTitle:'Внутри BITE ME',design:'Дизайн интерьера',render:'ИИ-визуализация',zoomIn:'Увеличить',zoomOut:'Уменьшить',
    views:['Бар','У входа','Детали'],
    descriptions:[
      'Бар находится в основном зале. Модульные полки из еловой фанеры легко переставить, когда нужно изменить пространство.',
      'Фиолетовая скамья повторяет изгиб круглого вестибюля. Самые потёртые участки старого пола закрыли нержавеющей сталью.',
      'Эдгарс Спридзанс вручную изготовил каждый светильник OPIECE. В зале нет двух одинаковых ламп.',
    ],
  },
}
