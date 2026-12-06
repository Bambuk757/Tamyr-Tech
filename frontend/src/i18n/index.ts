export type Lang = 'ru' | 'ky'
export const LANGS: Lang[] = ['ru', 'ky']
const STORAGE_KEY = 'lang'

const ru = {
  // общее
  'common.loading': 'Загрузка…',
  'common.wentWrong': 'Что-то пошло не так',
  'common.noData': 'Нет данных',
  'common.loadFailed': 'Не удалось загрузить данные',
  'common.retry': 'Попробовать снова',
  'common.unknownDate': 'Дата неизвестна',
  'common.never': 'никогда',
  'common.unknown': 'неизвестно',
  'common.justNow': 'только что',
  'common.minAgo': '{n} мин назад',
  'common.hourAgo': '{n} ч назад',
  'common.dayAgo': '{n} д назад',
  'common.plant': 'Растение',
  'common.noDescription': 'Без описания',
  'common.noAiDescription': 'Нет описания от ИИ',
  'common.add': 'Добавить',
  'common.temperature': 'Температура',
  'common.airHumidity': 'Влажность воздуха',
  'common.soilMoisture': 'Влажность почвы',
  'common.noReadingsYet': 'Показаний пока нет',
  'common.noObsYet': 'Наблюдений пока нет',
  'common.noPlantsYet': 'Растений пока нет',
  'common.original': 'исходное',
  'plant.one': 'растение',
  'plant.few': 'растения',
  'plant.many': 'растений',

  // навигация и шапка
  'nav.home': 'Главная',
  'nav.plants': 'Растения',
  'nav.scan': 'ИИ-скан',
  'nav.timeline': 'Хроника',
  'nav.environment': 'Среда',
  'nav.aria': 'Главное меню',
  'auth.login': 'Войти',
  'auth.register': 'Регистрация',
  'auth.logout': 'Выйти',
  'auth.username': 'Логин',
  'auth.password': 'Пароль',
  'auth.hint': 'Войдите на каждом устройстве в один аккаунт, и растения с датчиками будут одинаковыми везде. Растения, добавленные в этом браузере до входа, перейдут в аккаунт.',
  'auth.toRegister': 'Нет аккаунта? Зарегистрироваться',
  'auth.toLogin': 'Уже есть аккаунт? Войти',
  'auth.guest': 'Гость',
  'nav.collapse': 'Свернуть меню',
  'nav.expand': 'Развернуть меню',
  'conn.checking': 'Проверка сервера…',
  'conn.online': 'Сервер подключён',
  'conn.offline': 'Сервер недоступен',
  'theme.toDark': 'Включить ночную тему',
  'theme.toLight': 'Включить светлую тему',
  'lang.label': 'Язык',
  'notFound': 'Страница не найдена',
  'placeholder.title': 'Эта страница ещё не готова',
  'placeholder.hint': 'Она будет сделана на следующем этапе.',

  // статусы
  'status.healthy': 'Здорово',
  'status.attention': 'Требует внимания',
  'status.critical': 'Критично',
  'status.unclear': 'Неясно',
  'status.none': 'Не проанализировано',
  'change.none': 'Без заметных изменений',
  'change.minor': 'Наблюдать',
  'change.notable': 'Нужен осмотр',
  'change.unclear': 'Неясно',
  'change.never': 'Не сравнивали',

  // ошибки API
  'api.cantConnect': 'Не удаётся связаться с сервером {url}. Он запущен?',
  'api.serverError': 'Сервер вернул ошибку {status} для {path}',

  // главная
  'dash.title': 'Главная',
  'dash.subtitle': 'Как дела у ваших растений прямо сейчас.',
  'dash.scanBtn': 'Сканировать растение',
  'dash.loading': 'Загружаем ваши растения…',
  'dash.added': '{word} добавлено',
  'dash.emptyHint': 'Добавьте первое растение, чтобы начать наблюдение.',
  'dash.goPlants': 'Перейти к растениям',
  'dash.sensorsTitle': 'Последние показания датчиков',
  'dash.sensorsOnline': 'Датчики на связи',
  'dash.sensorsOffline': 'Датчики не отвечают',
  'dash.noPlantsForSensors': 'Нет растений для показа датчиков',
  'dash.sensorsFailed': 'Не удалось загрузить датчики',
  'dash.stale': 'Устарело · ',
  'dash.recentTitle': 'Недавние наблюдения',
  'dash.recentHint': 'Отсканируйте растение, чтобы записать первое наблюдение.',
  'dash.openScan': 'Открыть ИИ-скан',

  // растения
  'plants.title': 'Растения',
  'plants.subtitle': 'Каждое растение имеет свой номер (ID) и свою историю наблюдений.',
  'plants.addTitle': 'Добавить растение',
  'plants.namePh': 'Название, например: Томат',
  'plants.nameAria': 'Название растения',
  'plants.speciesPh': 'Культура (необязательно)',
  'plants.speciesAria': 'Культура',
  'plants.locationPh': 'Место в теплице (необязательно)',
  'plants.locationAria': 'Расположение',
  'plants.loading': 'Загружаем растения…',
  'plants.emptyHint': 'Добавьте первое растение выше, затем сфотографируйте его на странице ИИ-скана.',
  'plants.lastPhotoAlt': 'Последнее фото: {name}',
  'plants.noPhoto': 'Фото пока нет',
  'plants.observation': 'Наблюдение: {time}',
  'plants.noObservations': 'Наблюдений нет',

  // профиль растения
  'profile.loading': 'Загружаем профиль…',
  'profile.addedOn': 'добавлено {date}',
  'profile.scan': 'Сканировать',
  'profile.timeline': 'Хроника и сравнение',
  'profile.deleteSpecies': 'Удалить тип',
  'profile.confirmDeleteSpecies': 'Удалить тип «{species}»?',
  'profile.deletePlant': 'Удалить растение',
  'profile.confirmDeletePlant': 'Удалить «{name}» вместе со всеми фото и историей? Вернуть будет нельзя.',
  'profile.conditions': 'Условия выращивания сейчас',
  'profile.lastAi': 'Последний результат ИИ · {date}',
  'profile.emptyHint': 'Сфотографируйте растение, и здесь появится первое наблюдение (исходное состояние).',
  'profile.history': 'История фотографий ({n})',
  'profile.photoFrom': 'Фото от {date}',

  // скан
  'scan.title': 'Сканирование с помощью ИИ',
  'scan.subtitle': 'Сфотографируйте лист крупным планом при хорошем освещении.',
  'scan.conditions': 'Условия в теплице сейчас',
  'scan.photoTitle': 'Фото растения',
  'scan.newPh': 'Новое растение, например: Томат',
  'scan.newAria': 'Название нового растения',
  'scan.addFirst': 'Сначала добавьте растение',
  'scan.takePhoto': 'Сфотографировать растение',
  'scan.retake': 'Переснять',
  'scan.gallery': 'Выбрать из галереи',
  'scan.selectedAlt': 'Выбранное фото',
  'scan.analyze': 'Анализировать',
  'scan.analyzing': 'Анализируем фото, это может занять до 30 секунд…',

  // результат анализа
  'obs.result': 'Результат',
  'obs.analyzedAlt': 'Проанализированное фото',
  'obs.plantGemini': 'Растение (Gemini):',
  'obs.speciesTitle': 'Определение вида (Pl@ntNet)',
  'obs.score': 'оценка {p}',
  'obs.visible': 'Что видно',
  'obs.concerns': 'Возможные причины',
  'obs.diseases': 'Возможные болезни и вредители (Pl@ntNet)',
  'obs.advice': 'Совет:',
  'obs.plantnetPartial': 'Pl@ntNet ответил не полностью (проверьте ключ и дневной лимит).',
  'obs.disclaimer': 'Это предположения ИИ, а не диагноз. Перед обработкой препаратами посоветуйтесь с агрономом.',

  // датчики
  'sensor.airTemp': 'Температура воздуха',
  'sensor.never': 'Датчик ещё не присылал данные',
  'sensor.online': 'Датчик на связи · обновлено {time}',
  'sensor.lost': 'Нет связи с датчиком · последние данные {time}',

  // среда
  'env.title': 'Мониторинг среды',
  'env.subtitle': 'Температура, влажность воздуха и почвы. Данные обновляются каждые 10 секунд.',
  'env.plantSensor': 'Растение (датчик)',
  'env.noPlantsHint': 'Датчик привязывается к растению. Сначала добавьте растение на странице ИИ-скана.',
  'env.goScan': 'Перейти к скану',
  'env.now': 'Сейчас',
  'env.noReadingsHint': 'Включите ESP32: он должен отправлять данные для растения с id {id} (PLANT_ID в прошивке) на адрес вашего компьютера.',
  'env.note': 'Датчики дают дополнительный контекст об условиях выращивания. Они не ставят диагноз растению.',

  // хроника
  'tl.title': 'Хроника растения',
  'tl.subtitle': 'Память растения: как оно менялось от фото к фото.',
  'tl.addPlant': 'Добавить растение',
  'tl.needOne': 'Нужно ещё одно фото',
  'tl.needHint': 'Для сравнения нужно минимум два фото одного растения. Снимайте с одного места, под одним углом и при похожем свете.',
  'tl.takePhoto': 'Сделать фото',
  'tl.compareWith': 'С чем сравнивать',
  'tl.withPrevious': 'С предыдущим фото',
  'tl.withFirst': 'С исходным (первым) фото',
  'tl.earlier': 'Раньше',
  'tl.original': 'Исходное',
  'tl.now': 'Сейчас',
  'tl.days': 'Между фото прошло {n} дн.',
  'tl.daysUnknown': 'Между фото прошло неизвестно сколько.',
  'tl.sensorsAvg': 'Средние показания датчика за это время: {t}, влажность воздуха {a}, влажность почвы {s} ({c} измерений).',
  'tl.noSensors': 'Показаний датчика за этот период нет.',
  'tl.whatChanged': 'Что изменилось (ИИ)',
  'tl.lowConfidence': 'Недостаточно уверенности: фото не удалось надёжно сопоставить.',
  'tl.retakeDefault': 'Сделайте новое стандартизированное фото: то же место, угол, расстояние и освещение.',
  'tl.noticeable': 'Заметные изменения',
  'tl.possibleNotDiagnosis': 'Возможные причины (это не диагноз)',
  'tl.aiConfidence': 'Уверенность ИИ: {p}%',
  'tl.aiNotYet': 'ИИ ещё не сравнивал эти два фото. Нажмите кнопку, чтобы узнать, что заметно изменилось.',
  'tl.comparing': 'Сравниваем (до 30 секунд)…',
  'tl.compareAgain': 'Сравнить заново',
  'tl.compareAi': 'Сравнить с помощью ИИ',
  'tl.indicatorNote': 'Это индикатор для наблюдения, а не диагноз. Датчики дают только контекст: система не утверждает, что они вызвали изменения.',
  'tl.allObs': 'Все наблюдения',
  'tl.originalObs': 'исходное наблюдение',
}

