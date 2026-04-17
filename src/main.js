import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  // Smooth scroll
  document.getElementById('scroll-to-builder').addEventListener('click', () => {
    document.getElementById('bouquet-builder').scrollIntoView({ behavior: 'smooth' });
  });

  const flowerItems = document.querySelectorAll('.flower-item');
  const vaseContainer = document.getElementById('vase-container');
  const clearBtn = document.getElementById('clear-vase');
  const bloomBtn = document.getElementById('bloom-bouquet');
  
  let currentFlowers = [];

  const flowerData = {
    'sunflower': { icon: '🌻' },
    'tulip': { icon: '🌷' },
    'lily': { icon: '🌸' },
    'daisy': { icon: '🌼' },
    'hibiscus': { icon: '🌺' }
  };

  flowerItems.forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-flower');
      addFlowerToBouquet(type);
    });
  });

  function addFlowerToBouquet(type) {
    if (currentFlowers.length >= 10) {
      alert("This bouquet is blooming beautifully but is getting full! Try Sunburst Bloom.");
      return;
    }

    const { icon } = flowerData[type];
    const flowerEl = document.createElement('div');
    flowerEl.classList.add('vase-flower');
    flowerEl.innerHTML = icon;

    // Position them in a cluster at the top opening of the newspaper cone.
    // The vase-container holds them.
    const leftOffset = Math.random() * 180 - 90; // Spread horizontally wider
    const rotDec = Math.random() * 50 - 25; // Rotation tilt
    const heightOffset = Math.random() * 40 - 10; // Vertical offset

    flowerEl.style.left = `calc(50% - 4rem + ${leftOffset}px)`; // -4rem because 8rem font size
    flowerEl.style.bottom = `calc(10% + ${heightOffset}px)`;
    
    flowerEl.style.setProperty('--orig-rot', `rotate(${rotDec}deg)`);
    flowerEl.style.transform = `rotate(${rotDec}deg)`;
    flowerEl.style.zIndex = Math.floor(Math.random() * 8);

    flowerEl.addEventListener('mousedown', dragStart);

    vaseContainer.appendChild(flowerEl);
    currentFlowers.push(flowerEl);
  }

  // --- DRAG AND DROP LOGIC ---
  let isDragging = false;
  let currentFlower = null;
  let offsetX, offsetY;

  function dragStart(e) {
    if(e.button !== 0) return; // Only left click
    isDragging = true;
    currentFlower = e.target.closest('.vase-flower');
    
    const rect = currentFlower.getBoundingClientRect();
    const parentRect = vaseContainer.getBoundingClientRect();
    
    // Calculate offset inside the flower element
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;

    // Convert to top/left pixel coordinate absolute to container
    currentFlower.style.left = `${rect.left - parentRect.left}px`;
    currentFlower.style.top = `${rect.top - parentRect.top}px`;
    currentFlower.style.bottom = 'auto'; // Remove bottom to avoid conflict
    
    currentFlower.style.cursor = 'grabbing';
    currentFlower.style.zIndex = 50; 
    e.preventDefault();
  }

  document.addEventListener('mousemove', (e) => {
    if (!isDragging || !currentFlower) return;
    const parentRect = vaseContainer.getBoundingClientRect();
    currentFlower.style.left = `${e.clientX - parentRect.left - offsetX}px`;
    currentFlower.style.top = `${e.clientY - parentRect.top - offsetY}px`;
  });

  document.addEventListener('mouseup', () => {
    if (isDragging && currentFlower) {
      currentFlower.style.cursor = 'grab';
      currentFlower.style.zIndex = Math.floor(Math.random() * 8);
      isDragging = false;
      currentFlower = null;
    }
  });
  // -------------------------

  clearBtn.addEventListener('click', () => {
    const flowers = vaseContainer.querySelectorAll('.vase-flower');
    flowers.forEach(f => {
      f.style.opacity = '0';
      f.style.transform = 'translateY(-50px) scale(0)';
      setTimeout(() => f.remove(), 800);
    });
    currentFlowers = [];
    document.querySelector('.bouquet-container').classList.remove('blooming');
  });

  bloomBtn.addEventListener('click', () => {
    if (currentFlowers.length === 0) return;
    
    const wrapper = document.querySelector('.bouquet-container');
    wrapper.classList.add('blooming');
    
    createSunburst(wrapper);

    setTimeout(() => {
      wrapper.classList.remove('blooming');
      const flowers = vaseContainer.querySelectorAll('.vase-flower');
      flowers.forEach(f => {
        const currentRot = f.style.getPropertyValue('--orig-rot') || 'rotate(0deg)';
        f.style.transform = `scale(1.05) translateY(-5px) ${currentRot}`;
      });
    }, 4000);
  });

  function createSunburst(wrapper) {
    // Generate floating petals and sun rays
    for (let i = 0; i < 25; i++) {
      const p = document.createElement('div');
      p.style.position = 'absolute';
      const isPetal = Math.random() > 0.4;
      
      if (isPetal) {
        // Soft pink or yellow petal
        p.style.width = Math.random() * 15 + 10 + 'px';
        p.style.height = Math.random() * 8 + 5 + 'px';
        p.style.background = Math.random() > 0.5 ? 'var(--blossom-pink)' : 'var(--sun-yellow)';
        p.style.borderRadius = '50% 0 50% 0'; // Petal shape
        p.style.opacity = '0.8';
      } else {
        // Glowing sun ray/orb
        p.style.width = Math.random() * 8 + 4 + 'px';
        p.style.height = p.style.width;
        p.style.background = '#FFF';
        p.style.borderRadius = '50%';
        p.style.boxShadow = '0 0 15px 5px var(--sun-yellow)';
        p.style.opacity = '1';
      }

      p.style.left = `calc(50% + ${Math.random() * 200 - 100}px)`;
      p.style.bottom = `calc(40% + ${Math.random() * 200 - 50}px)`;
      p.style.pointerEvents = 'none';
      p.style.transition = 'all 3s cubic-bezier(0.25, 1, 0.5, 1)';
      p.style.zIndex = 30; // Fly in front of everything
      p.style.transform = `scale(0)`;

      wrapper.appendChild(p);

      setTimeout(() => {
        const xMove = Math.random() * 300 - 150;
        const yMove = -150 - Math.random() * 100;
        p.style.transform = `translate(${xMove}px, ${yMove}px) scale(${Math.random() * 1.5 + 0.5}) rotate(${Math.random() * 360}deg)`;
        if(isPetal) p.style.opacity = '0'; // Petals fade out slowly
      }, 50);

      setTimeout(() => {
        p.style.opacity = '0';
        setTimeout(() => p.remove(), 1000);
      }, 2000 + Math.random() * 1000);
    }
  }
});
