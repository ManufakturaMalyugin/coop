/* global window */
(function () {
  const ENUM = {
    ru: {
      yes: "Да",
      no: "Нет",
      unknown: "Не определено",
      maybe: "Возможно",
      discuss: "Обсудим отдельно",
      rhythmic: "Художественная",
      aesthetic: "Эстетическая",
      other: "Другое",
      club: "Клубные",
      regional: "Региональные",
      national: "Всероссийские",
      official: "Официальный",
      commercial: "Коммерческий",
      combined: "Комбинированный",
      all: "Да, в рамках всего турнира",
      partial: "Да, в отдельных категориях",
      "logo-venue": "Логотип на площадке",
      banners: "Рекламные баннеры",
      led: "Реклама на LED-экранах",
      stream: "Интеграция в трансляцию",
      print: "Логотип на печатной продукции",
      awards: "Логотип на наградной продукции",
      photozone: "Брендирование фотозон",
      "host-mention": "Упоминание ведущим",
      social: "Публикации в соцсетях",
      site: "Размещение на сайте турнира",
      giveaways: "Розыгрыши и активности",
      retail: "Выездная торговля",
      "solo-zone": "Фотозона SOLO",
    },
    en: {
      yes: "Yes",
      no: "No",
      unknown: "Not decided",
      maybe: "Maybe, depends on date",
      discuss: "To be discussed",
      rhythmic: "Rhythmic gymnastics",
      aesthetic: "Aesthetic gymnastics",
      other: "Other",
      club: "Club",
      regional: "Regional",
      national: "National (Russia)",
      official: "Official competition",
      commercial: "Commercial tournament",
      combined: "Combined format",
      all: "Yes, for the entire event",
      partial: "Yes, in selected categories",
      "logo-venue": "Logo at venue",
      banners: "Banners",
      led: "LED screen advertising",
      stream: "Stream integration",
      print: "Logo on print materials",
      awards: "Logo on awards",
      photozone: "Photo zone branding",
      "host-mention": "Host mentions",
      social: "Social media posts",
      site: "On event website",
      giveaways: "Giveaways and activations",
      retail: "On-site retail",
      "solo-zone": "SOLO photo zone",
    },
  };

  const SECTIONS = {
    ru: [
      {
        title: "1. Информация об организаторе",
        fields: [
          ["orgName", "Название клуба, федерации или организации"],
          ["organizerName", "ФИО организатора турнира"],
          ["orgSinceYear", "С какого года организация проводит соревнования?"],
          ["orgExperience", "Опыт организации соревнований"],
          ["orgLinks", "Ссылки на сайт и социальные сети организации"],
          ["organizerPhone", "Телефон"],
          ["organizerMessengers", "Контакты в мессенджерах"],
          ["organizerEmail", "Электронная почта"],
        ],
      },
      {
        title: "2. Информация о ближайшем турнире",
        fields: [
          ["tournamentName", "Название турнира"],
          ["gymType", "Вид гимнастики", "enum"],
          ["gymTypeOtherText", "Уточните вид"],
          ["tournamentDates", "Даты проведения"],
          ["competitionDays", "Количество соревновательных дней"],
          ["tournamentLocation", "Место проведения (регион, город)"],
          ["tournamentScale", "Масштаб соревнований", "enum"],
          ["tournamentFormat", "Формат соревнований", "enum"],
          ["calendarPlanIncluded", "Включены ли соревнования в официальный календарный план?", "enum"],
          ["calendarPlanLevel", "Какого уровня?"],
          ["ranksAssignment", "Возможность присвоения разрядов и званий", "enum"],
          ["ranksDetails", "Какие разряды и звания могут быть присвоены?"],
          ["participantsCount", "Планируемое количество участниц"],
          ["ageCategories", "Возрастные категории"],
          ["participantsGeography", "География участниц (города)"],
          ["spectatorsCount", "Планируемое количество зрителей"],
          ["notableGuests", "Известные гимнастки, тренеры, судьи и гости"],
        ],
      },
      {
        title: "3. Спортивная площадка и техническое оснащение",
        fields: [
          ["venueName", "Название спортивного объекта"],
          ["venueAddress", "Адрес"],
          ["ceilingHeight", "Высота потолков"],
          ["competitionMat", "Наличие соревновательного помоста", "enum"],
          ["warmupMats", "Количество разминочных ковров"],
          ["tribuneCapacity", "Вместимость зрительных трибун"],
          ["ledScreen", "LED-экран", "enum"],
          ["ledScreenDetails", "Размеры"],
          ["electronicJudging", "Система электронного судейства", "enum"],
          ["resultsDisplay", "Отображение результатов на экране и онлайн", "enum"],
          ["professionalHost", "Профессиональный ведущий", "enum"],
          ["venueWifi", "Стабильный интернет и Wi‑Fi на площадке", "enum"],
        ],
      },
      {
        title: "4. Партнёры и спонсоры",
        fields: [
          [
            "partnersRegular",
            "С какими спонсорами и партнёрами вы раньше сотрудничали на постоянной основе?",
          ],
          [
            "partnersConfirmed",
            "Какие спонсоры и партнёры уже подтвердили участие в предстоящем турнире?",
          ],
          ["partnersPlanned", "Каких спонсоров и партнёров вы планируете привлечь?"],
          [
            "gymnasticsBrands",
            "Есть ли среди них производители или продавцы одежды, предметов и аксессуаров для гимнастики? Если да, укажите бренды.",
          ],
          [
            "soloRestrictions",
            "Есть ли у вас обязательства перед другими спонсорами или партнёрами, которые могут повлиять на условия сотрудничества с SOLO?",
            "enum",
          ],
          ["soloRestrictionsDetails", "Опишите"],
        ],
      },
      {
        title: "5. Запрашиваемая спонсорская поддержка",
        fields: [
          [
            "supportRequested",
            "Какую спонсорскую поддержку и в каком объёме вы хотели бы получить от SOLO?",
          ],
          [
            "soloStatus",
            "Какой статус вы предлагаете SOLO (спонсор, официальный партнёр, генеральный партнёр, титульный спонсор и т. д.)?",
          ],
        ],
      },
      {
        title: "6. Медийное сопровождение",
        fields: [
          [
            "contentManager",
            "Наличие контент-менеджера, отвечающего за освещение турнира до его начала и во время проведения",
            "enum",
          ],
          ["photographer", "Наличие профессионального фотографа на турнире", "enum"],
          ["videographer", "Наличие профессионального видеографа на турнире", "enum"],
          [
            "tournamentMediaPlatforms",
            "На каких площадках будет проходить освещение турнира (ссылки)",
            "mediaPlatforms",
          ],
          ["liveStreamIncluded", "Прямая трансляция", "enum"],
          ["liveStream", "Площадка трансляции"],
          ["mediaCoverage", "Освещение в СМИ"],
          [
            "materialsForSolo",
            "Возможность предоставления фото- и видеоматериалов для использования на ресурсах SOLO",
            "enum",
          ],
        ],
      },
      {
        title: "7. Рекламные возможности",
        fields: [
          [
            "adOptions",
            "Отметьте, какие возможности для продвижения бренда SOLO вы можете предложить в рамках турнира",
            "checklist",
          ],
          ["adOptionsExtra", "Другая информация"],
        ],
      },
      {
        title: "8. Отчётность по итогам",
        fields: [
          [
            "reportReady",
            "Готовы ли вы по итогам турнира предоставить полный отчёт о выполнении договорённостей с SOLO?",
            "enum",
          ],
        ],
      },
      {
        title: "9. Саммит «Спонсор и организатор: принципы успешного партнёрства»",
        fields: [
          [
            "summitAttendance",
            "Готовы ли вы лично посетить фабрику SOLO и принять участие в саммите?",
            "enum",
          ],
        ],
      },
      {
        title: "10. Другие турниры и планы организатора",
        fields: [
          ["tournamentsPerYear", "Количество турниров, проводимых ежегодно."],
          [
            "plannedTournaments",
            "Календарный план до конца 2027 года — по каждому турниру",
            "tournaments",
          ],
        ],
      },
      {
        title: "11. Дополнительная информация, которую вы хотите сообщить",
        fields: [["additionalInfo", "Ваш комментарий"]],
      },
    ],
    en: [
      {
        title: "1. Organizer information",
        fields: [
          ["orgName", "Organization name"],
          ["organizerName", "Organizer full name"],
          ["orgSinceYear", "Competitions held since"],
          ["orgExperience", "Organizing experience"],
          ["orgLinks", "Website and social media"],
          ["organizerPhone", "Phone"],
          ["organizerMessengers", "Messengers"],
          ["organizerEmail", "Email"],
        ],
      },
      {
        title: "2. Tournament information",
        fields: [
          ["tournamentName", "Tournament name"],
          ["gymType", "Discipline", "enum"],
          ["gymTypeOtherText", "Other discipline"],
          ["tournamentDates", "Dates"],
          ["competitionDays", "Competition days"],
          ["tournamentLocation", "Location"],
          ["tournamentScale", "Scale", "enum"],
          ["tournamentFormat", "Format", "enum"],
          ["calendarPlanIncluded", "Official calendar", "enum"],
          ["calendarPlanLevel", "Calendar level"],
          ["ranksAssignment", "Ranks assignment", "enum"],
          ["ranksDetails", "Ranks and titles"],
          ["participantsCount", "Athletes (plan)"],
          ["ageCategories", "Age categories"],
          ["participantsGeography", "Athletes geography"],
          ["spectatorsCount", "Spectators (plan)"],
          ["notableGuests", "Notable guests"],
        ],
      },
      {
        title: "3. Venue and equipment",
        fields: [
          ["venueName", "Venue name"],
          ["venueAddress", "Address"],
          ["ceilingHeight", "Ceiling height"],
          ["competitionMat", "Competition podium", "enum"],
          ["warmupMats", "Warm-up carpets"],
          ["tribuneCapacity", "Spectator capacity"],
          ["ledScreen", "LED screen", "enum"],
          ["ledScreenDetails", "LED details"],
          ["electronicJudging", "Electronic scoring", "enum"],
          ["resultsDisplay", "Results on screen/online", "enum"],
          ["professionalHost", "Professional host", "enum"],
          ["venueWifi", "Internet and Wi‑Fi", "enum"],
        ],
      },
      {
        title: "4. Partners and sponsors",
        fields: [
          ["partnersRegular", "Regular partners"],
          ["partnersConfirmed", "Confirmed for event"],
          ["partnersPlanned", "Planned partners"],
          ["gymnasticsBrands", "Equipment brands"],
          ["soloRestrictions", "SOLO restrictions", "enum"],
          ["soloRestrictionsDetails", "Details"],
        ],
      },
      {
        title: "5. Requested sponsorship",
        fields: [
          ["supportRequested", "Support requested"],
          ["soloStatus", "Status offered to SOLO"],
        ],
      },
      {
        title: "6. Media",
        fields: [
          ["contentManager", "Content manager", "enum"],
          ["photographer", "Photographer", "enum"],
          ["videographer", "Videographer", "enum"],
          ["tournamentMediaPlatforms", "Coverage platforms (links)", "mediaPlatforms"],
          ["liveStreamIncluded", "Live stream", "enum"],
          ["liveStream", "Stream platform"],
          ["mediaCoverage", "Media coverage"],
          ["materialsForSolo", "Materials for SOLO", "enum"],
        ],
      },
      {
        title: "7. Advertising options",
        fields: [["adOptions", "Selected options", "checklist"], ["adOptionsExtra", "Additional"]],
      },
      {
        title: "8. Reporting",
        fields: [["reportReady", "Ready to provide a full report", "enum"]],
      },
      {
        title: "9. Summit",
        fields: [["summitAttendance", "Summit attendance", "enum"]],
      },
      {
        title: "10. Other tournaments",
        fields: [["tournamentsPerYear", "Events per year"], ["plannedTournaments", "Calendar through 2027", "tournaments"]],
      },
    ],
  };

  function lang() {
    return "ru";
  }

  const ENUM_BY_FIELD_RU = {
    competitionMat: { unknown: "Неизвестно" },
  };

  function formatEnum(value, lng, fieldKey) {
    if (!value) return "";
    if (lng === "ru" && fieldKey && ENUM_BY_FIELD_RU[fieldKey]?.[value]) {
      return ENUM_BY_FIELD_RU[fieldKey][value];
    }
    return ENUM[lng][value] || value;
  }

  function aggregateMediaPlatforms(raw) {
    const map = {};
    const re = /^tournamentMediaPlatform_(\d+)$/;
    Object.keys(raw).forEach((key) => {
      const m = key.match(re);
      if (!m) return;
      map[m[1]] = String(raw[key] || "").trim();
      delete raw[key];
    });
    return Object.keys(map)
      .sort((a, b) => Number(a) - Number(b))
      .map((idx) => map[idx])
      .filter(Boolean);
  }

  function aggregatePlannedTournaments(raw) {
    const map = {};
    const re = /^plannedTournament(Name|Dates|Participants|Geography)_(\d+)$/;
    Object.keys(raw).forEach((key) => {
      const m = key.match(re);
      if (!m) return;
      const idx = m[2];
      const kind = m[1];
      if (!map[idx]) map[idx] = {};
      const field =
        kind === "Name"
          ? "name"
          : kind === "Dates"
            ? "dates"
            : kind === "Participants"
              ? "participants"
              : "geography";
      map[idx][field] = raw[key];
      delete raw[key];
    });
    return Object.keys(map)
      .sort((a, b) => Number(a) - Number(b))
      .map((idx) => map[idx])
      .filter((t) =>
        ["name", "dates", "participants", "geography"].some((k) => String(t[k] || "").trim())
      );
  }

  function collectQuestionnaireFromForm(form) {
    const fd = new FormData(form);
    const raw = {};
    const adOptions = [];

    fd.forEach((value, key) => {
      if (key === "website") return;
      if (key === "adOptions") {
        adOptions.push(value);
        return;
      }
      if (key === "consent") {
        raw.consent = true;
        return;
      }
      raw[key] = String(value).trim();
    });

    raw.adOptions = [...new Set(adOptions)];
    raw.tournamentMediaPlatforms = aggregateMediaPlatforms(raw);
    raw.plannedTournaments = aggregatePlannedTournaments(raw);
    raw.lang = lang();
    raw.submittedAt = new Date().toISOString();
    return raw;
  }

  function displayValue(payload, key, type, lng) {
    if (type === "checklist") {
      const list = payload.adOptions || [];
      return list.length ? list.map((v) => formatEnum(v, lng)).join("\n") : "";
    }
    if (type === "tournaments") {
      const items = payload.plannedTournaments || [];
      if (!items.length) return "";
      return items
        .map((t, i) => {
          const lines = [
            t.name && `— Название: ${t.name}`,
            t.dates && `— Предполагаемые даты: ${t.dates}`,
            t.participants && `— Планируемое количество участниц: ${t.participants}`,
            t.geography && `— География участниц: ${t.geography}`,
          ].filter(Boolean);
          return `${lng === "en" ? "Event" : "Турнир"} ${i + 1}\n${lines.join("\n")}`;
        })
        .join("\n\n");
    }
    if (type === "mediaPlatforms") {
      const items = payload.tournamentMediaPlatforms || [];
      if (!items.length) return "";
      return items.map((line, i) => `${i + 1}. ${line}`).join("\n");
    }
    const val = payload[key];
    if (val === undefined || val === null || val === "") return "";
    if (type === "enum") return formatEnum(val, lng, key);
    return String(val);
  }

  function getSections(lng) {
    return SECTIONS[lng] || SECTIONS.ru;
  }

  function pdfFilename(payload) {
    const base = (payload.tournamentName || payload.orgName || "questionnaire")
      .replace(/[^\w\u0400-\u04FF\-]+/gi, "_")
      .slice(0, 40);
    const date = new Date().toISOString().slice(0, 10);
    return `SOLO-cooperation-${base}-${date}.pdf`;
  }

  window.CooperationFormData = {
    collectQuestionnaireFromForm,
    displayValue,
    getSections,
    pdfFilename,
    lang,
    formatEnum,
  };
})();