type Key = keyof typeof ru

const ky: Record<Key, string> = {
  'common.loading': 'Жүктөлүүдө…',
  'common.wentWrong': 'Бир нерсе туура эмес болду',
  'common.noData': 'Маалымат жок',
  'common.loadFailed': 'Маалыматты жүктөө мүмкүн болбоду',
  'common.retry': 'Кайра аракет кылуу',
  'common.unknownDate': 'Күнү белгисиз',
  'common.never': 'эч качан',
  'common.unknown': 'белгисиз',
  'common.justNow': 'азыр эле',
  'common.minAgo': '{n} мүнөт мурун',
  'common.hourAgo': '{n} саат мурун',
  'common.dayAgo': '{n} күн мурун',
  'common.plant': 'Өсүмдүк',
  'common.noDescription': 'Сүрөттөмөсү жок',
  'common.noAiDescription': 'ЖИ сүрөттөмөсү жок',
  'common.add': 'Кошуу',
  'common.temperature': 'Температура',
  'common.airHumidity': 'Абанын нымдуулугу',
  'common.soilMoisture': 'Топурактын нымдуулугу',
  'common.noReadingsYet': 'Көрсөткүчтөр азырынча жок',
  'common.noObsYet': 'Байкоолор азырынча жок',
  'common.noPlantsYet': 'Өсүмдүктөр азырынча жок',
  'common.original': 'баштапкы',
  'plant.one': 'өсүмдүк',
  'plant.few': 'өсүмдүк',
  'plant.many': 'өсүмдүк',

  'nav.home': 'Башкы бет',
  'nav.plants': 'Өсүмдүктөр',
  'nav.scan': 'ЖИ-скан',
  'nav.timeline': 'Хроника',
  'nav.environment': 'Чөйрө',
  'nav.aria': 'Башкы меню',
  'auth.login': 'Кирүү',
  'auth.register': 'Катталуу',
  'auth.logout': 'Чыгуу',
  'auth.username': 'Логин',
  'auth.password': 'Сырсөз',
  'auth.hint': 'Бардык түзмөктө бир аккаунтка кирсеңиз, өсүмдүктөр жана сенсорлор бардык жерде бирдей болот. Кирүүдөн мурун ушул браузерде кошулган өсүмдүктөр аккаунтка өтөт.',
  'auth.toRegister': 'Аккаунт жокпу? Катталуу',
  'auth.toLogin': 'Аккаунт барбы? Кирүү',
  'auth.guest': 'Конок',
  'nav.collapse': 'Менюну жыйноо',
  'nav.expand': 'Менюну ачуу',
  'conn.checking': 'Сервер текшерилүүдө…',
  'conn.online': 'Сервер туташкан',
  'conn.offline': 'Сервер жеткиликсиз',
  'theme.toDark': 'Түнкү теманы күйгүзүү',
  'theme.toLight': 'Жарык теманы күйгүзүү',
  'lang.label': 'Тил',
  'notFound': 'Барак табылган жок',
  'placeholder.title': 'Бул барак азырынча даяр эмес',
  'placeholder.hint': 'Ал кийинки этапта жасалат.',

  'status.healthy': 'Дени сак',
  'status.attention': 'Көңүл буруу керек',
  'status.critical': 'Кооптуу',
  'status.unclear': 'Белгисиз',
  'status.none': 'Талдана элек',
  'change.none': 'Көрүнөрлүк өзгөрүү жок',
  'change.minor': 'Байкоо керек',
  'change.notable': 'Текшерүү керек',
  'change.unclear': 'Белгисиз',
  'change.never': 'Салыштырылган эмес',

  'api.cantConnect': '{url} серверине туташуу мүмкүн эмес. Ал иштеп жатабы?',
  'api.serverError': 'Сервер {path} үчүн {status} катасын кайтарды',

  'dash.title': 'Башкы бет',
  'dash.subtitle': 'Өсүмдүктөрүңүздүн азыркы абалы.',
  'dash.scanBtn': 'Өсүмдүктү сканерлөө',
  'dash.loading': 'Өсүмдүктөрүңүз жүктөлүүдө…',
  'dash.added': '{word} кошулду',
  'dash.emptyHint': 'Байкоону баштоо үчүн биринчи өсүмдүктү кошуңуз.',
  'dash.goPlants': 'Өсүмдүктөргө өтүү',
  'dash.sensorsTitle': 'Сенсорлордун акыркы көрсөткүчтөрү',
  'dash.sensorsOnline': 'Сенсорлор байланышта',
  'dash.sensorsOffline': 'Сенсорлор жооп бербейт',
  'dash.noPlantsForSensors': 'Сенсорлорду көрсөтүүгө өсүмдүктөр жок',
  'dash.sensorsFailed': 'Сенсорлорду жүктөө мүмкүн болбоду',
  'dash.stale': 'Эскирген · ',
  'dash.recentTitle': 'Акыркы байкоолор',
  'dash.recentHint': 'Биринчи байкоону жазуу үчүн өсүмдүктү сканерлеңиз.',
  'dash.openScan': 'ЖИ-сканды ачуу',

  'plants.title': 'Өсүмдүктөр',
  'plants.subtitle': 'Ар бир өсүмдүктүн өз номери (ID) жана өз байкоо тарыхы бар.',
  'plants.addTitle': 'Өсүмдүк кошуу',
  'plants.namePh': 'Аталышы, мисалы: Помидор',
  'plants.nameAria': 'Өсүмдүктүн аталышы',
  'plants.speciesPh': 'Өсүмдүк түрү (милдеттүү эмес)',
  'plants.speciesAria': 'Өсүмдүк түрү',
  'plants.locationPh': 'Жылыжайдагы орду (милдеттүү эмес)',
  'plants.locationAria': 'Жайгашкан орду',
  'plants.loading': 'Өсүмдүктөр жүктөлүүдө…',
  'plants.emptyHint': 'Жогоруда биринчи өсүмдүктү кошуңуз, андан соң ЖИ-скан бетинде сүрөткө тартыңыз.',
  'plants.lastPhotoAlt': 'Акыркы сүрөт: {name}',
  'plants.noPhoto': 'Сүрөт азырынча жок',
  'plants.observation': 'Байкоо: {time}',
  'plants.noObservations': 'Байкоолор жок',

  'profile.loading': 'Профиль жүктөлүүдө…',
  'profile.addedOn': '{date} кошулган',
  'profile.scan': 'Сканерлөө',
  'profile.timeline': 'Хроника жана салыштыруу',
  'profile.deleteSpecies': 'Түрдү өчүрүү',
  'profile.confirmDeleteSpecies': '«{species}» түрүн өчүрөсүзбү?',
  'profile.deletePlant': 'Өсүмдүктү өчүрүү',
  'profile.confirmDeletePlant': '«{name}» бардык сүрөттөрү жана тарыхы менен өчүрүлсүнбү? Кайра калыбына келтирүү мүмкүн эмес.',
  'profile.conditions': 'Өстүрүү шарттары азыр',
  'profile.lastAi': 'ЖИнин акыркы жыйынтыгы · {date}',
  'profile.emptyHint': 'Өсүмдүктү сүрөткө тартыңыз, мында биринчи байкоо (баштапкы абал) пайда болот.',
  'profile.history': 'Сүрөттөр тарыхы ({n})',
  'profile.photoFrom': '{date} сүрөтү',

  'scan.title': 'Жасалма интеллект менен сканерлөө',
  'scan.subtitle': 'Жалбыракты жакшы жарыкта жакындан тартыңыз.',
  'scan.conditions': 'Жылыжайдагы шарттар азыр',
  'scan.photoTitle': 'Өсүмдүктүн сүрөтү',
  'scan.newPh': 'Жаңы өсүмдүк, мисалы: Помидор',
  'scan.newAria': 'Жаңы өсүмдүктүн аталышы',
  'scan.addFirst': 'Адегенде өсүмдүк кошуңуз',
  'scan.takePhoto': 'Өсүмдүктү сүрөткө тартуу',
  'scan.retake': 'Кайра тартуу',
  'scan.gallery': 'Галереядан тандоо',
  'scan.selectedAlt': 'Тандалган сүрөт',
  'scan.analyze': 'Талдоо',
  'scan.analyzing': 'Сүрөт талданып жатат, бул 30 секундга чейин созулушу мүмкүн…',

  'obs.result': 'Жыйынтык',
  'obs.analyzedAlt': 'Талдалган сүрөт',
  'obs.plantGemini': 'Өсүмдүк (Gemini):',
  'obs.speciesTitle': 'Түрүн аныктоо (Pl@ntNet)',
  'obs.score': 'баа {p}',
  'obs.visible': 'Эмне көрүнөт',
  'obs.concerns': 'Мүмкүн болгон себептер',
  'obs.diseases': 'Мүмкүн болгон оорулар жана зыянкечтер (Pl@ntNet)',
  'obs.advice': 'Кеңеш:',
  'obs.plantnetPartial': 'Pl@ntNet толук жооп берген жок (ачкычты жана күндүк чекти текшериңиз).',
  'obs.disclaimer': 'Бул ЖИнин божомолу, диагноз эмес. Дарылар менен иштетүүдөн мурун агроном менен кеңешиңиз.',

  'sensor.airTemp': 'Абанын температурасы',
  'sensor.never': 'Сенсор азырынча маалымат жиберген жок',
  'sensor.online': 'Сенсор байланышта · жаңыртылды: {time}',
  'sensor.lost': 'Сенсор менен байланыш жок · акыркы маалымат: {time}',

  'env.title': 'Чөйрөнү мониторингдөө',
  'env.subtitle': 'Температура, абанын жана топурактын нымдуулугу. Маалымат ар 10 секундда жаңырат.',
  'env.plantSensor': 'Өсүмдүк (сенсор)',
  'env.noPlantsHint': 'Сенсор өсүмдүккө байланат. Адегенде ЖИ-скан бетинде өсүмдүк кошуңуз.',
  'env.goScan': 'Сканерлөөгө өтүү',
  'env.now': 'Азыр',
  'env.noReadingsHint': 'ESP32ни күйгүзүңүз: ал id {id} өсүмдүгү үчүн (прошивкадагы PLANT_ID) маалыматты компьютериңиздин дарегине жөнөтүшү керек.',
  'env.note': 'Сенсорлор өстүрүү шарттары жөнүндө кошумча маалымат берет. Алар өсүмдүккө диагноз койбойт.',

  'tl.title': 'Өсүмдүктүн хроникасы',
  'tl.subtitle': 'Өсүмдүктүн эс тутуму: ал сүрөттөн сүрөткө кандай өзгөргөн.',
  'tl.addPlant': 'Өсүмдүк кошуу',
  'tl.needOne': 'Дагы бир сүрөт керек',
  'tl.needHint': 'Салыштыруу үчүн бир өсүмдүктүн жок дегенде эки сүрөтү керек. Бир жерден, бир бурчтан жана окшош жарыкта тартыңыз.',
  'tl.takePhoto': 'Сүрөткө тартуу',
  'tl.compareWith': 'Эмне менен салыштыруу',
  'tl.withPrevious': 'Мурунку сүрөт менен',
  'tl.withFirst': 'Баштапкы (биринчи) сүрөт менен',
  'tl.earlier': 'Мурда',
  'tl.original': 'Баштапкы',
  'tl.now': 'Азыр',
  'tl.days': 'Сүрөттөрдүн ортосунда {n} күн өттү.',
  'tl.daysUnknown': 'Сүрөттөрдүн ортосунда канча убакыт өткөнү белгисиз.',
  'tl.sensorsAvg': 'Бул убакыт аралыгындагы сенсордун орточо көрсөткүчтөрү: {t}, абанын нымдуулугу {a}, топурактын нымдуулугу {s} ({c} өлчөө).',
  'tl.noSensors': 'Бул мезгилде сенсордун көрсөткүчтөрү жок.',
  'tl.whatChanged': 'Эмне өзгөрдү (ЖИ)',
  'tl.lowConfidence': 'Ишеним жетишсиз: сүрөттөрдү ишенимдүү салыштыруу мүмкүн болгон жок.',
  'tl.retakeDefault': 'Жаңы стандарттуу сүрөт тартыңыз: ошол эле жер, бурч, аралык жана жарык.',
  'tl.noticeable': 'Көрүнөрлүк өзгөрүүлөр',
  'tl.possibleNotDiagnosis': 'Мүмкүн болгон себептер (бул диагноз эмес)',
  'tl.aiConfidence': 'ЖИнин ишеними: {p}%',
  'tl.aiNotYet': 'ЖИ бул эки сүрөттү азырынча салыштырган жок. Эмне көрүнөрлүк өзгөргөнүн билүү үчүн баскычты басыңыз.',
  'tl.comparing': 'Салыштырылууда (30 секундга чейин)…',
  'tl.compareAgain': 'Кайра салыштыруу',
  'tl.compareAi': 'ЖИ менен салыштыруу',
  'tl.indicatorNote': 'Бул байкоо үчүн көрсөткүч, диагноз эмес. Сенсорлор контекстти гана берет: система алар өзгөрүүлөрдү пайда кылды деп ырастабайт.',
  'tl.allObs': 'Бардык байкоолор',
  'tl.originalObs': 'баштапкы байкоо',
}

