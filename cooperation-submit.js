/* global CooperationFormData, CooperationPdf, COOPERATION_API_URL */
(function () {
  async function submitQuestionnaire(form) {
    const payload = CooperationFormData.collectQuestionnaireFromForm(form);
    const pdfBlob = await CooperationPdf.generatePdfBlob(payload);
    const filename = CooperationFormData.pdfFilename(payload);

    const endpoint = window.COOPERATION_API_URL;
    if (!endpoint || !String(endpoint).trim()) {
      return {
        ok: false,
        code: "NO_ENDPOINT",
        payload,
        pdfBlob,
        filename,
      };
    }

    const body = new FormData();
    body.append("payload", JSON.stringify(payload));
    body.append("lang", payload.lang);
    body.append("submittedAt", payload.submittedAt);
    body.append("pdf", pdfBlob, filename);

    const response = await fetch(endpoint, {
      method: "POST",
      body,
      credentials: "same-origin",
    });

    let data = null;
    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      data = await response.json();
    } else {
      const text = await response.text();
      data = { message: text };
    }

    if (!response.ok) {
      return {
        ok: false,
        code: "HTTP_ERROR",
        status: response.status,
        data,
        payload,
        pdfBlob,
        filename,
      };
    }

    return {
      ok: true,
      code: "OK",
      data,
      payload,
      pdfBlob,
      filename,
    };
  }

  window.CooperationSubmit = {
    submitQuestionnaire,
  };
})();