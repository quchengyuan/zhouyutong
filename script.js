const projects = {
  ipmyeon: {
    title: "입면",
    category: "Smart Product · UI · UX",
    image: "assets/project-ipmyeon.jpg",
    alt: "입면 스마트 수면 제품 프로젝트 이미지",
    summary:
      "몰입형 수면 환경과 다중 감각 경험을 통해 직장인의 불면증 문제를 완화하는 스마트 제품 프로젝트입니다.",
    tags: ["스마트 제품", "UI", "UX", "수면 경험", "다중 감각"],
    body: [
      "본 작품은 수면 경험을 향상시키고 몰입형 수면 환경을 조성함으로써 불면증과 아슬아슬한 건강 상태(아슬아슬한 건강 상태) 사이의 악순환을 깨뜨리는 데 중점을 둔다.",
      "현대 사회에서 생활 리듬이 지속적으로 빨라지는 배경 속에서 직장인들의 아슬아슬한 건강 문제가 점점 더 두드러지고 있으며, 그 중 불면증이 특히 두드러진 문제로 부각되고 있다.",
      "본 프로젝트는 다중 감각이 결합하는 몰입형 수면 경험을 통해 직장인들이 불면증 문제를 완화하고 아슬아슬한 건강 상태를 개선할 수 있도록 돕는 것을 목표로 한다."
    ]
  },
  mindchat: {
    title: "MindChat",
    category: "Service Design · Social Design",
    image: "assets/project-mindchat.jpg",
    alt: "MindChat 서비스 디자인 프로젝트 이미지",
    summary:
      "내향적인 고령층을 위한 친화적인 디지털 소통 환경과 정밀한 매칭 경험을 제안합니다.",
    tags: ["서비스 디자인", "소셜 디자인", "고령층", "디지털 접근성", "매칭"],
    body: [
      "본 작품은 내향적인 고령층의 사회적 고립 문제를 개선하는 데 초점을 맞추고 있으며, 디지털 도구를 활용해 이들을 위한 더욱 친화적인 사회적 환경을 구축하는 것을 목표로 한다.",
      "현재 고령층은 전반적으로 사회적 교류 기회가 줄어드는 문제에 직면해 있으며, 특히 내성적인 성향의 어르신들은 대면 소통 상황에서 심리적 장벽이나 신체적 제약으로 인해 사회에 적응하기 어려운 경우가 많다.",
      "이러한 문제를 해결하기 위해, 본 소프트웨어는 '간편한 상호작용, 정밀한 매칭'을 핵심 디자인 철학으로 삼고 있다.",
      "한편으로는 큰 글꼴, 높은 명암 대비 색상, 간결한 조작 인터페이스를 채택해 고령 사용자의 접근 장벽을 낮추고, 다른 한편으로는 관심사 선호도, 분석 기능을 통해 유사한 취미를 가진 고령 사용자들을 지능적으로 연결함으로써, 그들이 편안하고 안전한 온라인 환경에서 사회적 관계를 형성하고, 점차 오프라인 교류에 대한 자신감과 기회를 확장할 수 있도록 지원한다."
    ]
  },
  bob: {
    title: "Bob",
    category: "Interaction Device",
    image: "assets/project-bob.jpg",
    alt: "Bob 인터랙션 장치 프로젝트 이미지",
    summary:
      "시간 보상 행동과 도파민, 건강 문제의 관계를 체감하게 하는 인터랙티브 장치 프로젝트입니다.",
    tags: ["인터랙션 장치", "도파민", "시간 보상 행동", "시각화", "체험 디자인"],
    body: [
      "오늘날 빠르게 진행되는 사회 속에서 많은 사람들은 업무와 학업 스트레스, 여가 시간 부족 등의 문제로 인해 '시간 보상 행동'(예: 밤을 새워 일하는 것)을 통해 도파민으로 인한 쾌락을 추구하며, '밤을 새움 - 쾌락 - 건강 손상'이라는 악순환에 빠지게 된다.",
      "이에 본인은 인간의 뇌가 도파민에 의해 통제되는 상태를 시뮬레이션하는 인터랙티브 장치를 설계하였으며, '시간 보상 행동 - 도파민 분비 - 인체 건강 문제 사이의 내재적 연관성'을 구체적으로 시각화함으로써, 사람들이 이러한 요소들이 어떻게 상호작용하는지를 직관적으로 이해하고, 이 사회적 현상을 체감할 수 있도록 하였다."
    ]
  }
};

