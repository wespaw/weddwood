const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav a");
const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");
const appointmentDateInput = document.querySelector("#appointment-date");
const appointmentTimeInput = document.querySelector("#appointment-time");
const timeSlotGrid = document.querySelector("#time-slot-grid");
const galleryCards = document.querySelectorAll(".gallery-card[data-project]");
const projectModal = document.querySelector("#project-modal");
const projectModalImage = document.querySelector("#project-modal-image");
const projectModalTitle = document.querySelector("#project-modal-title");
const projectModalDescription = document.querySelector("#project-modal-description");
const projectModalThumbs = document.querySelector("#project-modal-thumbs");
const modalCloseTargets = document.querySelectorAll("[data-close-modal]");

const projectGallery = {
  ceremony: {
    title: "Romantic Ceremony Styling",
    description:
      "A soft and romantic wedding setup designed around layered florals, elegant aisle framing, and a refined palette that photographed beautifully from every angle.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=80",
        alt: "Elegant ceremony styling with floral aisle details"
      },
      {
        src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
        alt: "Wedding ceremony setup with floral framing"
      },
      {
        src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80",
        alt: "Wedding details with romantic floral styling"
      }
    ]
  },
  reception: {
    title: "Modern Reception Spaces",
    description:
      "A reception concept focused on clean styling, premium table settings, and a guest-friendly layout that felt polished, spacious, and visually cohesive.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=80",
        alt: "Reception hall with modern wedding table styling"
      },
      {
        src: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1200&q=80",
        alt: "Wedding reception table details"
      },
      {
        src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
        alt: "Reception styling with candles and floral decor"
      }
    ]
  },
  roadshow: {
    title: "Roadshow Experiences",
    description:
      "A brand-facing setup created to draw attention quickly while keeping the presentation professional, polished, and aligned with a premium campaign impression.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=80",
        alt: "Roadshow setup with branded event styling"
      },
      {
        src: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
        alt: "Brand activation event with styled booth"
      },
      {
        src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
        alt: "Event audience at a branded activation"
      }
    ]
  },
  private: {
    title: "Private Celebration Details",
    description:
      "An intimate celebration concept built around personalized details, warm elegance, and carefully styled focal points for birthdays and milestone gatherings.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1400&q=80",
        alt: "Private celebration styling with elegant details"
      },
      {
        src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80",
        alt: "Decorated private event table setting"
      },
      {
        src: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=80",
        alt: "Birthday celebration decor details"
      }
    ]
  }
};

let activeProject = null;
let activeProjectIndex = 0;
const bookingStorageKey = "weddwood-booked-slots";
const timeSlots = [
  { value: "10:00", label: "10:00 AM - 12:00 PM" },
  { value: "12:00", label: "12:00 PM - 2:00 PM" },
  { value: "14:00", label: "2:00 PM - 4:00 PM" },
  { value: "16:00", label: "4:00 PM - 6:00 PM" }
];

const getBookedSlots = () => {
  try {
    return JSON.parse(window.localStorage.getItem(bookingStorageKey) || "{}");
  } catch {
    return {};
  }
};

const setBookedSlots = (bookings) => {
  window.localStorage.setItem(bookingStorageKey, JSON.stringify(bookings));
};

const renderTimeSlots = () => {
  if (!timeSlotGrid || !appointmentDateInput || !appointmentTimeInput) {
    return;
  }

  const selectedDate = appointmentDateInput.value;
  const bookings = getBookedSlots();
  const takenForDate = bookings[selectedDate] || [];

  timeSlotGrid.innerHTML = "";
  appointmentTimeInput.value = takenForDate.includes(appointmentTimeInput.value) ? "" : appointmentTimeInput.value;

  timeSlots.forEach((slot) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "time-slot";
    button.textContent = slot.label;
    button.dataset.value = slot.value;

    const isDisabled = !selectedDate || takenForDate.includes(slot.value);
    const isSelected = appointmentTimeInput.value === slot.value;

    if (isSelected) {
      button.classList.add("is-selected");
    }

    if (isDisabled) {
      button.disabled = true;
      button.classList.add("is-disabled");
    }

    button.addEventListener("click", () => {
      appointmentTimeInput.value = slot.value;
      renderTimeSlots();
    });

    timeSlotGrid.appendChild(button);
  });
};

