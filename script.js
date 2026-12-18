    const header = document.getElementById("site-header");
    const themeButtons = document.querySelectorAll(".theme-btn");

    window.addEventListener("scroll", () => {
      if (window.scrollY > window.innerHeight * 0.75) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });

    themeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const theme = btn.getAttribute("data-set-theme");
        if (theme === "gallery") {
          document.documentElement.removeAttribute("data-theme");
        } else {
          document.documentElement.setAttribute("data-theme", theme);
        }
        themeButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    // Work Detail Modal
    const modal = document.getElementById("work-modal");
    const modalImg = document.getElementById("modal-img");
    const modalMeta = document.getElementById("modal-meta");
    const modalTitle = document.getElementById("modal-title");
    const modalDesc = document.getElementById("modal-desc");
    const modalClose = document.getElementById("modal-close");
    const workCards = document.querySelectorAll(".work-card");

    function openModal(card) {
      modalImg.src = card.dataset.image;
      modalImg.alt = card.dataset.title;
      modalMeta.textContent = card.dataset.meta;
      modalTitle.textContent = card.dataset.title;
      modalDesc.textContent = card.dataset.desc;
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      modal.classList.remove("open");
      document.body.style.overflow = "";
    }

    workCards.forEach((card) => {
      card.addEventListener("click", () => {
        if (card.dataset.href) {
          window.open(card.dataset.href, "_blank", "noopener,noreferrer");
          return;
        }
        openModal(card);
      });
    });

    modalClose.addEventListener("click", closeModal);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        closeModal();
      }
    });

    // Email Copy & Toast
    const copyEmailLink = document.getElementById("copy-email");
    const toast = document.getElementById("toast");
    let toastTimer;

    copyEmailLink.addEventListener("click", (e) => {
      e.preventDefault();
      const email = copyEmailLink.textContent.trim();

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(() => { });
      } else {
        const tempInput = document.createElement("input");
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }

      clearTimeout(toastTimer);
      toast.classList.add("show");
      toastTimer = setTimeout(() => {
        toast.classList.remove("show");
      }, 2000);
    });