export type TKey = Key

function detect(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'ru' || saved === 'ky') return saved
  } catch {
    /* хранилище недоступно */
  }
  return navigator.language?.toLowerCase().startsWith('ky') ? 'ky' : 'ru'
}

let current: Lang = detect()
document.documentElement.lang = current

export const getLang = () => current

export function setCurrentLang(lang: Lang) {
  current = lang
  document.documentElement.lang = lang
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    /* ничего страшного: язык действует до перезагрузки */
  }
}

/** Перевод вне React-компонентов (ошибки API, хуки). Использует текущий язык. */
export function translate(key: TKey, params?: Record<string, string | number>, lang: Lang = current): string {
  const text = (lang === 'ky' ? ky[key] : ru[key]) ?? ru[key]
  return params ? text.replace(/\{(\w+)\}/g, (_, k: string) => String(params[k] ?? '')) : text
}

/** Слово «растение» в нужной форме (в кыргызском числительное форму не меняет). */
function plantWord(n: number, lang: Lang): string {
  if (lang === 'ky') return ky['plant.one']
  const a = Math.abs(n) % 100
  const b = a % 10
  if (a > 10 && a < 20) return ru['plant.many']
  if (b > 1 && b < 5) return ru['plant.few']
  if (b === 1) return ru['plant.one']
  return ru['plant.many']
}