const body = document.body;
const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = [...document.querySelectorAll(".nav-link")];
const sections = [...document.querySelectorAll("[data-section]")];
const revealItems = [...document.querySelectorAll(".reveal")];
const modal = document.querySelector("[data-modal]");
const modalImage = document.querySelector("[data-modal-image]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalCategory = document.querySelector("[data-modal-category]");
const modalSummary = document.querySelector("[data-modal-summary]");
const modalTags = document.querySelector("[data-modal-tags]");
const modalBody = document.querySelector("[data-modal-body]");
const modalLightboxButton = document.querySelector("[data-modal-lightbox]");
const lightbox = document.querySelector("[data-lightbox]");
const lightboxImage = document.querySelector("[data-lightbox-image]");

let activeProject = null;
let lastFocusedElement = null;

const setBodyLock = () => {
  const hasOpenLayer = modal.classList.contains("is-open") || lightbox.classList.contains("is-open");
  body.classList.toggle("is-locked", hasOpenLayer);
};

const closeMobileMenu = () => {
  header.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
};

const openModal = (projectId) => {
  const project = projects[projectId];
  if (!project) return;

  activeProject = project;
  lastFocusedElement = document.activeElement;
  modalImage.src = project.image;
  modalImage.alt = project.alt;
  modalTitle.textContent = project.title;
  modalCategory.textContent = project.category;
  modalSummary.textContent = project.summary;
  modalTags.replaceChildren(
    ...project.tags.map((tag) => {
      const pill = document.createElement("span");
      pill.textContent = tag;
      return pill;
    })
  );
  modalBody.replaceChildren(
    ...project.body.map((paragraph) => {
      const text = document.createElement("p");
      text.textContent = paragraph;
      return text;
    })
  );

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  setBodyLock();
  modal.querySelector("[data-close-modal]").focus();
};

const closeModal = () => {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  setBodyLock();
  if (lastFocusedElement) lastFocusedElement.focus();
};

const openLightbox = (src, alt = "확대 이미지") => {
  lightboxImage.src = src;
  lightboxImage.alt = alt;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  setBodyLock();
};

const closeLightbox = () => {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
  setBodyLock();
};

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 16);
});

menuToggle.addEventListener("click", () => {
  const isOpen = header.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

document.querySelectorAll("[data-project]").forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest("[data-lightbox-src]")) return;
    if (event.target.closest("[data-open-project]")) return;
    openModal(card.dataset.project);
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openModal(card.dataset.project);
    }
  });
});

document.querySelectorAll("[data-open-project]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    openModal(button.dataset.openProject);
  });
});

document.querySelectorAll("[data-lightbox-src]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    const image = button.querySelector("img");
    openLightbox(button.dataset.lightboxSrc, image?.alt);
  });
});

document.querySelectorAll("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", closeModal);
});

document.querySelectorAll("[data-close-lightbox]").forEach((button) => {
  button.addEventListener("click", closeLightbox);
});

modalLightboxButton.addEventListener("click", () => {
  if (!activeProject) return;
  openLightbox(activeProject.image, activeProject.alt);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (lightbox.classList.contains("is-open")) {
    closeLightbox();
    return;
  }
  if (modal.classList.contains("is-open")) closeModal();
  if (header.classList.contains("is-open")) closeMobileMenu();
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
);

revealItems.forEach((item) => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const currentLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      navLinks.forEach((link) => link.classList.toggle("is-active", link === currentLink));
    });
  },
  { threshold: 0.44 }
);

sections.forEach((section) => sectionObserver.observe(section));
