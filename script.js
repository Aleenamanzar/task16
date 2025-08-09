const milestones = [
  {
    title: "Application Submitted",
    desc: "Your application has been received and is under review.",
    icon: "📄",
    date: "Aug 1, 2025"
  },
  {
    title: "Orientation & Onboarding",
    desc: "Get introduced to the team and tools you'll use.",
    icon: "🎓",
    date: "Aug 10, 2025"
  },
  {
    title: "Skill-Building Tasks",
    desc: "Complete guided tasks to sharpen your skills.",
    icon: "🛠️",
    date: "Aug 15–22, 2025"
  },
  {
    title: "Real-World Projects",
    desc: "Work on impactful projects with mentorship.",
    icon: "💼",
    date: "Aug 23–Sep 15, 2025"
  },
  {
    title: "Final Evaluation",
    desc: "Showcase your progress and receive feedback.",
    icon: "📝",
    date: "Sep 16, 2025"
  },
  {
    title: "Certificate Issued",
    desc: "Celebrate your achievement with a certificate!",
    icon: "🏅",
    date: "Sep 20, 2025"
  }
];

function renderTimeline() {
  const timeline = document.getElementById('timeline');
  timeline.innerHTML = '';
  milestones.forEach((step, i) => {
    const el = document.createElement('div');
    el.className = 'timeline-step';
    el.innerHTML = `
      <div class="icon">${step.icon}</div>
      <div class="step-title">${step.title}</div>
      <div class="step-desc">${step.desc}</div>
      <div class="step-date">${step.date}</div>
    `;
    timeline.appendChild(el);
  });
}

function setTimelineLayout() {
  const timeline = document.getElementById('timeline');
  if (window.innerWidth < 700) {
    timeline.classList.add('vertical');
  } else {
    timeline.classList.remove('vertical');
  }
}

function scrollAnimations() {
  const steps = document.querySelectorAll('.timeline-step');
  steps.forEach((step, i) => {
    const rect = step.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      step.classList.add('visible');
    } else {
      step.classList.remove('visible');
    }
  });
}

function highlightCurrentStep() {
  const steps = document.querySelectorAll('.timeline-step');
  let current = -1;
  steps.forEach((step, i) => {
    const rect = step.getBoundingClientRect();
    if (rect.top < window.innerHeight/2) {
      current = i;
    }
    step.classList.remove('current');
  });
  if (current >= 0) steps[current].classList.add('current');
}

function handleBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (window.scrollY > 300) {
    btn.classList.add('visible');
  } else {
    btn.classList.remove('visible');
  }
}

document.getElementById('back-to-top').onclick = () => {
  window.scrollTo({top:0, behavior:'smooth'});
};

document.getElementById('theme-toggle').onclick = () => {
  document.body.classList.toggle('dark');
  document.getElementById('theme-toggle').textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
};

window.addEventListener('resize', setTimelineLayout);
window.addEventListener('scroll', () => {
  scrollAnimations();
  highlightCurrentStep();
  handleBackToTop();
});

document.addEventListener('DOMContentLoaded', () => {
  renderTimeline();
  setTimelineLayout();
  scrollAnimations();
  highlightCurrentStep();
  handleBackToTop();
});
