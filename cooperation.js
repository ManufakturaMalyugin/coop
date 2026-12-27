(function () {
  const burger = document.querySelector(".coop__burger");
  const mobileMenu = document.getElementById("mobileMenu");

  if (burger && mobileMenu) {
    burger.addEventListener("click", () => {
      const open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!open));
      mobileMenu.hidden = open;
      mobileMenu.classList.toggle("is-open", !open);
      document.body.style.overflow = open ? "" : "hidden";
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        burger.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
        mobileMenu.classList.remove("is-open");
        document.body.style.overflow = "";
      });
    });
  }
})();

(function () {
  const STEP_LABELS = [
    "Организатор",
    "Ближайший турнир",
    "Площадка",
    "Партнёры",
    "Спонсорство",
    "Медиа",
    "Реклама",
    "Отчётность",
    "Саммит",
    "Другие турниры",
    "Доп. информация",
  ];

  const stepProgress = (current, total, label) => `Шаг ${current} из ${total} — ${label}`;

  const form = document.getElementById("cooperationForm");
  if (!form) return;

  const steps = Array.from(form.querySelectorAll(".coop-form__step"));
  const progressFill = document.getElementById("coopFormProgressFill");
  const progressLabel = document.getElementById("coopFormProgressLabel");
  const scrollAnchor = document.getElementById("coopFormScrollAnchor");
  const btnBack = form.querySelector('[data-action="back"]');
  const btnNext = form.querySelector('[data-action="next"]');
  const btnSubmit = form.querySelector('[data-action="submit"]');
  const stubNotice = document.getElementById("coopFormStub");
  const successNotice = document.getElementById("coopFormSuccess");
  const errorNotice = document.getElementById("coopFormError");
  const btnDownload = form.querySelector('[data-action="download-pdf"]');

  function isSubmitPdfEnabled() {
    return window.COOPERATION_SUBMIT_PDF_ENABLED === true;
  }

  function applySubmitPdfControls() {
    const locked = !isSubmitPdfEnabled();
    if (btnDownload) {
      btnDownload.disabled = locked;
      btnDownload.setAttribute("aria-disabled", locked ? "true" : "false");
    }
    if (btnSubmit) {
      btnSubmit.disabled = locked;
      btnSubmit.setAttribute("aria-disabled", locked ? "true" : "false");
    }
  }

  const msg = {
    submitBusy: "Отправка…",
    downloadBusy: "Формируем PDF…",
    pdfError: "Не удалось сформировать PDF. Попробуйте ещё раз.",
    submitError: "Не удалось отправить анкету. Попробуйте позже или скачайте PDF.",
    submitOk: "Спасибо! Анкета отправлена.",
    submitNoEndpoint:
      "PDF сформирован. Адрес сервера ещё не подключён — для проверки используйте «Скачать PDF».",
  };

  const HEADER_OFFSET = 96;
  let currentStep = 0;
  let stepNavigationStarted = false;

  function scrollToFormBlock() {
    const anchor = scrollAnchor || document.getElementById("anketa");
    if (!anchor) return;
    const top = anchor.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }

  function showStep(index) {
    const prev = currentStep;
    currentStep = Math.max(0, Math.min(index, steps.length - 1));
    steps.forEach((step, i) => {
      step.classList.toggle("is-active", i === currentStep);
      step.hidden = i !== currentStep;
    });

    const pct = ((currentStep + 1) / steps.length) * 100;
    if (progressFill) progressFill.style.width = `${pct}%`;
    if (progressLabel) {
      progressLabel.textContent = stepProgress(
        currentStep + 1,
        steps.length,
        STEP_LABELS[currentStep]
      );
    }

    const progressbar = form.querySelector('[role="progressbar"]');
    if (progressbar) {
      progressbar.setAttribute("aria-valuemax", String(steps.length));
      progressbar.setAttribute("aria-valuenow", String(currentStep + 1));
    }

    if (btnBack) btnBack.hidden = currentStep === 0;
    if (btnNext) {
      const isLast = currentStep === steps.length - 1;
      btnNext.hidden = false;
      btnNext.disabled = isLast;
    }

    if (stepNavigationStarted && prev !== currentStep) {
      requestAnimationFrame(() => scrollToFormBlock());
    }

    stepNavigationStarted = true;

    const active = steps[currentStep];
    const firstField = active.querySelector("input:not([type=hidden]), textarea, select");
    if (firstField && typeof firstField.focus === "function") {
      requestAnimationFrame(() => firstField.focus({ preventScroll: true }));
    }
  }

  function validateStep() {
    return true;
  }

  if (btnBack) {
    btnBack.addEventListener("click", () => showStep(currentStep - 1));
  }

  if (btnNext) {
    btnNext.addEventListener("click", () => {
      if (!validateStep(steps[currentStep])) return;
      showStep(currentStep + 1);
    });
  }

  const gymRadios = form.querySelectorAll('input[name="gymType"]');
  const gymOtherBlock = form.querySelector("[data-gym-other]");
  gymRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      if (!gymOtherBlock) return;
      const show = form.querySelector("#gymTypeOther")?.checked;
      gymOtherBlock.hidden = !show;
    });
  });

  const calendarYes = form.querySelector("#calendarPlanYes");
  const calendarLevel = form.querySelector("[data-calendar-level]");
  if (calendarYes && calendarLevel) {
    form.querySelectorAll('input[name="calendarPlanIncluded"]').forEach((r) => {
      r.addEventListener("change", () => {
        calendarLevel.hidden = !calendarYes.checked;
      });
    });
  }

  const ledScreenYes = form.querySelector("#ledScreenYes");
  const ledDetails = form.querySelector("[data-led-details]");
  function syncLedDetails() {
    if (!ledDetails) return;
    const show = !!ledScreenYes?.checked;
    ledDetails.hidden = !show;
    const inp = ledDetails.querySelector("input");
    if (inp && !show) {
      inp.value = "";
    }
  }
  if (ledScreenYes && ledDetails) {
    form.querySelectorAll('input[name="ledScreen"]').forEach((r) => {
      r.addEventListener("change", syncLedDetails);
    });
    syncLedDetails();
  }

  const electronicJudgingYes = form.querySelector("#electronicJudgingYes");
  const resultsDisplayBlock = form.querySelector("[data-results-display]");
  function syncResultsDisplay() {
    if (!resultsDisplayBlock) return;
    const show = !!electronicJudgingYes?.checked;
    resultsDisplayBlock.hidden = !show;
    if (!show) {
      resultsDisplayBlock.querySelectorAll('input[name="resultsDisplay"]').forEach((r) => {
        r.checked = false;
      });
    }
  }
  if (electronicJudgingYes && resultsDisplayBlock) {
    form.querySelectorAll('input[name="electronicJudging"]').forEach((r) => {
      r.addEventListener("change", syncResultsDisplay);
    });
    syncResultsDisplay();
  }

  const soloRestrictionsYes = form.querySelector("#soloRestrictionsYes");
  const soloRestrictionsDetails = form.querySelector("[data-solo-restrictions-details]");
  function syncSoloRestrictionsDetails() {
    if (!soloRestrictionsDetails) return;
    const show = !!soloRestrictionsYes?.checked;
    soloRestrictionsDetails.hidden = !show;
    if (!show) {
      const ta = soloRestrictionsDetails.querySelector("textarea");
      if (ta) ta.value = "";
    }
  }
  if (soloRestrictionsYes && soloRestrictionsDetails) {
    form.querySelectorAll('input[name="soloRestrictions"]').forEach((r) => {
      r.addEventListener("change", syncSoloRestrictionsDetails);
    });
    syncSoloRestrictionsDetails();
  }

  const liveStreamYes = form.querySelector("#liveStreamYes");
  const liveStreamDetails = form.querySelector("[data-live-stream-details]");
  function syncLiveStreamDetails() {
    if (!liveStreamDetails) return;
    const show = !!liveStreamYes?.checked;
    liveStreamDetails.hidden = !show;
    if (!show) {
      const inp = liveStreamDetails.querySelector("input");
      if (inp) inp.value = "";
    }
  }
  if (liveStreamYes && liveStreamDetails) {
    form.querySelectorAll('input[name="liveStreamIncluded"]').forEach((r) => {
      r.addEventListener("change", syncLiveStreamDetails);
    });
    syncLiveStreamDetails();
  }

  const repeatRoot = document.getElementById("tournamentRepeats");
  const repeatTemplate = document.getElementById("tournamentRepeatTemplate");
  let repeatIndex = 1;

  function bindRepeatRemove(block) {
    const btn = block.querySelector("[data-remove-repeat]");
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (repeatRoot.children.length <= 1) return;
      block.remove();
    });
  }

  function addRepeatBlock() {
    if (!repeatTemplate || !repeatRoot) return;
    repeatIndex += 1;
    const block = repeatTemplate.content.cloneNode(true);
    const root = block.querySelector(".coop-form__repeat");
    root.querySelector("[data-repeat-index]").textContent = String(repeatIndex);
    const fields = root.querySelectorAll("[name]");
    fields.forEach((field) => {
      const base = field.getAttribute("name");
      if (!base) return;
      const stem = base.replace(/_\d+$/, "");
      field.setAttribute("name", `${stem}_${repeatIndex}`);
    });
    repeatRoot.appendChild(block);
    bindRepeatRemove(repeatRoot.lastElementChild);
  }

  document.getElementById("addTournamentBlock")?.addEventListener("click", addRepeatBlock);
  if (repeatRoot?.firstElementChild) {
    bindRepeatRemove(repeatRoot.firstElementChild);
  }

  const mediaRepeatRoot = document.getElementById("mediaPlatformRepeats");
  const mediaTemplate = document.getElementById("mediaPlatformTemplate");
  let mediaPlatformIndex = 1;

  function bindMediaPlatformRemove(block) {
    const btn = block.querySelector("[data-remove-media-platform]");
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (mediaRepeatRoot.children.length <= 1) return;
      block.remove();
    });
  }

  function addMediaPlatformRow() {
    if (!mediaTemplate || !mediaRepeatRoot) return;
    mediaPlatformIndex += 1;
    const block = mediaTemplate.content.cloneNode(true);
    const root = block.querySelector(".coop-form__repeat");
    const input = root.querySelector("input[name]");
    if (input) {
      input.setAttribute("name", `tournamentMediaPlatform_${mediaPlatformIndex}`);
      input.value = "";
    }
    mediaRepeatRoot.appendChild(block);
    bindMediaPlatformRemove(mediaRepeatRoot.lastElementChild);
  }

  document.getElementById("addMediaPlatform")?.addEventListener("click", addMediaPlatformRow);

  function hideNotices() {
    if (successNotice) successNotice.hidden = true;
    if (stubNotice) stubNotice.hidden = true;
    if (errorNotice) errorNotice.hidden = true;
  }

  async function handleDownloadPdf() {
    if (!isSubmitPdfEnabled()) return;
    if (!window.CooperationFormData || !window.CooperationPdf) return;
    hideNotices();
    const prevLabel = btnDownload?.textContent;
    if (btnDownload) {
      btnDownload.disabled = true;
      btnDownload.textContent = msg.downloadBusy;
    }
    try {
      const payload = CooperationFormData.collectQuestionnaireFromForm(form);
      await CooperationPdf.downloadPdf(payload);
    } catch {
      if (errorNotice) {
        errorNotice.textContent = msg.pdfError;
        errorNotice.hidden = false;
      }
    } finally {
      if (btnDownload) {
        btnDownload.disabled = !isSubmitPdfEnabled();
        btnDownload.textContent = prevLabel;
        applySubmitPdfControls();
      }
    }
  }

  if (btnDownload) {
    btnDownload.addEventListener("click", (event) => {
      if (!isSubmitPdfEnabled()) {
        event.preventDefault();
        return;
      }
      handleDownloadPdf();
    });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!isSubmitPdfEnabled()) return;

    if (!validateStep(steps[currentStep])) return;

    const hp = form.querySelector('[name="website"]');
    if (hp && hp.value) return;

    hideNotices();

    const buttons = form.querySelectorAll(".coop-form__btn");
    buttons.forEach((b) => {
      b.disabled = true;
    });
    if (btnSubmit) btnSubmit.textContent = msg.submitBusy;

    try {
      if (!window.CooperationSubmit) {
        throw new Error("submit module missing");
      }
      const result = await CooperationSubmit.submitQuestionnaire(form);

      if (result.ok) {
        if (successNotice) {
          successNotice.textContent = msg.submitOk;
          successNotice.hidden = false;
        }
        form.querySelector(".coop-form__nav")?.setAttribute("hidden", "");
        steps.forEach((s) => {
          s.hidden = true;
          s.classList.remove("is-active");
        });
        successNotice?.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      if (result.code === "NO_ENDPOINT") {
        if (stubNotice) {
          stubNotice.textContent = msg.submitNoEndpoint;
          stubNotice.hidden = false;
        }
        return;
      }

      if (errorNotice) {
        const detail = result.data?.message || result.data?.error || "";
        errorNotice.textContent = detail ? `${msg.submitError} (${detail})` : msg.submitError;
        errorNotice.hidden = false;
      }
    } catch {
      if (errorNotice) {
        errorNotice.textContent = msg.pdfError;
        errorNotice.hidden = false;
      }
    } finally {
      buttons.forEach((b) => {
        if (b === btnDownload || b === btnSubmit) {
          b.disabled = !isSubmitPdfEnabled();
        } else {
          b.disabled = false;
        }
      });
      applySubmitPdfControls();
      if (btnSubmit) {
        btnSubmit.textContent = "Отправить анкету";
      }
    }
  });

  applySubmitPdfControls();
  showStep(0);
})();