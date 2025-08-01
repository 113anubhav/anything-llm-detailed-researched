
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: '#6366f1',
                        'primary-dark': '#4f46e5',
                        secondary: '#8b5cf6',
                        accent: '#06b6d4',
                        'bg-gradient-from': '#f9fafb',
                        'bg-gradient-to': '#f3f4f6',
                    },
                    fontFamily: {
                        sans: ['Inter', 'system-ui', 'sans-serif'],
                    },
                }
            }
        }
        
        document.addEventListener('DOMContentLoaded', () => {
            lucide.createIcons();
            
            // Add animation to sections when they come into view
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-fade-in');
                    }
                });
            }, { threshold: 0.1 });
            
            document.querySelectorAll('.animate-on-scroll').forEach(el => {
                el.classList.add('opacity-0', 'translate-y-4');
                observer.observe(el);
            });
        });
  