
        // Récupérer le panier depuis le localStorage
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        
        // Mise à jour du compteur du panier
        function updateCartCount() {
            const cartCount = document.querySelector('.cart-count');
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            if (cartCount) {
                cartCount.textContent = totalItems;
            }
        }
        
        // Mettre à jour le dropdown du panier
        function updateCartDropdown() {
            const cartItemsContainer = document.querySelector('.cart-items-container');
            const cartTotalElement = document.querySelector('.cart-total');
            
            if (!cartItemsContainer || !cartTotalElement) return;
            
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = `
                    <div class="empty-cart">
                        <i class="fas fa-shopping-cart fa-2x mb-2"></i>
                        <p>Votre panier est vide</p>
                    </div>
                `;
                cartTotalElement.textContent = `Total: 0,00 €`;
                return;
            }
            
            let total = 0;
            let cartItemsHTML = '';
            
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                
                cartItemsHTML += `
                    <div class="cart-item d-flex align-items-center">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-image me-2">
                        <div class="flex-grow-1">
                            <h6 class="mb-0">${item.name}</h6>
                            <div class="d-flex justify-content-between align-items-center">
                                <span>${item.quantity} x ${item.price.toFixed(2)} €</span>
                                <span class="fw-bold">${itemTotal.toFixed(2)} €</span>
                            </div>
                        </div>
                        <button class="btn btn-sm remove-item" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                `;
            });
            
            cartItemsContainer.innerHTML = cartItemsHTML;
            cartTotalElement.textContent = `Total: ${total.toFixed(2)} €`;
        }
        
        // Données des témoignages
        const testimonials = [
            {
                name: "Michel D.",
                role: "Client fidèle",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80",
                text: "Je suis client depuis plus de 10 ans. La qualité des produits est toujours exceptionnelle et le conseil irréprochable. Le service client est à l'écoute et très réactif."
            },
            {
                name: "Sophie L.",
                role: "Gourmande passionnée",
                image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80",
                text: "La découverte de cette boutique a changé ma façon de cuisiner. Les produits sont d'une fraîcheur incomparable et d'une saveur exceptionnelle. Je recommande vivement !"
            },
            {
                name: "Pierre M.",
                role: "Chef cuisinier",
                image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80",
                text: "En tant que professionnel, je suis exigeant sur la qualité. Je me fournis exclusivement ici depuis 5 ans pour la qualité constante de leurs produits et leur fraîcheur incomparable."
            },
            {
                name: "Élodie T.",
                role: "Nouvelle cliente",
                image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80",
                text: "Service client remarquable ! On m'a guidée avec bienveillance dans mes choix et j'ai été conquise par la qualité des produits. Livraison rapide et soignée."
            },
            {
                name: "Antoine R.",
                role: "Client régulier",
                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80",
                text: "Des produits toujours frais et de première qualité. Le rapport qualité-prix est excellent. Je recommande cette boutique les yeux fermés."
            },
            {
                name: "Céline V.",
                role: "Foodista",
                image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100&q=80",
                text: "Une sélection de produits raffinés et de qualité. J'apprécie particulièrement leur engagement pour des produits locaux et responsables."
            }
        ];
        
        let visibleTestimonials = 4;
        
        // Afficher les témoignages
        function displayTestimonials() {
            const container = document.getElementById('testimonials-container');
            let testimonialsHTML = '';
            
            testimonials.slice(0, visibleTestimonials).forEach(testimonial => {
                testimonialsHTML += `
                    <div class="col-lg-6 testimonial-col">
                        <div class="testimonial-card">
                            <div class="testimonial-text">
                                <p>${testimonial.text}</p>
                            </div>
                            <div class="testimonial-author">
                                <img src="${testimonial.image}" alt="${testimonial.name}" class="testimonial-author-img">
                                <div>
                                    <h5 class="mb-0">${testimonial.name}</h5>
                                    <p class="text-muted mb-0">${testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            });
            
            container.innerHTML = testimonialsHTML;
            
            // Masquer le bouton "Voir plus" si tous les témoignages sont affichés
            const loadMoreButton = document.getElementById('load-more-testimonials');
            if (visibleTestimonials >= testimonials.length) {
                loadMoreButton.style.display = 'none';
            }
        }
        
        // Animation des compteurs statistiques
        function animateCounters() {
            const counters = document.querySelectorAll('.stat-number');
            const values = [12500, 350, 13, 28400];
            const durations = [2000, 1500, 1000, 2500];
            
            counters.forEach((counter, index) => {
                const endValue = values[index];
                const duration = durations[index];
                const startTime = performance.now();
                
                function updateCounter(currentTime) {
                    const elapsedTime = currentTime - startTime;
                    if (elapsedTime < duration) {
                        const progress = elapsedTime / duration;
                        const currentValue = Math.floor(progress * endValue);
                        counter.textContent = currentValue.toLocaleString();
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = endValue.toLocaleString();
                        counter.classList.add('counting');
                    }
                }
                
                requestAnimationFrame(updateCounter);
            });
        }
        
        // Vérifier si un élément est dans le viewport
        function isInViewport(element) {
            const rect = element.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        }
        
        // Initialiser la page
        document.addEventListener('DOMContentLoaded', function() {
            // Mettre à jour le panier
            updateCartCount();
            updateCartDropdown();
            
            // Afficher les témoignages
            displayTestimonials();
            
            // Gérer le bouton "Voir plus" pour les témoignages
            document.getElementById('load-more-testimonials').addEventListener('click', function() {
                visibleTestimonials += 2;
                displayTestimonials();
            });
            
            // Animation des compteurs statistiques lorsqu'ils deviennent visibles
            const statsSection = document.querySelector('.stats-section');
            let countersAnimated = false;
            
            function checkCountersVisibility() {
                if (!countersAnimated && isInViewport(statsSection)) {
                    animateCounters();
                    countersAnimated = true;
                    window.removeEventListener('scroll', checkCountersVisibility);
                }
            }
            
            window.addEventListener('scroll', checkCountersVisibility);
            // Vérifier une première fois au chargement
            checkCountersVisibility();
        });
