// Smooth scroll
document.querySelector('.btn').addEventListener('click', e => {
  e.preventDefault();
  document.getElementById('projects').scrollIntoView({ behavior:'smooth' });
});

// Animate skill bars on scroll
const skillFills = document.querySelectorAll('.skill-fill');
window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + window.innerHeight;
  document.querySelectorAll('.skill').forEach((skill, i) => {
    if(scrollPos > skill.offsetTop){
      skillFills[i].style.width = skillFills[i].getAttribute('style').replace('width:0','width:100%');
    }
  });
});

// Gallery upload functionality
const upload = document.getElementById('upload');
const gallery = document.getElementById('gallery');
upload.addEventListener('change', () => {
  const files = Array.from(upload.files);
  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = document.createElement('img');
      img.src = reader.result;
      gallery.appendChild(img);
    };
    reader.readAsDataURL(file);
  });
});

// Optional light/dark toggle
const toggleDark = () => document.body.classList.toggle('dark');