/* global pdfMake, CooperationFormData */
(function () {
  const BRAND = "#fe5149";
  const MUTED = "#5c5c5c";
  const LABEL_MUTED = "#9a9a9a";
  const TEXT = "#111111";

  let logoDataUrlCache = null;

  /** Фирменный логотип SOLO (cooperation/assets/solo-logo.svg), без сетевых запросов */
  const SOLO_LOGO_SVG =
    '<svg xmlns="http://www.w3.org/2000/svg" width="345" height="212" viewBox="0 0 345.01 211.91">' +
    '<path fill="#FE5149" d="M113.69,70A382.85,382.85,0,0,0,83.4,191.11a226.94,226.94,0,0,0-10.85-23.5C61.32,146,44.46,125.15,22.83,113.13A348,348,0,0,0,113.69,70m31.64-47a80.75,80.75,0,0,0-1.58,13.34c-6.85,8-13.38,15.14-15.62,16.54,3.67-7.47,12.18-23.13,17.2-29.88M157.12.06c0-1.44-19.81,24.3-26.29,35.88-4.6,8.21-9.44,17.06-13.52,26.11-7.52,6.61-12.11,8.59-25.55,17.18a292.36,292.36,0,0,1-50.17,24C27.9,107.75,14.35,112.59,0,114.72v.67c21.89,4,42.22,20.48,56.05,37.07a232.9,232.9,0,0,1,27.35,45c0,2-.26,3.84-.22,6.33,1.61,1.27,8.36,6,9.26,8.14h.68c-5-32.1-.68-65.1,7-90.86a162.54,162.54,0,0,1,11.75-31.42c2.49-5,5-9.49,7.69-14.24a159.65,159.65,0,0,1,9.24-14.33c5.63-7.75,11.93-16.45,19-22.74,0-15.82,4.33-27.19,9.3-38.26"/>' +
    '<path fill="#FE5149" d="M261.34,118.33c-2.23,7.47-4.76,15.3-6.54,22.91-1.31,5.6-.16,8,7.57,8.06,3.34,0,12.19-.33,11.43,4.2-.65,3.94-5.05,5.13-9.11,5.35-8.44.44-17.78.57-26.09.24-4.93-.2-6.48-2.62-6.48-5.49,0-1.87,1.46-5.66,2.78-10.47,1.35-5,3.36-11.16,5.48-18.59,4.73-16.62,7.22-26.7,9.07-30.94,2.72-6.23,10.48-8.75,17.1-5.12,1.65.9,2.93,2.2,1.11,8.48-2.05,7.12-4.2,14.26-6.32,21.37"/>' +
    '<path fill="#FE5149" d="M217.68,125.53a40.43,40.43,0,0,0-.69-12.81,17.71,17.71,0,0,0-5.55-10.36c-4.48-3.73-8.79-4.12-14.32,2.35a23.32,23.32,0,0,0-3.75,7,46.28,46.28,0,0,0-2.28,10c-1.37,11.15,2,24.44,11.38,25.13,4.08.3,8.34-2.55,11.38-8.73a38.17,38.17,0,0,0,3.83-12.62m9.61-36.8c4,1.28,10.1,5,11.68,14.51,2.36,14.31-5.63,28.15-13.72,37.56a59.67,59.67,0,0,1-21.79,15.56,38,38,0,0,1-15.63,2.85c-4.61,0-10.48-2.46-13.14-5.07-12.28-12.1-2.06-33.42,4.54-43.09,4.43-6.49,11.35-12.34,17-16,10.84-6.92,22.58-9,31-6.35"/>' +
    '<path fill="#FE5149" d="M323.3,125.64a40.37,40.37,0,0,0-.69-12.8,17.74,17.74,0,0,0-5.55-10.37c-4.48-3.72-8.78-4.12-14.32,2.36a23,23,0,0,0-3.74,7,46,46,0,0,0-2.29,10C295.35,133,298.76,146.3,308.09,147c4.08.3,8.34-2.56,11.38-8.74a37.86,37.86,0,0,0,3.83-12.62m9.61-36.8c4,1.29,10.11,5,11.68,14.52,2.37,14.31-5.63,28.14-13.72,37.55a59.58,59.58,0,0,1-21.79,15.56,38,38,0,0,1-15.63,2.86c-4.61-.05-10.48-2.47-13.13-5.08-12.29-12.1-2.06-33.42,4.54-43.09,4.42-6.48,11.34-12.33,17-16,10.83-6.92,22.57-9,31-6.35"/>' +
    '<path fill="#FE5149" d="M121.61,119.48c-2.45-4.21-1.5-9.74-.76-11.62,3.32-8.47,10.84-15.47,19.64-18.8a40.44,40.44,0,0,1,14.85-2.25,53.64,53.64,0,0,1,14.22,1.74c3.64,1.08,6.14,2.85,5.45,5.7-.46,1.86-4.56,4.33-8.46,3.14-5.6-1.7-19-3.47-24.09,5.1-1.21,2-2,4.18-.92,6.45s3.17,3.66,5.64,5c4.52,2.52,10.67,5,14.29,8.67s5.33,8.38,3.87,13.45a29.17,29.17,0,0,1-5.05,10.46,31.69,31.69,0,0,1-10.49,8.78c-4.81,2.39-11.76,3.77-17.65,3.81a76.25,76.25,0,0,1-13.69-1.08c-4.16-.76-7.91-2.25-7.91-5.31,0-1.39,2.22-3.47,3.78-4.46s6.49.2,8.64.66c6.42,1.39,18.06,1.08,21-6.37,1.14-2.86.61-6.4-2.29-8.24-14.77-9.34-16.73-9.07-20.1-14.87"/>' +
    "</svg>";

  function t(lang) {
    return lang === "en"
      ? {
          docTitle: "SOLO — Sponsorship cooperation questionnaire",
          generated: "Generated",
          empty: "—",
          page: "Page",
        }
      : {
          docTitle: "SOLO — Анкета спонсорского сотрудничества",
          generated: "Сформировано",
          empty: "—",
          page: "Стр.",
        };
  }

  function rasterSvgToPngDataUrl(svgText) {
    return new Promise((resolve, reject) => {
      const blob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
      const objUrl = URL.createObjectURL(blob);
      const image = new Image();
      image.onload = () => {
        try {
          const baseW = Math.max(1, image.naturalWidth || 345);
          const baseH = Math.max(1, image.naturalHeight || 212);
          const scale = 3;
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(baseW * scale);
          canvas.height = Math.round(baseH * scale);
          const ctx = canvas.getContext("2d");
          ctx.scale(scale, scale);
          ctx.drawImage(image, 0, 0, baseW, baseH);
          resolve(canvas.toDataURL("image/png"));
        } catch (err) {
          reject(err);
        } finally {
          URL.revokeObjectURL(objUrl);
        }
      };
      image.onerror = () => {
        URL.revokeObjectURL(objUrl);
        reject(new Error("SOLO logo SVG failed to load"));
      };
      image.src = objUrl;
    });
  }

  async function loadLogoDataUrl() {
    if (logoDataUrlCache) return logoDataUrlCache;
    logoDataUrlCache = await rasterSvgToPngDataUrl(SOLO_LOGO_SVG);
    return logoDataUrlCache;
  }

  function fieldBlock(label, value, strings) {
    const text = value && String(value).trim() ? String(value).trim() : strings.empty;
    const stack = [{ text, style: "fieldValue", margin: [0, 4, 0, 0] }];
    const labelRaw = String(label || "").trim();
    if (labelRaw) {
      const labelText = labelRaw.toLocaleUpperCase("ru-RU").replace(/\u00a0/g, " ");
      stack.unshift({ text: labelText, style: "fieldLabel", margin: [0, 11, 0, 2] });
      stack[1].margin = [0, 0, 0, 0];
    }
    return { stack };
  }

  function splitHalf(items) {
    const mid = Math.ceil(items.length / 2);
    return [items.slice(0, mid), items.slice(mid)];
  }

  /** Заголовок и поля — отдельные узлы; id нужен для pageBreakBefore (pdfmake не пробрасывает произвольные поля). */
  function sectionPdfParts(title, blocks, sectionIndex) {
    const titleId = `section-title-${sectionIndex}`;
    const bodyId = `section-body-${sectionIndex}`;
    const titleNode = {
      text: title,
      style: "sectionTitle",
      id: titleId,
    };
    if (!blocks.length) {
      return [titleNode];
    }
    const [left, right] = splitHalf(blocks);
    return [
      titleNode,
      {
        id: bodyId,
        columns: [
          { stack: left, width: "*" },
          { stack: right, width: "*" },
        ],
        columnGap: 14,
        margin: [0, 0, 0, 6],
      },
    ];
  }

  /** Город — последняя часть поля «Место проведения» (регион, город). */
  function cityFromTournamentLocation(location) {
    const raw = String(location || "").trim();
    if (!raw) return "";
    const parts = raw
      .split(/[,;]/)
      .map((s) => s.trim())
      .filter(Boolean);
    return parts.length ? parts[parts.length - 1] : "";
  }

  function pdfHeaderLine(payload, strings) {
    const city = cityFromTournamentLocation(payload.tournamentLocation);
    const parts = [payload.orgName, payload.organizerName, payload.organizerPhone, city]
      .map((s) => String(s || "").trim())
      .filter(Boolean);
    return parts.length ? parts.join(", ") : strings.docTitle;
  }

  function buildContent(payload, logo) {
    const lng = "ru";
    const strings = t(lng);
    const sections = CooperationFormData.getSections(lng);
    const content = [];

    content.push({
      image: logo,
      width: 96,
      margin: [0, 0, 0, 4],
    });

    content.push({ text: pdfHeaderLine(payload, strings), style: "docTitle" });
    content.push({
      text: `${strings.generated}: ${new Date(payload.submittedAt || Date.now()).toLocaleString(lng === "en" ? "en-GB" : "ru-RU")}`,
      style: "meta",
      margin: [0, 0, 0, 5],
    });
    content.push({ canvas: [{ type: "line", x1: 0, y1: 0, x2: 515, y2: 0, lineWidth: 2, lineColor: BRAND }], margin: [0, 0, 0, 5] });

    sections.forEach((section, sectionIndex) => {
      const blocks = [];
      section.fields.forEach(([key, label, type]) => {
        const value = CooperationFormData.displayValue(payload, key, type, lng);
        if (type === "tournaments" && !value && !(payload.plannedTournaments || []).length) {
          blocks.push(fieldBlock(label, "", strings));
          return;
        }
        if (type === "mediaPlatforms" && !value && !(payload.tournamentMediaPlatforms || []).length) {
          blocks.push(fieldBlock(label, "", strings));
          return;
        }
        if (key === "gymTypeOtherText" && payload.gymType !== "other") return;
        if (key === "calendarPlanLevel" && payload.calendarPlanIncluded !== "yes") return;
        if (key === "ledScreenDetails" && payload.ledScreen !== "yes") return;
        if (key === "resultsDisplay" && payload.electronicJudging !== "yes") return;
        if (key === "soloRestrictionsDetails" && payload.soloRestrictions !== "yes") return;
        if (key === "liveStream" && payload.liveStreamIncluded !== "yes") return;
        blocks.push(fieldBlock(label, value, strings));
      });
      sectionPdfParts(section.title, blocks, sectionIndex).forEach((part) => content.push(part));
    });

    return content;
  }

  function buildDocDefinition(payload, logo) {
    const lng = payload.lang === "en" ? "en" : "ru";
    const strings = t(lng);
    const headerLine = pdfHeaderLine(payload, strings);

    return {
      info: {
        title: headerLine,
        author: "SOLO",
      },
      pageSize: "A4",
      pageMargins: [44, 32, 44, 48],
      pageBreakBefore(currentNode, followingNodesOnPage, nodesOnNextPage) {
        const id = currentNode && currentNode.id;
        if (currentNode.style !== "sectionTitle" || !id || !String(id).startsWith("section-title-")) {
          return false;
        }
        const bodyId = String(id).replace("section-title-", "section-body-");
        const bodyOnSamePage = followingNodesOnPage.some((node) => node.id === bodyId);
        if (bodyOnSamePage) {
          return false;
        }
        return nodesOnNextPage.some((node) => node.id === bodyId);
      },
      defaultStyle: {
        font: "Roboto",
        fontSize: 10,
        color: TEXT,
        lineHeight: 1.35,
      },
      footer(currentPage, pageCount) {
        return {
          margin: [44, 0, 44, 24],
          columns: [
            { text: "SOLO · solorussia.com", style: "footerLeft", width: "*" },
            {
              text: `${strings.page} ${currentPage} / ${pageCount}`,
              alignment: "right",
              style: "footerRight",
              width: "auto",
            },
          ],
        };
      },
      styles: {
        brandWord: { fontSize: 22, bold: true, color: BRAND },
        docTitle: { fontSize: 16, bold: true, margin: [0, 0, 0, 2] },
        meta: { fontSize: 9, color: MUTED },
        sectionTitle: {
          fontSize: 12,
          bold: true,
          color: BRAND,
          margin: [0, 4, 0, 4],
        },
        fieldLabel: {
          fontSize: 8.5,
          bold: true,
          color: LABEL_MUTED,
          letterSpacing: 0.04,
        },
        fieldValue: { fontSize: 10, color: TEXT },
        footerLeft: { fontSize: 8, color: MUTED },
        footerRight: { fontSize: 8, color: MUTED },
      },
      content: buildContent(payload, logo),
    };
  }

  async function generatePdfBlob(payload) {
    if (typeof pdfMake === "undefined") {
      throw new Error("pdfMake is not loaded");
    }
    const logo = await loadLogoDataUrl();
    const doc = buildDocDefinition(payload, logo);
    return new Promise((resolve, reject) => {
      try {
        const pdf = pdfMake.createPdf(doc);
        pdf.getBlob((blob) => resolve(blob));
      } catch (err) {
        reject(err);
      }
    });
  }

  function downloadPdf(payload) {
    return generatePdfBlob(payload).then((blob) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = CooperationFormData.pdfFilename(payload);
      a.click();
      URL.revokeObjectURL(url);
      return blob;
    });
  }

  window.CooperationPdf = {
    generatePdfBlob,
    downloadPdf,
  };
})();