// BioSphere Marine Biodiversity Platform - Enhanced JavaScript with Functional AI ChatBot
class BioSphereApp {
    constructor() {
        // Your marine biodiversity data from Excel files
        this.data = {
            species_records: [
                {
                    id: 37,
                    species_name: "Caranx carangus",
                    family: "CARANGIDAE",
                    location: "Tuticorin",
                    region: "SE",
                    study_year_start: 1981,
                    study_year_end: 1983,
                    collection_method: "Gillnet",
                    sample_size: 288,
                    length_range_min: 394.0,
                    length_range_max: 449.0,
                    conservation_status: "Data Deficient",
                    habitat_depth: "Coastal waters"
                },
                {
                    id: 38,
                    species_name: "Carcharhinus sorrah",
                    family: "CARCHARHINIDAE",
                    location: "Tuticorin",
                    region: "SE",
                    study_year_start: 1990,
                    study_year_end: 1993,
                    collection_method: "Gillnet",
                    sample_size: 0,
                    length_range_min: 0.0,
                    length_range_max: 0.0,
                    conservation_status: "Data Deficient",
                    habitat_depth: "Coastal waters"
                },
                {
                    id: 35,
                    species_name: "Sardinella albella",
                    family: "CLUPEIDAE",
                    location: "Tuticorin",
                    region: "SE",
                    study_year_start: 2000,
                    study_year_end: 2008,
                    collection_method: "Trawlnet",
                    sample_size: 0,
                    length_range_min: 0.0,
                    length_range_max: 0.0,
                    conservation_status: "Data Deficient",
                    habitat_depth: "Coastal waters"
                },
                {
                    id: 35,
                    species_name: "Sardinella gibbosa",
                    family: "CLUPEIDAE",
                    location: "Tuticorin",
                    region: "SE",
                    study_year_start: 2000,
                    study_year_end: 2008,
                    collection_method: "Trawlnet",
                    sample_size: 0,
                    length_range_min: 0.0,
                    length_range_max: 0.0,
                    conservation_status: "Data Deficient",
                    habitat_depth: "Coastal waters"
                },
                {
                    id: 35,
                    species_name: "Sardinella longiceps",
                    family: "CLUPEIDAE",
                    location: "Tuticorin",
                    region: "SE",
                    study_year_start: 2000,
                    study_year_end: 2008,
                    collection_method: "Trawlnet",
                    sample_size: 0,
                    length_range_min: 0.0,
                    length_range_max: 0.0,
                    conservation_status: "Data Deficient",
                    habitat_depth: "Coastal waters"
                },
                {
                    id: 35,
                    species_name: "Sardinella sirm",
                    family: "CLUPEIDAE",
                    location: "Tuticorin",
                    region: "SE",
                    study_year_start: 2000,
                    study_year_end: 2008,
                    collection_method: "Trawlnet",
                    sample_size: 0,
                    length_range_min: 0.0,
                    length_range_max: 0.0,
                    conservation_status: "Data Deficient",
                    habitat_depth: "Coastal waters"
                },
                {
                    id: 37,
                    species_name: "Ablennes hians",
                    family: "BELONIDAE",
                    location: "Tuticorin",
                    region: "SE",
                    study_year_start: 1990,
                    study_year_end: 1993,
                    collection_method: "Gillnet",
                    sample_size: 0,
                    length_range_min: 0.0,
                    length_range_max: 0.0,
                    conservation_status: "Data Deficient",
                    habitat_depth: "Coastal waters"
                },
                {
                    id: 37,
                    species_name: "Caranx ignobilis",
                    family: "CARANGIDAE",
                    location: "Tuticorin",
                    region: "SE",
                    study_year_start: 1984,
                    study_year_end: 1987,
                    collection_method: "Gillnet",
                    sample_size: 0,
                    length_range_min: 0.0,
                    length_range_max: 0.0,
                    conservation_status: "Data Deficient",
                    habitat_depth: "Coastal waters"
                }
            ],
            water_quality: [
                {
                    location: "Thoothukudi Fishing Harbour",
                    coordinates: {lat: 8.8001, lng: 78.1348},
                    parameters: {
                        sodium_mg_l: 7026.0,
                        calcium_mg_l: 348.0,
                        magnesium_mg_l: 984.0,
                        potassium_mg_l: 247.0,
                        chloride_mg_l: 17602.0,
                        ph: 8.26,
                        temperature_c: 33.4,
                        conductivity_ds_m: 40.6,
                        oil_grease_mg_l: 9.14
                    },
                    quality_assessment: "Moderate - High salinity levels",
                    monitoring_date: "2024-01-15"
                },
                {
                    location: "Chennai Marina Beach",
                    coordinates: {lat: 13.0458, lng: 80.2816},
                    parameters: {
                        sodium_mg_l: 6800.2,
                        calcium_mg_l: 342.1,
                        magnesium_mg_l: 965.3,
                        potassium_mg_l: 245.6,
                        chloride_mg_l: 16800.5,
                        ph: 8.15,
                        temperature_c: 31.8,
                        conductivity_ds_m: 38.9,
                        oil_grease_mg_l: 7.2
                    },
                    quality_assessment: "Good",
                    monitoring_date: "2024-01-15"
                },
                {
                    location: "Kochi Harbor",
                    coordinates: {lat: 9.9312, lng: 76.2673},
                    parameters: {
                        sodium_mg_l: 6950.8,
                        calcium_mg_l: 355.4,
                        magnesium_mg_l: 980.7,
                        potassium_mg_l: 242.3,
                        chloride_mg_l: 17200.1,
                        ph: 8.31,
                        temperature_c: 33.1,
                        conductivity_ds_m: 41.2,
                        oil_grease_mg_l: 10.8
                    },
                    quality_assessment: "Moderate",
                    monitoring_date: "2024-02-15"
                },
                {
                    location: "Visakhapatnam Port",
                    coordinates: {lat: 17.6868, lng: 83.2185},
                    parameters: {
                        sodium_mg_l: 6750.3,
                        calcium_mg_l: 338.8,
                        magnesium_mg_l: 945.2,
                        potassium_mg_l: 248.9,
                        chloride_mg_l: 16500.7,
                        ph: 7.95,
                        temperature_c: 32.4,
                        conductivity_ds_m: 37.6,
                        oil_grease_mg_l: 8.9
                    },
                    quality_assessment: "Poor",
                    monitoring_date: "2024-03-15"
                },
                {
                    location: "Mangalore Coast",
                    coordinates: {lat: 12.8697, lng: 74.8420},
                    parameters: {
                        sodium_mg_l: 7100.5,
                        calcium_mg_l: 351.2,
                        magnesium_mg_l: 998.4,
                        potassium_mg_l: 244.7,
                        chloride_mg_l: 17850.3,
                        ph: 8.22,
                        temperature_c: 34.2,
                        conductivity_ds_m: 42.1,
                        oil_grease_mg_l: 9.5
                    },
                    quality_assessment: "Good",
                    monitoring_date: "2024-04-15"
                }
            ],
            environmental_data: [
                {
                    species: "Caranx carangus",
                    ph_tolerance: "8 - 8.3",
                    optimal_ph_min: 8.0,
                    optimal_ph_max: 8.3,
                    tolerance_level: "Normal"
                },
                {
                    species: "Carcharhinus sorrah",
                    ph_tolerance: "8 - 8.3",
                    optimal_ph_min: 8.0,
                    optimal_ph_max: 8.3,
                    tolerance_level: "Normal"
                },
                {
                    species: "Sardinella albella",
                    ph_tolerance: "8 - 8.3",
                    optimal_ph_min: 8.0,
                    optimal_ph_max: 8.3,
                    tolerance_level: "Normal"
                },
                {
                    species: "Sardinella longiceps",
                    ph_tolerance: "8 - 8.3",
                    optimal_ph_min: 8.0,
                    optimal_ph_max: 8.3,
                    tolerance_level: "Normal"
                },
                {
                    species: "Sardinella sirm",
                    ph_tolerance: "8 - 8.3",
                    optimal_ph_min: 8.0,
                    optimal_ph_max: 8.3,
                    tolerance_level: "Normal"
                },
                {
                    species: "Ablennes hians",
                    ph_tolerance: "8 - 8.3",
                    optimal_ph_min: 8.0,
                    optimal_ph_max: 8.3,
                    tolerance_level: "Normal"
                },
                {
                    species: "Caranx ignobilis",
                    ph_tolerance: "8 - 8.3",
                    optimal_ph_min: 8.0,
                    optimal_ph_max: 8.3,
                    tolerance_level: "Normal"
                }
            ]
        };

        this.filteredSpecies = [...this.data.species_records];
        this.currentTheme = 'light';
        this.charts = {};
        
        // AI ChatBot Knowledge Base
        this.chatbotKnowledge = {
            species_info: {
                patterns: ['species', 'fish', 'marine life', 'animals', 'biodiversity', 'catalog', 'database'],
                responses: [
                    "Our database contains 9 marine species from the Southeast coast of India, including species from families like CARANGIDAE, CARCHARHINIDAE, CLUPEIDAE, and BELONIDAE. We have catalogued species like Caranx carangus (Horse-eye Jack), Carcharhinus sorrah (Spot-tail Shark), and various Sardinella species from Tuticorin waters.  All species in our database are currently classified as 'Data Deficient' for conservation status, highlighting the need for more research."
                ]
            },
            water_quality: {
                patterns: ['water quality', 'pollution', 'ph', 'temperature', 'salinity', 'monitoring', 'clean', 'contamination'],
                responses: [
                    "We monitor 5 coastal locations: Thoothukudi, Chennai, Kochi, Visakhapatnam, and Mangalore. Water quality ranges from Good to Poor across different stations. pH levels across all locations range from 7.95 to 8.31, which is within the optimal range (8.0-8.3) for most marine species we study. High chloride levels (16,500-17,850 mg/L) indicate normal marine salinity, while oil & grease levels vary from 7.2-10.8 mg/L indicating moderate pollution."
                ]
            },
            environmental_data: {
                patterns: ['environment', 'habitat', 'conditions', 'temperature', 'ph levels', 'tolerance'],
                responses: [
                    "All studied species show optimal pH tolerance between 8.0-8.3, indicating they prefer alkaline marine environments. Water temperatures across monitoring stations range from 31.8°C to 34.2°C, which is within acceptable ranges for tropical marine species. High conductivity levels (37.6-42.1 dS/m) indicate typical marine salinity conditions that support diverse marine life."
                ]
            },
            conservation: {
                patterns: ['conservation', 'protection', 'endangered', 'threatened', 'sustainability', 'ecosystem'],
                responses: [
                    "Currently, all 9 species in our database are classified as 'Data Deficient', meaning we need more research to determine their conservation status. Conservation efforts should focus on protecting coastal habitats, reducing pollution, and conducting more comprehensive population studies. Monitoring water quality is crucial for conservation as species like sharks and jacks are sensitive to environmental changes."
                ]
            },
            locations: {
                patterns: ['location', 'where', 'tuticorin', 'chennai', 'kochi', 'visakhapatnam', 'mangalore', 'coast'],
                responses: [
                    "Our primary study area is Tuticorin (Thoothukudi) in Tamil Nadu, where most species data was collected between 1981-2008. We monitor water quality across 5 coastal locations: Thoothukudi Fishing Harbour, Chennai Marina Beach, Kochi Harbor, Visakhapatnam Port, and Mangalore Coast. The Southeast coast of India provides diverse marine habitats supporting species from different families and ecological niches."
                ]
            },
            methodology: {
                patterns: ['how', 'method', 'study', 'research', 'collect', 'sample', 'data collection'],
                responses: [
                    "Species data is collected using various methods including gillnets and trawlnets, with sample sizes ranging from small populations to 288 specimens. Water quality monitoring involves measuring 9 key parameters: sodium, calcium, magnesium, potassium, chloride, pH, temperature, conductivity, and oil & grease levels. Our research spans multiple decades (1981-2008) to understand temporal changes in marine biodiversity and environmental conditions."
                ]
            }
        };

        this.conversationContext = [];
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupThemeToggle();
        this.setupDashboard();
        this.setupSpeciesDatabase();
        this.setupWaterQuality();
        this.setupEnvironmentalData();
        this.setupChatBot();
        this.renderDashboard();
    }

