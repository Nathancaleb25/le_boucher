
        // Données des produits (simulées)
        const products = [
            {
                id: 1,
                name: "Bouteille Isotherme Élégante",
                price: 24.99,
                image: "https://via.placeholder.com/300x300?text=Bouteille",
                category: "bouteilles",
                rating: 4.5,
                description: "Bouteille isotherme de haute qualité, garde vos boissons chaudes ou froides pendant des heures."
            },
            {
                id: 2,
                name: "Organisateur de Bureau Moderne",
                price: 19.99,
                image: "https://via.placeholder.com/300x300?text=Organisateur",
                category: "organisation",
                rating: 4.2,
                description: "Organisateur de bureau avec plusieurs compartiments pour ranger vos fournitures."
            },
            {
                id: 3,
                name: "Set de Stylos Premium",
                price: 12.50,
                image: "https://via.placeholder.com/300x300?text=Stylos",
                category: "accessoires",
                rating: 4.7,
                description: "Set de 4 stylos à encre gel de haute qualité pour une écriture fluide."
            },
            {
                id: 4,
                name: "Calculatrice Professionnelle",
                price: 29.99,
                image: "https://via.placeholder.com/300x300?text=Calculatrice",
                category: "accessoires",
                rating: 4.0,
                description: "Calculatrice scientifique avec affichage LCD et nombreuses fonctions."
            },
            {
                id: 5,
                name: "Classeur Organisateur",
                price: 15.75,
                image: "https://via.placeholder.com/300x300?text=Classeur",
                category: "organisation",
                rating: 3.8,
                description: "Classeur avec intercalaires et pochettes pour une organisation optimale."
            },
            {
                id: 6,
                name: "Bouteille Sport 750ml",
                price: 18.50,
                image: "https://via.placeholder.com/300x300?text=Bouteille+Sport",
                category: "bouteilles",
                rating: 4.8,
                description: "Bouteille d'eau sportive, légère et résistante, parfaite pour les activités."
            },
            {
                id: 7,
                name: "Porte-Documents en Cuir",
                price: 45.00,
                image: "https://via.placeholder.com/300x300?text=Porte-Documents",
                category: "accessoires",
                rating: 4.9,
                description: "Porte-documents élégant en cuir véritable, parfait pour les professionnels."
            },
            {
                id: 8,
                name: "Set de Marqueurs Colorés",
                price: 14.99,
                image: "https://via.placeholder.com/300x300?text=Marqueurs",
                category: "accessoires",
                rating: 4.3,
                description: "Set de 12 marqueurs de différentes couleurs pour vos présentations."
            },
            {
                id: 9,
                name: "Range-Câbles Intelligent",
                price: 9.99,
                image: "https://via.placeholder.com/300x300?text=Range-Câbles",
                category: "organisation",
                rating: 4.1,
                description: "Organisateur de câbles pour garder votre bureau propre et ordonné."
            },
            {
                id: 10,
                name: "Bouteille Isotherme Grande Capacité",
                price: 32.99,
                image: "https://via.placeholder.com/300x300?text=Bouteille+Grande",
                category: "bouteilles",
                rating: 4.6,
                description: "Bouteille isotherme d'1 litre, idéale pour les longues journées."
            },
            {
                id: 11,
                name: "Bloc-Notes Magnétique",
                price: 8.50,
                image: "https://via.placeholder.com/300x300?text=Bloc-Notes",
                category: "accessoires",
                rating: 3.9,
                description: "Bloc-notes avec support magnétique pour votre frigo ou tableau."
            },
            {
                id: 12,
                name: "Boîte de Rangement Multifonction",
                price: 22.75,
                image: "https://via.placeholder.com/300x300?text=Boîte+Rangement",
                category: "organisation",
                rating: 4.4,
                description: "Boîte de rangement avec séparateurs amovibles pour s'adapter à vos besoins."
            }
        ];

        // Gestion du panier
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        
        // Mise à jour du compteur du panier
        function updateCartCount() {
            const cartCount = document.querySelector('.cart-count');
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = totalItems;
        }
        
        // Ajouter un produit au panier
        function addToCart(productId, quantity = 1) {
            const product = products.find(p => p.id === productId);
            if (!product) return;
            
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: quantity
                });
            }
            
            // Sauvegarder dans le localStorage
            localStorage.setItem('cart', JSON.stringify(cart));
            
            // Mettre à jour le compteur
            updateCartCount();
            
            // Mettre à jour le dropdown du panier
            updateCartDropdown();
            
            // Afficher une notification
            const toast = new bootstrap.Toast(document.getElementById('addedToCartToast'));
            toast.show();
        }
        
        // Mettre à jour le dropdown du panier
        function updateCartDropdown() {
            const cartItemsContainer = document.querySelector('.cart-items-container');
            const cartTotalElement = document.querySelector('.cart-total');
            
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
        
        // Supprimer un article du panier
        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            updateCartDropdown();
        }
        
        // Afficher les produits
        function displayProducts(productsToShow) {
            const productsContainer = document.getElementById('productsContainer');
            const productCount = document.getElementById('productCount');
            
            productCount.textContent = `${productsToShow.length} produits trouvés`;
            
            if (productsToShow.length === 0) {
                productsContainer.innerHTML = `
                    <div class="col-12 text-center py-5">
                        <i class="fas fa-search fa-3x mb-3 text-muted"></i>
                        <h4 class="text-muted">Aucun produit ne correspond à vos critères</h4>
                        <p>Essayez de modifier vos filtres ou votre recherche</p>
                    </div>
                `;
                return;
            }
            
            let productsHTML = '';
            
            productsToShow.forEach(product => {
                productsHTML += `
                    <div class="col-md-6 col-lg-4">
                        <div class="card product-card h-100">
                            <div class="position-relative">
                                <img src="${product.image}" class="card-img-top product-image" alt="${product.name}">
                                <span class="badge-new">Nouveau</span>
                                <div class="wishlist-icon">
                                    <i class="fas fa-heart"></i>
                                </div>
                            </div>
                            <div class="card-body d-flex flex-column">
                                <h5 class="card-title product-title">${product.name}</h5>
                                <p class="card-text flex-grow-1">${product.description}</p>
                                <div class="d-flex justify-content-between align-items-center mb-3">
                                    <span class="product-price">${product.price.toFixed(2)} €</span>
                                    <div class="rating">
                                        ${getStarRating(product.rating)}
                                        <span class="ms-1">(${product.rating})</span>
                                    </div>
                                </div>
                                <button class="btn btn-primary w-100 add-to-cart" data-product-id="${product.id}">
                                    <i class="fas fa-shopping-cart me-2"></i>Ajouter au panier
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            });
            
            productsContainer.innerHTML = productsHTML;
            
            // Ajouter les événements pour les boutons "Ajouter au panier"
            document.querySelectorAll('.add-to-cart').forEach(button => {
                button.addEventListener('click', function() {
                    const productId = parseInt(this.getAttribute('data-product-id'));
                    addToCart(productId);
                });
            });
        }
        
        // Obtenir le code HTML pour l'affichage des étoiles de notation
        function getStarRating(rating) {
            let stars = '';
            const fullStars = Math.floor(rating);
            const hasHalfStar = rating % 1 >= 0.5;
            
            for (let i = 0; i < fullStars; i++) {
                stars += '<i class="fas fa-star"></i>';
            }
            
            if (hasHalfStar) {
                stars += '<i class="fas fa-star-half-alt"></i>';
            }
            
            const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
            for (let i = 0; i < emptyStars; i++) {
                stars += '<i class="far fa-star"></i>';
            }
            
            return stars;
        }
        
        // Filtrer et trier les produits
        function filterAndSortProducts() {
            const searchTerm = document.getElementById('searchInput').value.toLowerCase();
            const selectedCategories = Array.from(document.querySelectorAll('.filter-category:checked')).map(cb => cb.value);
            const minPrice = parseFloat(document.getElementById('price-min').textContent);
            const maxPrice = parseFloat(document.getElementById('price-max').textContent);
            const ratingFilter = document.querySelector('input[name="ratingFilter"]:checked');
            const minRating = ratingFilter ? parseFloat(ratingFilter.value) : 0;
            const sortOption = document.getElementById('sortSelect').value;
            
            let filteredProducts = products.filter(product => {
                // Filtre par recherche
                const matchesSearch = product.name.toLowerCase().includes(searchTerm) || 
                                     product.description.toLowerCase().includes(searchTerm);
                
                // Filtre par catégorie
                const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
                
                // Filtre par prix
                const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
                
                // Filtre par note
                const matchesRating = product.rating >= minRating;
                
                return matchesSearch && matchesCategory && matchesPrice && matchesRating;
            });
            
            // Trier les produits
            switch(sortOption) {
                case 'price_asc':
                    filteredProducts.sort((a, b) => a.price - b.price);
                    break;
                case 'price_desc':
                    filteredProducts.sort((a, b) => b.price - a.price);
                    break;
                case 'rating':
                    filteredProducts.sort((a, b) => b.rating - a.rating);
                    break;
                case 'name':
                    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                    break;
                default:
                    // Par défaut, pas de tri particulier
                    break;
            }
            
            displayProducts(filteredProducts);
        }
        
        // Initialiser le slider de prix
        function initPriceSlider() {
            const priceSlider = document.getElementById('price-slider');
            const priceMin = document.getElementById('price-min');
            const priceMax = document.getElementById('price-max');
            
            // Trouver les prix min et max parmi tous les produits
            const minPrice = Math.floor(Math.min(...products.map(p => p.price)));
            const maxPrice = Math.ceil(Math.max(...products.map(p => p.price)));
            
            noUiSlider.create(priceSlider, {
                start: [minPrice, maxPrice],
                connect: true,
                range: {
                    'min': minPrice,
                    'max': maxPrice
                },
                step: 1
            });
            
            priceSlider.noUiSlider.on('update', function(values) {
                const min = Math.round(values[0]);
                const max = Math.round(values[1]);
                priceMin.textContent = `${min} €`;
                priceMax.textContent = `${max} €`;
            });
        }
        
        // Initialiser la page
        document.addEventListener('DOMContentLoaded', function() {
            // Initialiser le slider de prix
            initPriceSlider();
            
            // Afficher tous les produits au chargement
            displayProducts(products);
            
            // Mettre à jour le panier
            updateCartCount();
            updateCartDropdown();
            
            // Événements pour les filtres
            document.getElementById('applyFilters').addEventListener('click', filterAndSortProducts);
            document.getElementById('resetFilters').addEventListener('click', function() {
                // Réinitialiser les cases à cocher
                document.querySelectorAll('.filter-category').forEach(cb => cb.checked = false);
                
                // Réinitialiser le slider de prix
                const minPrice = Math.floor(Math.min(...products.map(p => p.price)));
                const maxPrice = Math.ceil(Math.max(...products.map(p => p.price)));
                document.getElementById('price-slider').noUiSlider.set([minPrice, maxPrice]);
                
                // Réinitialiser les filtres de note
                document.querySelectorAll('.filter-rating').forEach(rb => rb.checked = false);
                
                // Réinitialiser le tri
                document.getElementById('sortSelect').value = 'default';
                
                // Réinitialiser la recherche
                document.getElementById('searchInput').value = '';
                
                // Appliquer les filtres
                filterAndSortProducts();
            });
            
            // Événement pour la recherche
            document.getElementById('searchForm').addEventListener('submit', function(e) {
                e.preventDefault();
                filterAndSortProducts();
            });
            
            // Événement pour le tri
            document.getElementById('sortSelect').addEventListener('change', filterAndSortProducts);
            
            // Événements pour les filtres de catégorie et note
            document.querySelectorAll('.filter-category, .filter-rating').forEach(element => {
                element.addEventListener('change', filterAndSortProducts);
            });
        });
 