if (appointmentDateInput) {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  appointmentDateInput.min = `${yyyy}-${mm}-${dd}`;
  appointmentDateInput.addEventListener("change", () => {
    appointmentTimeInput.value = "";
    renderTimeSlots();
  });
  renderTimeSlots();
}

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.classList.toggle("is-open", isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.classList.remove("is-open");
    });
  });
}

if (contactForm && formNote) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get("name")?.toString().trim() || "";
    const email = formData.get("email")?.toString().trim() || "";
    const eventType = formData.get("event")?.toString().trim() || "";
    const appointmentDate = formData.get("appointment_date")?.toString().trim() || "";
    const appointmentTime = formData.get("appointment_time")?.toString().trim() || "";

    if (!appointmentDate || !appointmentTime) {
      formNote.textContent = "Please choose an appointment date and available time slot before sending your enquiry.";
      return;
    }

    const bookings = getBookedSlots();
    const bookedForDate = bookings[appointmentDate] || [];

    if (bookedForDate.includes(appointmentTime)) {
      formNote.textContent = "That appointment slot has just been taken. Please choose another available time.";
      renderTimeSlots();
      return;
    }

    bookings[appointmentDate] = [...bookedForDate, appointmentTime];
    setBookedSlots(bookings);

    const message = [
      "New enquiry received from Weddwood website.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Event Type: ${eventType}`,
      `Appointment Date: ${appointmentDate}`,
      `Appointment Time: ${appointmentTime}`,
      "",
      "Message:",
      formData.get("message")?.toString().trim() || ""
    ].join("\n");

    const subject = encodeURIComponent(`New ${eventType} Enquiry - ${name}`);
    const body = encodeURIComponent(message);
    window.location.href = `mailto:weddwooddesign@gmail.com?subject=${subject}&body=${body}`;

    formNote.textContent = `Appointment reserved for ${appointmentDate} at ${appointmentTime}. Email draft opened for ${name}.`;

    contactForm.reset();
    appointmentTimeInput.value = "";
    renderTimeSlots();
  });
}

const renderProjectModal = () => {
  if (!projectModal || !projectModalImage || !projectModalTitle || !projectModalDescription || !projectModalThumbs) {
    return;
  }

  const project = projectGallery[activeProject];

  if (!project) {
    return;
  }

  const image = project.images[activeProjectIndex];
  projectModalTitle.textContent = project.title;
  projectModalDescription.textContent = project.description;
  projectModalImage.src = image.src;
  projectModalImage.alt = image.alt;

  projectModalThumbs.innerHTML = "";

  project.images.forEach((item, index) => {
    const thumbButton = document.createElement("button");
    thumbButton.type = "button";
    thumbButton.className = `project-thumb${index === activeProjectIndex ? " is-active" : ""}`;
    thumbButton.setAttribute("aria-label", `View image ${index + 1} for ${project.title}`);

    const thumbImage = document.createElement("img");
    thumbImage.src = item.src;
    thumbImage.alt = item.alt;

    thumbButton.appendChild(thumbImage);
    thumbButton.addEventListener("click", () => {
      activeProjectIndex = index;
      renderProjectModal();
    });

    projectModalThumbs.appendChild(thumbButton);
  });
};

const openProjectModal = (projectKey) => {
  if (!projectModal || !projectGallery[projectKey]) {
    return;
  }

  activeProject = projectKey;
  activeProjectIndex = 0;
  renderProjectModal();
  projectModal.classList.add("is-open");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

const closeProjectModal = () => {
  if (!projectModal) {
    return;
  }

  projectModal.classList.remove("is-open");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
};

galleryCards.forEach((card) => {
  card.addEventListener("click", () => {
    const projectKey = card.getAttribute("data-project");

    if (projectKey) {
      openProjectModal(projectKey);
    }
  });
});

modalCloseTargets.forEach((target) => {
  target.addEventListener("click", closeProjectModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeProjectModal();
  }
});

const setupCardFadeIn = () => {
  const cards = document.querySelectorAll(".gallery-card");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!cards.length || prefersReducedMotion) {
    return;
  }

  cards.forEach((card) => card.classList.add("fade-in-card"));

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -8% 0px"
    }
  );

  cards.forEach((card, index) => {
    card.style.transitionDelay = `${Math.min(index * 40, 220)}ms`;
    observer.observe(card);
  });
};

