"use strict";

(function () {
  // Destino oficial fixo (evita Open Redirect)
  const WHATSAPP_NUMBER = "5561998170278";

  const ALLOWED_PERFIS = new Set([
    "Empresa / Pessoa Jurídica",
    "Pessoa Física",
  ]);

  const ALLOWED_MODALIDADES = new Set([
    "Online (Videoconferência)",
    "Presencial (Taguatinga/DF)",
  ]);

  const ALLOWED_AREAS = new Set([
    "Direito Empresarial e Societário",
    "Direito Tributário e Contencioso Fiscal",
    "Planejamento Sucessório e Holdings",
    "Contratos Empresariais / Energia Fotovoltaica",
    "Direito Cível / Família",
  ]);

  // Sanitiza texto removendo caracteres de controle invisíveis
  function sanitizeText(value, maxLength) {
    if (typeof value !== "string") return "";
    return value
      .replace(/[\x00-\x1f\x7f]/g, " ")
      // Remove controles bidirecionais/zero-width que poderiam falsificar a
      // ordem visual da mensagem enviada ao WhatsApp.
      .replace(/[\u061c\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, maxLength);
  }

  // Ano atual no rodapé
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Menu mobile acessível
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");

  if (navToggle && primaryNav) {
    function setMenu(open) {
      primaryNav.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute(
        "aria-label",
        open ? "Fechar menu de navegação" : "Abrir menu de navegação"
      );
    }

    navToggle.addEventListener("click", function (event) {
      event.stopPropagation();
      setMenu(!primaryNav.classList.contains("open"));
    });

    primaryNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    // Fecha com Escape e devolve o foco ao botão
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && primaryNav.classList.contains("open")) {
        setMenu(false);
        navToggle.focus();
      }
    });

    // Fecha ao clicar fora do menu
    document.addEventListener("click", function (event) {
      if (!primaryNav.classList.contains("open")) return;
      if (primaryNav.contains(event.target) || navToggle.contains(event.target)) return;
      setMenu(false);
    });
  }

  // Logo volta ao topo (o alvo #topo é o cabeçalho fixo e não rola por âncora)
  const brandLink = document.querySelector("a.brand");
  if (brandLink) {
    brandLink.addEventListener("click", function (event) {
      event.preventDefault();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      if (history.replaceState) history.replaceState(null, "", "#topo");
    });
  }

  // Acordeão FAQ acessível
  const faqButtons = document.querySelectorAll(".faq-question");
  faqButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const answer = btn.nextElementSibling;
      const icon = btn.querySelector(".faq-icon");

      btn.setAttribute("aria-expanded", String(!expanded));
      if (answer) {
        answer.hidden = expanded;
      }
      if (icon) {
        icon.textContent = expanded ? "+" : "−";
      }
    });
  });

  // Contador de caracteres do resumo
  const resumoInput = document.getElementById("resumo");
  const charCounter = document.getElementById("charCounter");

  if (resumoInput && charCounter) {
    resumoInput.addEventListener("input", function () {
      const len = resumoInput.value.length;
      charCounter.textContent = Math.min(len, 400) + " / 400 caracteres";
    });
  }

  // Formulário de pré-triagem segura -> WhatsApp
  const triageForm = document.getElementById("triageForm");
  const formFeedback = document.getElementById("formFeedback");
  const submitBtn = triageForm ? triageForm.querySelector('button[type="submit"]') : null;

  if (triageForm) {
    let sendLocked = false;

    triageForm.addEventListener("submit", function (event) {
      event.preventDefault();
      if (sendLocked) {
        return;
      }
      if (formFeedback) {
        formFeedback.textContent = "";
      }

      const nomeRaw = document.getElementById("nome")?.value || "";
      const perfilRaw = document.getElementById("perfil")?.value || "";
      const modalidadeRaw = document.getElementById("modalidade")?.value || "";
      const areaRaw = document.getElementById("area")?.value || "";
      const resumoRaw = document.getElementById("resumo")?.value || "";

      const nome = sanitizeText(nomeRaw, 80);
      const resumo = sanitizeText(resumoRaw, 400);

      if (nome.length < 2) {
        if (formFeedback) {
          formFeedback.textContent = "Informe seu nome ou o nome da empresa.";
        }
        document.getElementById("nome")?.focus();
        return;
      }

      if (
        !ALLOWED_PERFIS.has(perfilRaw) ||
        !ALLOWED_MODALIDADES.has(modalidadeRaw) ||
        !ALLOWED_AREAS.has(areaRaw)
      ) {
        if (formFeedback) {
          formFeedback.textContent = "Selecione opções válidas nos campos de triagem.";
        }
        return;
      }

      if (resumo.length < 10) {
        if (formFeedback) {
          formFeedback.textContent = "Escreva um breve resumo da demanda (mínimo de 10 caracteres).";
        }
        document.getElementById("resumo")?.focus();
        return;
      }

      const message = [
        "Olá, Dr. Douglas. Gostaria de solicitar atendimento jurídico.",
        "",
        "*Nome / Empresa:* " + nome,
        "*Perfil:* " + perfilRaw,
        "*Área de interesse:* " + areaRaw,
        "*Modalidade:* " + modalidadeRaw,
        "*Resumo:* " + resumo,
      ].join("\n");

      const whatsappUrl =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      // Evita abertura duplicada por duplo clique ou Enter repetido
      sendLocked = true;
      if (submitBtn) {
        submitBtn.disabled = true;
      }
      window.setTimeout(function () {
        sendLocked = false;
        if (submitBtn) {
          submitBtn.disabled = false;
        }
      }, 1200);
    });
  }
})();