export function buildI18n(lang: Lang, setLang: (l: Lang) => void) {
  const t = (key: TKey, params?: Record<string, string | number>) => translate(key, params, lang)
  const locale = lang === 'ky' ? 'ky-KG' : 'ru-RU'

  const formatDateTime = (iso?: string | null): string => {
    if (!iso) return t('common.unknownDate')
    const d = new Date(iso)
    if (Number.isNaN(d.getTime())) return t('common.unknownDate')
    return d.toLocaleString(locale, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
  }

  const formatClock = (ts: number): string =>
    new Date(ts).toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })

  const timeAgo = (iso?: string | null): string => {
    if (!iso) return t('common.never')
    const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000)
    if (Number.isNaN(mins)) return t('common.unknown')
    if (mins < 1) return t('common.justNow')
    if (mins < 60) return t('common.minAgo', { n: mins })
    const hours = Math.round(mins / 60)
    if (hours < 24) return t('common.hourAgo', { n: hours })
    return t('common.dayAgo', { n: Math.round(hours / 24) })
  }

  const statusLabel = (status?: string | null): string => {
    if (!status) return t('status.none')
    const key = `status.${status.toLowerCase()}` as TKey
    return key in ru ? t(key) : status
  }

  const changeLabel = (level?: string | null): string => {
    const key = `change.${(level ?? '').toLowerCase()}` as TKey
    return (level ?? '').toLowerCase() !== 'never' && key in ru ? t(key) : t('change.never')
  }

  return { lang, setLang, t, formatDateTime, formatClock, timeAgo, statusLabel, changeLabel, plantWord: (n: number) => plantWord(n, lang) }
}