setupCardFadeIn();

if (window.gsap) {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    const heroItems = [
      ".hero .eyebrow",
      ".hero h1",
      ".hero-text",
      ".hero-actions",
      ".hero-points span",
      ".hero-trust article",
      ".hero-card",
      ".hero-photo"
    ];

    gsap.set(heroItems, { autoAlpha: 0, y: 30 });
    gsap.set(".hero-photo-accent", { x: -12 });
    gsap.set(".hero-photo-main", { x: 12 });

    const heroTimeline = gsap.timeline({
      defaults: { ease: "power2.out", duration: 1 },
      delay: 0.2
    });

    heroTimeline
      .to(".hero .eyebrow", { autoAlpha: 1, y: 0, duration: 0.85 })
      .to(".hero h1", { autoAlpha: 1, y: 0, duration: 1.1 }, "-=0.45")
      .to(".hero-text", { autoAlpha: 1, y: 0, duration: 0.9 }, "-=0.75")
      .to(".hero-actions", { autoAlpha: 1, y: 0, duration: 0.8 }, "-=0.65")
      .to(".hero-points span", { autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.08 }, "-=0.45")
      .to(".hero-trust article", { autoAlpha: 1, y: 0, duration: 0.75, stagger: 0.1 }, "-=0.5")
      .to(".hero-card", { autoAlpha: 1, y: 0, duration: 1 }, "-=0.8")
      .to(".hero-photo-accent", { autoAlpha: 1, y: 0, x: 0, duration: 0.9 }, "-=0.6")
      .to(".hero-photo-main", { autoAlpha: 1, y: 0, x: 0, duration: 1 }, "-=0.75");

    const revealElements = document.querySelectorAll(
      ".section-heading, .about-grid, .service-card, .gallery-card, .review-card, .contact-panel, .contact-form, .site-footer"
    );
    const scrollOutElements = document.querySelectorAll(
      ".section-heading, .about-grid, .service-card, .review-card, .contact-panel, .contact-form, .site-footer"
    );

    revealElements.forEach((element, index) => {
      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          toggleActions: "play none none none"
        },
        autoAlpha: 0,
        y: 24,
        duration: 0.85,
        delay: index % 3 === 0 ? 0.03 : 0,
        ease: "power2.out",
        clearProps: "transform,opacity,visibility"
      });

    });

    scrollOutElements.forEach((element) => {
      gsap.to(element, {
        scrollTrigger: {
          trigger: element,
          start: "top 15%",
          end: "bottom top",
          scrub: 1.2
        },
        y: -10,
        ease: "none"
      });
    });

    document.querySelectorAll(".button, .social-links a").forEach((item) => {
      item.addEventListener("mouseenter", () => {
        gsap.to(item, {
          y: -2,
          scale: 1.01,
          duration: 0.22,
          ease: "power2.out"
        });
      });

      item.addEventListener("mouseleave", () => {
        gsap.to(item, {
          y: 0,
          scale: 1,
          duration: 0.22,
          ease: "power2.out"
        });
      });
    });

    gsap.to(".hero-copy", {
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1.3
      },
      y: -36,
      ease: "none"
    });

    gsap.to(".hero-card", {
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1.3
      },
      y: -46,
      ease: "none"
    });

    gsap.to(".hero-photo-accent", {
      y: 6,
      repeat: -1,
      yoyo: true,
      duration: 4.8,
      ease: "sine.inOut"
    });

    gsap.to(".hero-photo-main", {
      y: -6,
      repeat: -1,
      yoyo: true,
      duration: 5.2,
      ease: "sine.inOut"
    });
  }
}
