const guideKeys = ['pain', 'linear', 'plateau'];
function switchGuideTab(tabKey) {
  guideKeys.forEach(key => {
    const selected = key === tabKey;
    document.getElementById(`guide-panel-${key}`).classList.toggle('hidden', !selected);
    const button = document.getElementById(`tab-btn-${key}`);
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
}
document.querySelector('[role="tablist"]').addEventListener('keydown', event => {
  const index = guideKeys.indexOf(event.target.id.replace('tab-btn-', ''));
  if (index < 0 || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? 2 : (index + (event.key === 'ArrowRight' ? 1 : 2)) % 3;
  switchGuideTab(guideKeys[next]);
  document.getElementById(`tab-btn-${guideKeys[next]}`).focus();
});
    // Graph inspection
    function showGraphTip(type) {
      const detail = document.getElementById('graph-tip-detail');
      if (type === 'dip') {
        detail.innerHTML = '<strong>Why temporary dips occur:</strong> Testing higher loads, fatigue, or normal tissue adaptation can temporarily heighten sensitivity. It does <em>not</em> erase the capacity already built!';
      } else {
        detail.innerHTML = '<strong>Higher Baseline:</strong> Each rehabilitation progression cycle raises your body’s tolerance threshold higher than before.';
      }
    }

    // Ice Cube Slider
    const iceSteps = [
      { temp: '10°F', badge: 'Looks the same... but change is happening.', caption: 'At 10°F: Solid ice. Early exercises establish neural recruitment and joint tolerance.' },
      { temp: '20°F', badge: 'Looks the same... internal adaptations begin.', caption: 'At 20°F: Still looks unchanged on the surface, but cellular adaptation is underway.' },
      { temp: '25°F', badge: 'Looks the same... building movement capacity.', caption: 'At 25°F: Motor coordination and tissue tolerance are compounding.' },
      { temp: '30°F', badge: 'Approaching the adaptation threshold!', caption: 'At 30°F: You are very close to the breakthrough—consistency is key!' },
      { temp: '31°F', badge: 'Right at the edge of noticeable change!', caption: 'At 31°F: One step away from clear functional improvement.' },
      { temp: '32°F', badge: 'Then it transforms! Breakthrough achieved!', caption: 'At 32°F: Small unseen changes compound until meaningful breakthrough occurs!' }
    ];

    function setIceStep(index) {
      const idx = parseInt(index, 10);
      document.getElementById('ice-slider').value = idx;
      document.getElementById('ice-status-badge').textContent = iceSteps[idx].badge;
      document.getElementById('ice-caption').textContent = iceSteps[idx].caption;

      for (let i = 0; i < 6; i++) {
        const box = document.getElementById(`ice-box-${i}`);
        if (i === idx) {
          box.setAttribute('aria-pressed', String(i === idx));
        } else {
          box.setAttribute('aria-pressed', String(i === idx));
        }
      }
    }


setIceStep(0);
