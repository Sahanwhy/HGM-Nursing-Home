/* ==========================================================================
   HGM NURSING HOME — Specialists Page Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('doc-search');
  const filterPills = document.querySelectorAll('.spec-pill');
  const deptGroups = document.querySelectorAll('.spec-dept-group');
  const docCards = document.querySelectorAll('.doc-card');
  const noResults = document.getElementById('no-results');

  let activeCategory = 'all';
  let searchQuery = '';

  // Filter function
  function filterDoctors() {
    let visibleCardsCount = 0;
    let visibleGroupsCount = 0;

    deptGroups.forEach(group => {
      const deptId = group.getAttribute('data-dept');
      const cardsInGroup = group.querySelectorAll('.doc-card');
      let visibleInGroup = 0;

      cardsInGroup.forEach(card => {
        const docName = card.getAttribute('data-name').toLowerCase();
        const docDept = card.getAttribute('data-dept-name').toLowerCase();
        const docDegree = card.getAttribute('data-degree').toLowerCase();

        const matchesCategory = (activeCategory === 'all' || deptId === activeCategory);
        const matchesSearch = searchQuery === '' || 
          docName.includes(searchQuery) || 
          docDept.includes(searchQuery) || 
          docDegree.includes(searchQuery);

        if (matchesCategory && matchesSearch) {
          card.classList.remove('hidden');
          visibleInGroup++;
          visibleCardsCount++;
        } else {
          card.classList.add('hidden');
        }
      });

      if (visibleInGroup > 0) {
        group.classList.remove('hidden');
        visibleGroupsCount++;
      } else {
        group.classList.add('hidden');
      }
    });

    if (noResults) {
      if (visibleCardsCount === 0) {
        noResults.style.display = 'block';
      } else {
        noResults.style.display = 'none';
      }
    }
  }

  // Pill click handlers
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      activeCategory = pill.getAttribute('data-target');
      filterDoctors();

      // If specific department pill clicked, smooth scroll to it
      if (activeCategory !== 'all') {
        const targetGroup = document.querySelector(`.spec-dept-group[data-dept="${activeCategory}"]`);
        if (targetGroup) {
          const navHeight = 140; // account for sticky nav & toolbar
          const elementPosition = targetGroup.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - navHeight;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Search input handler
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      filterDoctors();
    });
  }
});
