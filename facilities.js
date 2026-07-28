/**
 * HGM NURSING HOME — Facilities 3D Circular Slideshow Engine
 */

(function () {
  'use strict';

  // Comprehensive static fallback dataset matching exact directory contents
  const FALLBACK_DATA = [
    {
      folder: "ICU",
      title: "Intensive Care Unit (ICU)",
      tag: "Critical Care",
      desc: "24/7 cardiac monitoring, mechanical ventilation, and dedicated critical care nursing for high-acuity patients.",
      features: [
        "Advanced multipara vital monitoring",
        "24/7 dedicated critical care nursing staff",
        "Central oxygen & ventilation support",
        "Immediate emergency intervention readiness"
      ],
      images: [
        "WhatsApp Image 2026-07-23 at 1.28.47 PM.jpeg",
        "WhatsApp Image 2026-07-23 at 1.28.48 PM (1).jpeg",
        "WhatsApp Image 2026-07-23 at 1.28.48 PM.jpeg",
        "WhatsApp Image 2026-07-23 at 1.28.49 PM (1).jpeg",
        "WhatsApp Image 2026-07-23 at 1.28.49 PM (2).jpeg",
        "WhatsApp Image 2026-07-23 at 1.28.49 PM.jpeg"
      ]
    },
    {
      folder: "Operation ROOM",
      title: "Operation Theatre (OT)",
      tag: "Surgical Suite",
      desc: "Ultra-clean sterile surgical suites equipped with modern anesthesia workstations and high-intensity surgical lights.",
      features: [
        "Laminar airflow sterile environment",
        "Advanced surgical light & table setups",
        "Precision electrocautery & monitoring",
        "Dedicated post-operative recovery suite"
      ],
      images: [
        "WhatsApp Image 2026-07-23 at 1.29.05 PM.jpeg",
        "WhatsApp Image 2026-07-23 at 1.29.06 PM (1).jpeg",
        "WhatsApp Image 2026-07-23 at 1.29.06 PM.jpeg",
        "WhatsApp Image 2026-07-23 at 1.29.07 PM (1).jpeg",
        "WhatsApp Image 2026-07-23 at 1.29.07 PM (2).jpeg",
        "WhatsApp Image 2026-07-23 at 1.29.07 PM.jpeg",
        "WhatsApp Image 2026-07-23 at 1.29.08 PM (1).jpeg",
        "WhatsApp Image 2026-07-23 at 1.29.08 PM.jpeg",
        "WhatsApp Image 2026-07-23 at 1.29.09 PM (1).jpeg",
        "WhatsApp Image 2026-07-23 at 1.29.09 PM.jpeg"
      ]
    },
    {
      folder: "General laproscopy surgery",
      title: "General & Laparoscopic Surgery",
      tag: "Minimally Invasive",
      desc: "Minimally invasive keyhole surgical equipment for rapid recovery, minimal pain, and smaller incisions.",
      features: [
        "High-definition camera laparoscopic tower",
        "Minimally invasive abdominal & gall bladder surgeries",
        "Faster post-op recovery time",
        "Experienced surgical specialists"
      ],
      images: [
        "WhatsApp Image 2026-07-23 at 1.12.28 PM.jpeg",
        "WhatsApp Image 2026-07-23 at 1.12.29 PM (1).jpeg",
        "WhatsApp Image 2026-07-23 at 1.12.29 PM (2).jpeg",
        "WhatsApp Image 2026-07-23 at 1.12.29 PM.jpeg",
        "WhatsApp Image 2026-07-23 at 1.12.30 PM.jpeg"
      ]
    },
    {
      folder: "E.C.G ultrasound",
      title: "Dr. Bina Hazarika Ultrasound Centre & E.C.G",
      tag: "Diagnostics Specialist",
      desc: "High-resolution 3D/4D ultrasound imaging and cardiac ECG diagnostic services led by expert radiologist specialists.",
      features: [
        "High-precision ultrasound scanning",
        "Abdominal, pelvic & obstetrical Doppler imaging",
        "Digital 12-channel ECG analysis",
        "Prompt & accurate diagnostic reporting"
      ],
      images: [
        "WhatsApp Image 2026-07-23 at 1.16.03 PM (1).jpeg",
        "WhatsApp Image 2026-07-23 at 1.16.03 PM.jpeg",
        "WhatsApp Image 2026-07-23 at 1.16.04 PM (1).jpeg",
        "WhatsApp Image 2026-07-23 at 1.16.04 PM.jpeg",
        "WhatsApp Image 2026-07-23 at 1.16.05 PM (1).jpeg",
        "WhatsApp Image 2026-07-23 at 1.16.05 PM.jpeg"
      ]
    },
    {
      folder: "UROLOGY",
      title: "MB Stone Laser Centre (Urology)",
      tag: "Urology Specialist",
      desc: "State-of-the-art Holmium laser equipment for non-invasive kidney stone pulverization and urology treatment.",
      features: [
        "Advanced laser lithotripsy for kidney stones",
        "No major incision required",
        "Specialized urological consultations",
        "Day-care & short hospital stay options"
      ],
      images: [
        "WhatsApp Image 2026-07-23 at 2.01.41 PM (1).jpeg",
        "WhatsApp Image 2026-07-23 at 2.01.41 PM (2).jpeg",
        "WhatsApp Image 2026-07-23 at 2.01.41 PM.jpeg",
        "WhatsApp Image 2026-07-23 at 2.01.42 PM (1).jpeg",
        "WhatsApp Image 2026-07-23 at 2.01.42 PM.jpeg"
      ]
    },
    {
      folder: "Laboratory",
      title: "Pathology & Diagnostics Laboratory",
      tag: "Lab Diagnostics",
      desc: "Fully equipped automated clinical pathology laboratory delivering accurate hematology, biochemistry, and microbiology results.",
      features: [
        "Automated blood & biochemical analyzers",
        "Rapid turnaround time for emergency samples",
        "Strict quality control & calibration",
        "Comprehensive health checkup packages"
      ],
      images: [
        "WhatsApp Image 2026-07-23 at 1.42.35 PM (1).jpeg",
        "WhatsApp Image 2026-07-23 at 1.42.35 PM (2).jpeg",
        "WhatsApp Image 2026-07-23 at 1.42.35 PM.jpeg",
        "WhatsApp Image 2026-07-23 at 1.42.36 PM (2).jpeg",
        "WhatsApp Image 2026-07-23 at 1.42.36 PM.jpeg",
        "WhatsApp Image 2026-07-23 at 1.42.37 PM (1).jpeg",
        "WhatsApp Image 2026-07-23 at 1.42.37 PM (2).jpeg",
        "WhatsApp Image 2026-07-23 at 1.42.37 PM.jpeg"
      ]
    },
    {
      folder: "PICU baby room",
      title: "PICU & Pediatric Care Suite",
      tag: "Pediatric Care",
      desc: "Specialized Pediatric Intensive Care Unit tailored for newborns, infants, and young children with warm care.",
      features: [
        "Infant radiant warmers & incubators",
        "Specialized neonatal monitoring",
        "Gentle, child-friendly environment",
        "Pediatric medical specialists on call"
      ],
      images: [
        "WhatsApp Image 2026-07-23 at 1.35.50 PM (1).jpeg",
        "WhatsApp Image 2026-07-23 at 1.35.50 PM (2).jpeg",
        "WhatsApp Image 2026-07-23 at 1.35.50 PM.jpeg",
        "WhatsApp Image 2026-07-23 at 1.35.51 PM (1).jpeg",
        "WhatsApp Image 2026-07-23 at 1.35.51 PM.jpeg"
      ]
    },
    {
      folder: "X-RAY Room",
      title: "Digital X-Ray Diagnostic Unit",
      tag: "Radiology",
      desc: "High-frequency digital radiography for low-radiation, high-clarity skeletal and chest imaging.",
      features: [
        "High-definition digital radiographs",
        "Low radiation dosage imaging",
        "Instant digital picture archival",
        "Orthopedic & chest diagnostic views"
      ],
      images: [
        "WhatsApp Image 2026-07-23 at 1.19.11 PM.jpeg",
        "WhatsApp Image 2026-07-23 at 1.19.12 PM.jpeg",
        "WhatsApp Image 2026-07-23 at 1.19.13 PM (1).jpeg",
        "WhatsApp Image 2026-07-23 at 1.19.13 PM.jpeg",
        "WhatsApp Image 2026-07-23 at 1.19.14 PM.jpeg"
      ]
    },
    {
      folder: "AC Cabin",
      title: "Deluxe AC Cabin Rooms",
      tag: "Inpatient Accommodation",
      desc: "Private air-conditioned rooms designed for patient comfort and family privacy during hospital stays.",
      features: [
        "Individual air-conditioning control",
        "Private attached washroom & television",
        "Attendant bed & restful environment",
        "Nurse call system & room service"
      ],
      images: [
        "WhatsApp Image 2026-07-23 at 1.47.35 PM.jpeg",
        "WhatsApp Image 2026-07-23 at 1.47.36 PM (1).jpeg",
        "WhatsApp Image 2026-07-23 at 1.47.36 PM (2).jpeg",
        "WhatsApp Image 2026-07-23 at 1.47.36 PM.jpeg",
        "WhatsApp Image 2026-07-23 at 1.47.37 PM.jpeg"
      ]
    },
    {
      folder: "Normal Cabin",
      title: "Standard Inpatient Cabins",
      tag: "Inpatient Accommodation",
      desc: "Comfortable private rooms offering peaceful recovery for budget-conscious hospital stays.",
      features: [
        "Well-ventilated private room",
        "Dedicated attendant seating",
        "Continuous nursing monitoring",
        "Clean, hygienic setting"
      ],
      images: [
        "WhatsApp Image 2026-07-23 at 1.47.45 PM (1).jpeg",
        "WhatsApp Image 2026-07-23 at 1.47.45 PM (2).jpeg",
        "WhatsApp Image 2026-07-23 at 1.47.45 PM.jpeg"
      ]
    },
    {
      folder: "General ward(MALE)",
      title: "General Inpatient Wards",
      tag: "Inpatient Wards",
      desc: "Clean, spacious, and affordable inpatient ward facility with round-the-clock nursing care.",
      features: [
        "Spacious layout with privacy curtains",
        "24/7 nursing supervision",
        "Hygienic sanitation & regular housekeeping",
        "Affordable healthcare stay"
      ],
      images: [
        "WhatsApp Image 2026-07-23 at 1.41.58 PM (1).jpeg",
        "WhatsApp Image 2026-07-23 at 1.41.58 PM.jpeg",
        "WhatsApp Image 2026-07-23 at 1.41.59 PM.jpeg"
      ]
    }
  ];

  // Helper to build encoded image paths
  function buildImgUrl(folderName, fileName) {
    return 'images/' + encodeURIComponent(folderName) + '/' + encodeURIComponent(fileName);
  }

  /* ==========================================================================
     3D CIRCULAR ORBIT CAROUSEL CLASS
     ========================================================================== */
  class Orbit3DCarousel {
    constructor(options) {
      this.stage = options.stage;
      this.ring = options.ring;
      this.itemsData = options.itemsData || [];
      this.radius = options.radius || 360;
      this.cardWidth = options.cardWidth || 300;
      this.autoRotateSpeed = options.autoRotateSpeed || 0.18; // Degrees per frame
      this.isMini = options.isMini || false;
      this.cardClassName = options.cardClassName || 'card-3d';
      
      this.currentAngle = 0;
      this.targetAngle = 0;
      this.isPlaying = true;
      this.isDragging = false;
      this.startX = 0;
      this.startAngle = 0;
      this.animId = null;
      this.cards = [];

      this.init();
    }

    init() {
      if (!this.stage || !this.ring || this.itemsData.length === 0) return;

      this.renderCards();
      this.bindEvents();
      this.start();
    }

    renderCards() {
      this.ring.innerHTML = '';
      this.cards = [];
      const count = this.itemsData.length;
      const angleStep = 360 / count;

      this.itemsData.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = this.cardClassName;
        card.dataset.index = index;

        if (!this.isMini) {
          card.innerHTML = `
            <div class="card-3d__image-wrap">
              <img src="${item.imgSrc}" alt="${item.title}" loading="lazy" />
              <div class="card-3d__overlay"></div>
              <span class="card-3d__badge">${item.tag || 'Facility'}</span>
              <button type="button" class="card-3d__zoom-btn" title="View image">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
                </svg>
              </button>
            </div>
            <div class="card-3d__info">
              <p class="card-3d__dept">${item.deptName}</p>
              <h4 class="card-3d__title">${item.title}</h4>
            </div>
          `;
        } else {
          card.innerHTML = `
            <img src="${item.imgSrc}" alt="${item.caption || 'Facility Photo'}" loading="lazy" />
            <div class="sec-card-3d__caption">${item.caption || ('Photo ' + (index + 1))}</div>
          `;
        }

        // Click handler to zoom or focus card
        card.addEventListener('click', (e) => {
          if (this.isDragging) return;
          const idx = parseInt(card.dataset.index, 10);
          
          // If clicking zoom button or already front card, open lightbox
          const targetAngleForItem = -idx * (360 / count);
          const diff = (targetAngleForItem - (this.currentAngle % 360) + 540) % 360 - 180;
          
          if (Math.abs(diff) < 15 || e.target.closest('.card-3d__zoom-btn')) {
            openLightbox(this.itemsData, idx);
          } else {
            // Rotate card to front
            this.rotateTo(targetAngleForItem);
          }
        });

        this.ring.appendChild(card);
        this.cards.push({ element: card, baseAngle: index * angleStep });
      });

      this.updatePositions();
    }

    updatePositions() {
      const count = this.cards.length;
      if (count === 0) return;

      const angleStep = 360 / count;
      // Calculate continuous float index from angle
      let floatIndex = (-this.currentAngle / angleStep) % count;
      if (floatIndex < 0) floatIndex += count;

      const isMobile = window.innerWidth <= 768;
      const spacing = this.isMini ? (isMobile ? 180 : 340) : (isMobile ? 220 : 440);
      const maxVisibleOffset = isMobile ? 1.5 : 2.6;

      this.cards.forEach((cardObj, i) => {
        // Offset from current front card index (-count/2 to +count/2)
        let offset = (i - floatIndex + count) % count;
        if (offset > count / 2) offset -= count;

        const absOffset = Math.abs(offset);

        // Hide cards that are far back in the 3D orbit ring to prevent overflow and clutter
        if (absOffset > maxVisibleOffset) {
          cardObj.element.style.opacity = '0';
          cardObj.element.style.visibility = 'hidden';
          cardObj.element.style.display = 'none';
          cardObj.element.classList.remove('is-active');
          return;
        }

        cardObj.element.style.display = 'block';
        const sign = offset < 0 ? -1 : (offset > 0 ? 1 : 0);
        const normOffset = Math.min(absOffset, 2.5);

        // 3D Orbit Coordinates
        const x = sign * Math.pow(normOffset, 0.88) * spacing;
        const z = -Math.pow(normOffset, 1.35) * 170;
        const rotateY = -sign * Math.pow(normOffset, 0.85) * 28;
        const scale = Math.max(0.55, 1.0 - normOffset * 0.16);
        const opacity = Math.max(0, 1.0 - Math.pow(normOffset / 2.5, 1.8));
        const zIndex = Math.round(1000 - absOffset * 200);

        // Apply 3D transform
        cardObj.element.style.transform = `translate3d(${x.toFixed(1)}px, 0px, ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        cardObj.element.style.opacity = opacity.toFixed(3);
        cardObj.element.style.zIndex = zIndex;
        cardObj.element.style.visibility = 'visible';
        cardObj.element.style.pointerEvents = absOffset < 0.6 ? 'auto' : 'none';

        // Highlight active front card
        if (absOffset < 0.4) {
          cardObj.element.classList.add('is-active');
        } else {
          cardObj.element.classList.remove('is-active');
        }
      });
    }

    rotateTo(targetDeg) {
      this.targetAngle = targetDeg;
    }

    step(dir = 1) {
      const count = this.cards.length;
      if (count === 0) return;
      const angleStep = 360 / count;
      const nearestIdx = Math.round(-this.currentAngle / angleStep);
      const targetIdx = nearestIdx + dir;
      this.targetAngle = -targetIdx * angleStep;
    }

    bindEvents() {
      // Pause auto-rotate on hover
      this.stage.addEventListener('mouseenter', () => { this.isHovered = true; });
      this.stage.addEventListener('mouseleave', () => { 
        this.isHovered = false; 
        if (this.isDragging) this.isDragging = false;
      });

      // Mouse drag handlers
      const onPointerDown = (e) => {
        this.isDragging = true;
        this.startX = e.clientX || (e.touches && e.touches[0].clientX);
        this.startAngle = this.currentAngle;
        this.stage.style.cursor = 'grabbing';
      };

      const onPointerMove = (e) => {
        if (!this.isDragging) return;
        const x = e.clientX || (e.touches && e.touches[0].clientX);
        const dx = x - this.startX;
        this.currentAngle = this.startAngle + dx * 0.45;
        this.targetAngle = this.currentAngle;
        this.updatePositions();
      };

      const onPointerUp = () => {
        if (this.isDragging) {
          this.isDragging = false;
          this.stage.style.cursor = 'grab';
          // Snap to nearest card
          const count = this.cards.length;
          const angleStep = 360 / count;
          const nearestIdx = Math.round(-this.currentAngle / angleStep);
          this.targetAngle = -nearestIdx * angleStep;
        }
      };

      this.stage.addEventListener('mousedown', onPointerDown);
      window.addEventListener('mousemove', onPointerMove);
      window.addEventListener('mouseup', onPointerUp);

      this.stage.addEventListener('touchstart', onPointerDown, { passive: true });
      window.addEventListener('touchmove', onPointerMove, { passive: true });
      window.addEventListener('touchend', onPointerUp);
    }

    start() {
      const loop = () => {
        if (!this.isDragging) {
          const isMobile = window.innerWidth <= 768;
          const speed = isMobile ? this.autoRotateSpeed * 2.5 : this.autoRotateSpeed;
          const lerpFactor = isMobile ? 0.14 : 0.08;

          // Lerp angle towards target or auto-rotate
          if (Math.abs(this.targetAngle - this.currentAngle) > 0.05) {
            this.currentAngle += (this.targetAngle - this.currentAngle) * lerpFactor;
          } else if (this.isPlaying && !this.isHovered) {
            this.currentAngle -= speed;
            this.targetAngle = this.currentAngle;
          }
          this.updatePositions();
        }
        this.animId = requestAnimationFrame(loop);
      };
      loop();
    }
  }

  /* ==========================================================================
     LIGHTBOX CONTROLLER
     ========================================================================== */
  let currentLightboxGallery = [];
  let currentLightboxIdx = 0;

  function openLightbox(gallery, startIdx) {
    currentLightboxGallery = gallery;
    currentLightboxIdx = startIdx;

    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    updateLightboxContent();
  }

  function updateLightboxContent() {
    if (currentLightboxGallery.length === 0) return;
    const item = currentLightboxGallery[currentLightboxIdx];

    const img = document.getElementById('lightbox-img');
    const title = document.getElementById('lightbox-title');
    const meta = document.getElementById('lightbox-meta');

    if (img) img.src = item.imgSrc;
    if (title) title.textContent = item.title || item.deptName || 'Facility Image';
    if (meta) meta.textContent = `${item.deptName || 'HGM Facility'} • Photo ${currentLightboxIdx + 1} of ${currentLightboxGallery.length}`;
  }

  function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
    }
  }

  function setupLightboxEvents() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    const closeBtn = document.getElementById('lightbox-close');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        currentLightboxIdx = (currentLightboxIdx - 1 + currentLightboxGallery.length) % currentLightboxGallery.length;
        updateLightboxContent();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        currentLightboxIdx = (currentLightboxIdx + 1) % currentLightboxGallery.length;
        updateLightboxContent();
      });
    }

    window.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
      if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
    });
  }

  /* ==========================================================================
     PAGE INITIALIZATION
     ========================================================================== */
  async function initFacilitiesPage() {
    let departmentData = FALLBACK_DATA;

    // Try fetching live data from PHP API endpoint
    try {
      const res = await fetch('api/images.php');
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.folders && json.folders.length > 0) {
          // Merge API images with fallback text descriptors
          departmentData = json.folders.map(folderObj => {
            const match = FALLBACK_DATA.find(f => f.folder.toLowerCase() === folderObj.folder.toLowerCase());
            return {
              folder: folderObj.folder,
              title: match ? match.title : folderObj.folder,
              tag: match ? match.tag : 'Facility',
              desc: match ? match.desc : 'Facility images showcase at HGM Nursing Home.',
              features: match ? match.features : ['Modern healthcare infrastructure', 'Patient safety & hygienic standards'],
              images: folderObj.images
            };
          });
        }
      }
    } catch (err) {
      console.log('Serving embedded static facility database.');
    }

    // 1. Build Department Filter Bar Chips
    const filterContainer = document.getElementById('filter-bar');
    if (filterContainer) {
      filterContainer.innerHTML = `<button type="button" class="filter-chip active" data-target="all">All Departments</button>`;
      departmentData.forEach((dept, i) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'filter-chip';
        chip.dataset.target = `sec-${i}`;
        chip.innerHTML = `${dept.title} <span class="filter-chip__count">${dept.images.length}</span>`;
        filterContainer.appendChild(chip);
      });

      // Filter click behavior
      filterContainer.addEventListener('click', (e) => {
        const chip = e.target.closest('.filter-chip');
        if (!chip) return;
        filterContainer.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');

        const target = chip.dataset.target;
        if (target === 'all') {
          document.querySelectorAll('.dept-section').forEach(sec => sec.style.display = 'block');
        } else {
          document.querySelectorAll('.dept-section').forEach(sec => {
            if (sec.id === target) {
              sec.style.display = 'block';
              sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
              sec.style.display = 'none';
            }
          });
        }
      });
    }

    // 2. Build Master 3D Showcase items (select 1 featured photo per department for clean 3D spacing)
    const masterItems = [];
    departmentData.forEach(dept => {
      if (dept.images && dept.images.length > 0) {
        masterItems.push({
          deptName: dept.tag,
          title: dept.title,
          imgSrc: buildImgUrl(dept.folder, dept.images[0])
        });
      }
    });

    const masterStage = document.getElementById('master-3d-stage');
    const masterRing = document.getElementById('master-3d-ring');
    let masterCarousel = null;

    if (masterStage && masterRing && masterItems.length > 0) {
      // Adjust radius based on screen width
      const isMobile = window.innerWidth <= 768;
      const radius = isMobile ? 380 : 750;

      masterCarousel = new Orbit3DCarousel({
        stage: masterStage,
        ring: masterRing,
        itemsData: masterItems,
        radius: radius,
        autoRotateSpeed: 0.16,
        cardClassName: 'card-3d'
      });

      // Master Controls
      const prevBtn = document.getElementById('master-prev');
      const nextBtn = document.getElementById('master-next');
      const playBtn = document.getElementById('master-play');

      if (prevBtn) prevBtn.addEventListener('click', () => masterCarousel.step(-1));
      if (nextBtn) nextBtn.addEventListener('click', () => masterCarousel.step(1));
      if (playBtn) {
        playBtn.addEventListener('click', () => {
          masterCarousel.isPlaying = !masterCarousel.isPlaying;
          playBtn.querySelector('span').textContent = masterCarousel.isPlaying ? 'Pause Rotation' : 'Resume Rotation';
        });
      }
    }

    // 3. Build Department Individual Sections with 3D Circular Slideshows
    const deptSectionsContainer = document.getElementById('dept-sections-container');
    if (deptSectionsContainer) {
      deptSectionsContainer.innerHTML = '';

      departmentData.forEach((dept, secIdx) => {
        const sec = document.createElement('section');
        sec.className = 'dept-section';
        sec.id = `sec-${secIdx}`;

        const secItems = dept.images.map((imgName, imgIdx) => ({
          deptName: dept.title,
          title: `${dept.title} - Photo ${imgIdx + 1}`,
          caption: `Photo ${imgIdx + 1} of ${dept.images.length}`,
          imgSrc: buildImgUrl(dept.folder, imgName)
        }));

        sec.innerHTML = `
          <div class="section__inner">
            <div class="dept-section__grid">
              
              <div class="dept-info">
                <span class="dept-info__tag">${dept.tag}</span>
                <h3 class="dept-info__title">${dept.title}</h3>
                <p class="dept-info__desc">${dept.desc}</p>
                
                <ul class="dept-info__features">
                  ${dept.features.map(f => `
                    <li>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      ${f}
                    </li>
                  `).join('')}
                </ul>

                <div class="dept-info__actions">
                  <a href="index.html#visit" class="btn btn--primary">Book Appointment</a>
                  <button type="button" class="btn btn--ghost sec-view-all-btn" style="border-color: var(--ink-15); color: var(--ink);" data-sec="${secIdx}">
                    Explore Gallery (${dept.images.length})
                  </button>
                </div>
              </div>

              <div>
                <div class="sec-3d-stage" id="sec-stage-${secIdx}">
                  <div class="sec-3d-ring" id="sec-ring-${secIdx}"></div>
                </div>
                <div class="sec-controls">
                  <button type="button" class="sec-btn sec-prev" id="sec-prev-${secIdx}" title="Previous photo">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
                  </button>
                  <span style="font-family: var(--font-utility); letter-spacing: 0.08em; font-size: 0.9rem; color: var(--slate);">
                    3D CIRCULAR PATH
                  </span>
                  <button type="button" class="sec-btn sec-next" id="sec-next-${secIdx}" title="Next photo">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>
                  </button>
                </div>
              </div>

            </div>
          </div>
        `;

        deptSectionsContainer.appendChild(sec);

        // Instantiate Section 3D Orbit Carousel
        setTimeout(() => {
          const stage = document.getElementById(`sec-stage-${secIdx}`);
          const ring = document.getElementById(`sec-ring-${secIdx}`);
          const isMobile = window.innerWidth <= 768;
          const radius = isMobile ? 270 : 440;

          if (stage && ring && secItems.length > 0) {
            const secCarousel = new Orbit3DCarousel({
              stage: stage,
              ring: ring,
              itemsData: secItems,
              radius: radius,
              autoRotateSpeed: 0.14 + (secIdx % 3) * 0.04, // slight speed variation per department
              isMini: true,
              cardClassName: 'sec-card-3d'
            });

            const prevB = document.getElementById(`sec-prev-${secIdx}`);
            const nextB = document.getElementById(`sec-next-${secIdx}`);
            if (prevB) prevB.addEventListener('click', () => secCarousel.step(-1));
            if (nextB) nextB.addEventListener('click', () => secCarousel.step(1));
          }
        }, 50);
      });

      // View All button handler per section
      deptSectionsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.sec-view-all-btn');
        if (!btn) return;
        const secIdx = parseInt(btn.dataset.sec, 10);
        const dept = departmentData[secIdx];
        if (dept) {
          const gallery = dept.images.map((imgName, imgIdx) => ({
            deptName: dept.title,
            title: `${dept.title} - Photo ${imgIdx + 1}`,
            imgSrc: buildImgUrl(dept.folder, imgName)
          }));
          openLightbox(gallery, 0);
        }
      });
    }

    // 4. Setup Lightbox Events
    setupLightboxEvents();
  }

  // DOM Content Loaded bootstrap
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFacilitiesPage);
  } else {
    initFacilitiesPage();
  }

})();
