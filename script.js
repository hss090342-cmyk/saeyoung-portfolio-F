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
      let startX = 0;
      let startY = 0;
      let didSwipe = false;

      if (card.classList.contains("work-card--flippable")) {
        const flipButtons = card.querySelectorAll(".card-flip-btn");
        flipButtons.forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            card.classList.toggle("is-flipped");
          });
        });

        card.addEventListener("pointerdown", (e) => {
          startX = e.clientX;
          startY = e.clientY;
          didSwipe = false;
        });

        card.addEventListener("pointerup", (e) => {
          const dx = e.clientX - startX;
          const dy = e.clientY - startY;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            didSwipe = true;
            card.classList.toggle("is-flipped");
          }
        });
      }

      card.addEventListener("click", () => {
        if (didSwipe) {
          didSwipe = false;
          return;
        }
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

    // Architectural Field Trip Photos Lightbox
    const photoItems = document.querySelectorAll(".photo-item");
    photoItems.forEach((item) => {
      item.addEventListener("click", () => {
        const img = item.querySelector("img");
        if (!img) return;
        modalImg.src = img.src;
        modalImg.alt = img.alt || "Architectural field trip photo";
        modalMeta.textContent = "Architectural field trip photos";
        modalTitle.textContent = "";
        modalDesc.textContent = "";
        modal.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        closeModal();
      }
    });

    // Email & Phone Copy & Toast
    const copyEmailLink = document.getElementById("copy-email");
    const copyPhoneLink = document.getElementById("copy-phone");
    const toast = document.getElementById("toast");
    let toastTimer;

    function copyTextWithToast(text, message) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => { });
      } else {
        const tempInput = document.createElement("input");
        tempInput.value = text;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }

      if (message) {
        toast.textContent = message;
      }

      clearTimeout(toastTimer);
      toast.classList.add("show");
      toastTimer = setTimeout(() => {
        toast.classList.remove("show");
      }, 2000);
    }

    if (copyEmailLink) {
      copyEmailLink.addEventListener("click", (e) => {
        e.preventDefault();
        copyTextWithToast(copyEmailLink.textContent.trim(), "이메일 주소가 복사되었습니다.");
      });
    }

    if (copyPhoneLink) {
      copyPhoneLink.addEventListener("click", (e) => {
        e.preventDefault();
        copyTextWithToast(copyPhoneLink.textContent.trim(), "핸드폰 번호가 복사되었습니다.");
      });
    }