    setupNavigation() {
        const navItems = document.querySelectorAll('.nav__item');
        const sections = document.querySelectorAll('.section');

        navItems.forEach(item => {
            item.addEventListener('click', () => {
                const targetSection = item.dataset.section;
                
                // Update active nav item
                navItems.forEach(nav => nav.classList.remove('nav__item--active'));
                item.classList.add('nav__item--active');
                
                // Update active section
                sections.forEach(section => section.classList.remove('section--active'));
                document.getElementById(targetSection).classList.add('section--active');
                
                // Render section-specific content
                if (targetSection === 'species') this.renderSpeciesDatabase();
                if (targetSection === 'water-quality') this.renderWaterQuality();
                if (targetSection === 'environmental') this.renderEnvironmentalData();
            });
        });
    }

    setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        themeToggle.addEventListener('click', () => {
            this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', this.currentTheme);
            themeToggle.textContent = this.currentTheme === 'light' ? '🌙' : '☀️';
        });
    }

    setupDashboard() {
        // Dashboard setup is handled in renderDashboard
    }

    renderDashboard() {
        // Update metrics
        document.getElementById('totalSpecies').textContent = this.data.species_records.length;
        document.getElementById('monitoringStations').textContent = this.data.water_quality.length;
        
        // Render charts
        this.renderSpeciesChart();
        this.renderPHChart();
    }

    renderSpeciesChart() {
        const ctx = document.getElementById('speciesChart');
        if (!ctx) return;

        // Count species by family
        const familyCount = {};
        this.data.species_records.forEach(species => {
            familyCount[species.family] = (familyCount[species.family] || 0) + 1;
        });

        const colors = ['#2563eb', '#0891b2', '#059669', '#d97706', '#dc2626'];
        
        if (this.charts.species) {
            this.charts.species.destroy();
        }

        this.charts.species = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(familyCount),
                datasets: [{
                    data: Object.values(familyCount),
                    backgroundColor: colors,
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                }
            }
        });
    }

    renderPHChart() {
        const ctx = document.getElementById('phChart');
        if (!ctx) return;

        const species = this.data.environmental_data.map(item => item.species.split(' ')[0]);
        const phMin = this.data.environmental_data.map(item => item.optimal_ph_min);
        const phMax = this.data.environmental_data.map(item => item.optimal_ph_max);

        if (this.charts.ph) {
            this.charts.ph.destroy();
        }

        this.charts.ph = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: species,
                datasets: [{
                    label: 'Optimal pH Range',
                    data: phMin.map((min, i) => [min, phMax[i]]),
                    backgroundColor: 'rgba(37, 99, 235, 0.2)',
                    borderColor: '#2563eb',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 7.5,
                        max: 8.5,
                        title: {
                            display: true,
                            text: 'pH Level'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Species'
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    setupSpeciesDatabase() {
        const familyFilter = document.getElementById('familyFilter');
        const locationFilter = document.getElementById('locationFilter');
        const statusFilter = document.getElementById('statusFilter');
        const searchInput = document.getElementById('searchSpecies');

        // Populate filter options
        const families = [...new Set(this.data.species_records.map(s => s.family))];
        const locations = [...new Set(this.data.species_records.map(s => s.location))];
        const statuses = [...new Set(this.data.species_records.map(s => s.conservation_status))];

        families.forEach(family => {
            const option = document.createElement('option');
            option.value = family;
            option.textContent = family;
            familyFilter.appendChild(option);
        });

        locations.forEach(location => {
            const option = document.createElement('option');
            option.value = location;
            option.textContent = location;
            locationFilter.appendChild(option);
        });

        statuses.forEach(status => {
            const option = document.createElement('option');
            option.value = status;
            option.textContent = status;
            statusFilter.appendChild(option);
        });

        // Add event listeners
        [familyFilter, locationFilter, statusFilter, searchInput].forEach(element => {
            element.addEventListener('change', () => this.filterSpecies());
            element.addEventListener('input', () => this.filterSpecies());
        });
    }

    filterSpecies() {
        const familyFilter = document.getElementById('familyFilter').value;
        const locationFilter = document.getElementById('locationFilter').value;
        const statusFilter = document.getElementById('statusFilter').value;
        const searchTerm = document.getElementById('searchSpecies').value.toLowerCase();

        this.filteredSpecies = this.data.species_records.filter(species => {
            return (!familyFilter || species.family === familyFilter) &&
                   (!locationFilter || species.location === locationFilter) &&
                   (!statusFilter || species.conservation_status === statusFilter) &&
                   (!searchTerm || species.species_name.toLowerCase().includes(searchTerm));
        });

        this.renderSpeciesDatabase();
    }

    renderSpeciesDatabase() {
        const grid = document.getElementById('speciesGrid');
        if (!grid) return;

        grid.innerHTML = '';

        this.filteredSpecies.forEach(species => {
            const card = document.createElement('div');
            card.className = 'species-card';
            card.innerHTML = `
                <div class="species-card__header">
                    <h3 class="species-card__name">${species.species_name}</h3>
                    <p class="species-card__family">${species.family}</p>
                </div>
                <div class="species-card__details">
                    <div><strong>Location:</strong> ${species.location}</div>
                    <div><strong>Region:</strong> ${species.region}</div>
                    <div><strong>Study Period:</strong> ${species.study_year_start}-${species.study_year_end}</div>
                    <div><strong>Collection:</strong> ${species.collection_method}</div>
                    <div><strong>Sample Size:</strong> ${species.sample_size || 'N/A'}</div>
                    <div><strong>Status:</strong> ${species.conservation_status}</div>
                    <div><strong>Habitat:</strong> ${species.habitat_depth}</div>
                    <div><strong>Length Range:</strong> ${species.length_range_min}-${species.length_range_max} mm</div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    setupWaterQuality() {
        // Setup is handled in renderWaterQuality
    }

    renderWaterQuality() {
        const grid = document.getElementById('waterQualityGrid');
        if (!grid) return;

        grid.innerHTML = '';

        this.data.water_quality.forEach(station => {
            const card = document.createElement('div');
            card.className = 'water-quality-card';
            
            const statusClass = `water-quality-card__status--${station.quality_assessment.toLowerCase().split(' ')[0]}`;
            
            card.innerHTML = `
                <div class="water-quality-card__header">
                    <h3 class="water-quality-card__location">${station.location}</h3>
                    <p class="water-quality-card__coordinates">
                        ${station.coordinates.lat.toFixed(4)}°N, ${station.coordinates.lng.toFixed(4)}°E
                    </p>
                </div>
                <div class="water-quality-card__content">
                    <div class="water-quality-card__status ${statusClass}">
                        ${station.quality_assessment}
                    </div>
                    <div class="water-quality-card__parameters">
                        <div class="parameter-row">
                            <span class="parameter-name">pH Level</span>
                            <span class="parameter-value">${station.parameters.ph}</span>
                        </div>
                        <div class="parameter-row">
                            <span class="parameter-name">Temperature</span>
                            <span class="parameter-value">${station.parameters.temperature_c}°C</span>
                        </div>
                        <div class="parameter-row">
                            <span class="parameter-name">Conductivity</span>
                            <span class="parameter-value">${station.parameters.conductivity_ds_m} dS/m</span>
                        </div>
                        <div class="parameter-row">
                            <span class="parameter-name">Sodium</span>
                            <span class="parameter-value">${station.parameters.sodium_mg_l.toFixed(1)} mg/L</span>
                        </div>
                        <div class="parameter-row">
                            <span class="parameter-name">Chloride</span>
                            <span class="parameter-value">${station.parameters.chloride_mg_l.toFixed(1)} mg/L</span>
                        </div>
                        <div class="parameter-row">
                            <span class="parameter-name">Oil & Grease</span>
                            <span class="parameter-value">${station.parameters.oil_grease_mg_l} mg/L</span>
                        </div>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    setupEnvironmentalData() {
        // Setup is handled in renderEnvironmentalData
    }

    renderEnvironmentalData() {
        const ctx = document.getElementById('environmentalChart');
        if (!ctx) return;

        const species = this.data.environmental_data.map(item => item.species.split(' ')[0]);
        const phMin = this.data.environmental_data.map(item => item.optimal_ph_min);
        const phMax = this.data.environmental_data.map(item => item.optimal_ph_max);

        if (this.charts.environmental) {
            this.charts.environmental.destroy();
        }

        this.charts.environmental = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: species,
                datasets: [{
                    label: 'Min pH',
                    data: phMin,
                    backgroundColor: 'rgba(37, 99, 235, 0.6)',
                    borderColor: '#2563eb',
                    borderWidth: 1
                }, {
                    label: 'Max pH',
                    data: phMax,
                    backgroundColor: 'rgba(8, 145, 178, 0.6)',
                    borderColor: '#0891b2',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 7.5,
                        max: 8.5,
                        title: {
                            display: true,
                            text: 'pH Level'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Species'
                        }
                    }
                }
            }
        });
    }

    // AI ChatBot Implementation
    setupChatBot() {
        const chatbotToggle = document.getElementById('chatbotToggle');
        const chatbotContainer = document.getElementById('chatbotContainer');
        const chatbotClose = document.getElementById('chatbotClose');
        const chatbotInput = document.getElementById('chatbotInput');
        const chatbotSend = document.getElementById('chatbotSend');
        const chatbotMessages = document.getElementById('chatbotMessages');
        const quickActions = document.querySelectorAll('.quick-action');

        // Toggle chatbot
        chatbotToggle.addEventListener('click', () => {
            chatbotContainer.classList.toggle('chatbot__container--active');
        });

        chatbotClose.addEventListener('click', () => {
            chatbotContainer.classList.remove('chatbot__container--active');
        });

        // Send message
        const sendMessage = () => {
            const message = chatbotInput.value.trim();
            if (!message) return;

            this.addChatMessage(message, 'user');
            chatbotInput.value = '';

            // Generate AI response
            setTimeout(() => {
                const response = this.generateAIResponse(message);
                this.addChatMessage(response, 'bot');
            }, 1000 + Math.random() * 1000); // Simulate thinking time
        };

        chatbotSend.addEventListener('click', sendMessage);
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMessage();
        });

        // Quick actions
        quickActions.forEach(button => {
            button.addEventListener('click', () => {
                const question = button.dataset.question;
                this.addChatMessage(question, 'user');
                setTimeout(() => {
                    const response = this.generateAIResponse(question);
                    this.addChatMessage(response, 'bot');
                }, 1000);
            });
        });
    }

    addChatMessage(message, sender) {
        const messagesContainer = document.getElementById('chatbotMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `chatbot__message chatbot__message--${sender}`;
        
        const avatar = sender === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';
        
        messageDiv.innerHTML = `
            <div class="chatbot__avatar">${avatar}</div>
            <div class="chatbot__content">
                <p>${message}</p>
            </div>
        `;
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        // Store in conversation context
        this.conversationContext.push({
            message: message,
            sender: sender,
            timestamp: Date.now()
        });

        // Keep only last 10 messages for context
        if (this.conversationContext.length > 10) {
            this.conversationContext = this.conversationContext.slice(-10);
        }
    }

    generateAIResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        // Check for specific data requests
        if (message.includes('how many') || message.includes('count')) {
            if (message.includes('species')) {
                return `We currently have ${this.data.species_records.length} species in our database from ${new Set(this.data.species_records.map(s => s.family)).size} different families.`;
            }
            if (message.includes('location') || message.includes('station')) {
                return `We monitor ${this.data.water_quality.length} coastal locations: ${this.data.water_quality.map(w => w.location).join(', ')}.`;
            }
        }

        // Check for specific species queries
        const speciesNames = this.data.species_records.map(s => s.species_name.toLowerCase());
        const mentionedSpecies = speciesNames.find(species => message.includes(species.split(' ')[0]));
        
        if (mentionedSpecies) {
            const species = this.data.species_records.find(s => s.species_name.toLowerCase() === mentionedSpecies);
            return `${species.species_name} is a member of the ${species.family} family, studied in ${species.location} from ${species.study_year_start}-${species.study_year_end}. It was collected using ${species.collection_method} and is currently classified as "${species.conservation_status}".`;
        }

        // Check for water quality specific locations
        const locations = this.data.water_quality.map(w => w.location.toLowerCase());
        const mentionedLocation = locations.find(loc => message.includes(loc.split(' ')[0].toLowerCase()));
        
        if (mentionedLocation) {
            const station = this.data.water_quality.find(w => w.location.toLowerCase() === mentionedLocation);
            return `${station.location} has ${station.quality_assessment.toLowerCase()} water quality with pH ${station.parameters.ph}, temperature ${station.parameters.temperature_c}°C, and ${station.parameters.oil_grease_mg_l} mg/L of oil & grease contamination.`;
        }

        // Pattern-based responses
        for (const [category, data] of Object.entries(this.chatbotKnowledge)) {
            if (data.patterns.some(pattern => message.includes(pattern))) {
                const responses = data.responses;
                return responses[Math.floor(Math.random() * responses.length)];
            }
        }

        // Contextual responses based on recent conversation
        const recentMessages = this.conversationContext.slice(-3);
        const recentTopics = recentMessages.map(m => m.message.toLowerCase()).join(' ');

        if (recentTopics.includes('species') && (message.includes('more') || message.includes('tell me'))) {
            return "Our most studied species is Caranx carangus with 288 specimens collected. Most species were collected from Tuticorin waters using gillnets and trawlnets. Would you like to know about a specific species or family?";
        }

        if (recentTopics.includes('water') && (message.includes('why') || message.includes('how'))) {
            return "Water quality monitoring helps us understand habitat suitability for marine species. High salinity (chloride levels) is normal for marine environments, but elevated oil & grease levels indicate human impact on coastal ecosystems.";
        }

        // Default intelligent responses
        const defaultResponses = [
            "That's an interesting question about marine biodiversity! Our database focuses on Southeast Indian coastal species. Could you be more specific about what aspect interests you?",
            "Based on our data from Tuticorin and other coastal areas, I can provide insights about species distribution, water quality, or environmental conditions. What would you like to explore?",
            "Our BioSphere platform integrates species data with environmental monitoring. I can help you understand relationships between water quality and marine life. What specific information are you looking for?",
            "As a marine biodiversity assistant, I have detailed information about 9 species and 5 monitoring stations. Could you rephrase your question or ask about species identification, water parameters, or conservation status?",
            "I'm designed to help with marine research questions! Try asking about specific species like 'Tell me about Caranx carangus' or water quality like 'How is the pH in Chennai?'"
        ];

        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }
}

// Initialize the application when page loads
document.addEventListener('DOMContentLoaded', () => {
    new BioSphereApp();
});

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BioSphereApp;
}
