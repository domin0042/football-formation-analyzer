document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const baseFormationSelect = document.getElementById('base-formation');
    const transitionTypeSelect = document.getElementById('transition-type');
    const analyzeBtn = document.getElementById('analyze-btn');
    const playersContainer = document.getElementById('players-container');
    const analysisContent = document.getElementById('analysis-content');
    
    // ==================== FEATURE 2: Enhanced Formation System ====================
    const formations = {
        '4-4-2': {
            name: "Classic 4-4-2",
            description: "The traditional English formation emphasizing width and two strikers",
            manager: "Sir Alex Ferguson",
            teams: ["Manchester United 1999", "Leicester City 2016"],
            base: [
                { position: [50, 90], role: 'goalkeeper', number: 1, name: 'Goalkeeper' },
                { position: [20, 70], role: 'defender', number: 2, name: 'Right Back' },
                { position: [35, 70], role: 'defender', number: 5, name: 'Right CB' },
                { position: [65, 70], role: 'defender', number: 6, name: 'Left CB' },
                { position: [80, 70], role: 'defender', number: 3, name: 'Left Back' },
                { position: [15, 50], role: 'midfielder', number: 7, name: 'Right Mid' },
                { position: [35, 50], role: 'midfielder', number: 8, name: 'Central Mid' },
                { position: [65, 50], role: 'midfielder', number: 10, name: 'Central Mid' },
                { position: [85, 50], role: 'midfielder', number: 11, name: 'Left Mid' },
                { position: [40, 30], role: 'forward', number: 9, name: 'Striker' },
                { position: [60, 30], role: 'forward', number: 10, name: 'Striker' }
            ],
            attacking: [
                { position: [50, 90], role: 'goalkeeper', number: 1, name: 'Goalkeeper' },
                { position: [30, 75], role: 'defender', number: 2, name: 'Right Back' },
                { position: [50, 75], role: 'defender', number: 5, name: 'Right CB' },
                { position: [70, 75], role: 'defender', number: 6, name: 'Left CB' },
                { position: [15, 60], role: 'midfielder', number: 7, name: 'Right Mid' },
                { position: [35, 60], role: 'midfielder', number: 8, name: 'Central Mid' },
                { position: [65, 60], role: 'midfielder', number: 10, name: 'Central Mid' },
                { position: [85, 60], role: 'midfielder', number: 11, name: 'Left Mid' },
                { position: [40, 40], role: 'forward', number: 9, name: 'Striker' },
                { position: [60, 40], role: 'forward', number: 10, name: 'Striker' },
                { position: [50, 25], role: 'forward', number: 20, name: 'Support Striker' }
            ],
            defending: [
                { position: [50, 90], role: 'goalkeeper', number: 1, name: 'Goalkeeper' },
                { position: [25, 80], role: 'defender', number: 2, name: 'Right Back' },
                { position: [40, 80], role: 'defender', number: 5, name: 'Right CB' },
                { position: [60, 80], role: 'defender', number: 6, name: 'Left CB' },
                { position: [75, 80], role: 'defender', number: 3, name: 'Left Back' },
                { position: [20, 65], role: 'midfielder', number: 7, name: 'Right Mid' },
                { position: [40, 65], role: 'midfielder', number: 8, name: 'Central Mid' },
                { position: [60, 65], role: 'midfielder', number: 10, name: 'Central Mid' },
                { position: [80, 65], role: 'midfielder', number: 11, name: 'Left Mid' },
                { position: [35, 55], role: 'forward', number: 9, name: 'Striker' },
                { position: [65, 55], role: 'forward', number: 10, name: 'Striker' }
            ],
            analysis: {
                pros: [
                    "Balanced structure with good width coverage",
                    "Two strikers create constant pressure on opposition defense",
                    "Clear defensive and offensive responsibilities",
                    "Easy for players to understand their roles"
                ],
                cons: [
                    "Can be outnumbered in midfield against 3-man midfields",
                    "Limited creativity if central midfielders are defensive",
                    "Vulnerable to attacks through the middle"
                ],
                keyPlayers: ["Central Midfielders", "Wide Midfielders"],
                style: "Direct, Width-focused"
            }
        },

        '4-3-3': {
            name: "Attacking 4-3-3",
            description: "Offensive formation with three forwards and midfield control",
            manager: "Pep Guardiola",
            teams: ["Barcelona 2011", "Manchester City"],
            base: [
                { position: [50, 90], role: 'goalkeeper', number: 1, name: 'Goalkeeper' },
                { position: [20, 70], role: 'defender', number: 2, name: 'Right Back' },
                { position: [35, 70], role: 'defender', number: 4, name: 'Right CB' },
                { position: [65, 70], role: 'defender', number: 5, name: 'Left CB' },
                { position: [80, 70], role: 'defender', number: 3, name: 'Left Back' },
                { position: [30, 50], role: 'midfielder', number: 6, name: 'CDM' },
                { position: [50, 50], role: 'midfielder', number: 8, name: 'CM' },
                { position: [70, 50], role: 'midfielder', number: 10, name: 'CM' },
                { position: [20, 30], role: 'forward', number: 7, name: 'Right Wing' },
                { position: [50, 30], role: 'forward', number: 9, name: 'Striker' },
                { position: [80, 30], role: 'forward', number: 11, name: 'Left Wing' }
            ],
            attacking: [
                { position: [50, 90], role: 'goalkeeper', number: 1, name: 'Goalkeeper' },
                { position: [35, 75], role: 'defender', number: 2, name: 'Right Back' },
                { position: [50, 75], role: 'defender', number: 4, name: 'Right CB' },
                { position: [65, 75], role: 'defender', number: 5, name: 'Left CB' },
                { position: [25, 60], role: 'midfielder', number: 6, name: 'CDM' },
                { position: [50, 60], role: 'midfielder', number: 8, name: 'CM' },
                { position: [75, 60], role: 'midfielder', number: 10, name: 'CM' },
                { position: [15, 40], role: 'forward', number: 7, name: 'Right Wing' },
                { position: [40, 35], role: 'forward', number: 9, name: 'Striker' },
                { position: [65, 35], role: 'forward', number: 11, name: 'Left Wing' },
                { position: [50, 20], role: 'forward', number: 20, name: 'False 9' }
            ],
            analysis: {
                pros: [
                    "Excellent attacking options with three forwards",
                    "Strong presence in central midfield areas",
                    "Wingers provide width and stretching of opposition defense",
                    "Good pressing structure from the front"
                ],
                cons: [
                    "Can be vulnerable to counter-attacks if full-backs push high",
                    "Requires high work rate from wingers in defensive phases",
                    "Central striker can become isolated if midfield doesn't support"
                ],
                keyPlayers: ["Central Midfielder", "Wingers"],
                style: "Possession, High Press"
            }
        },

        '4-2-3-1': {
            name: "Modern 4-2-3-1",
            description: "Versatile formation with double pivot and attacking midfield trio",
            manager: "José Mourinho",
            teams: ["Real Madrid 2012", "Chelsea 2005", "Bayern Munich"],
            base: [
                { position: [50, 90], role: 'goalkeeper', number: 1, name: 'Goalkeeper' },
                { position: [20, 70], role: 'defender', number: 2, name: 'Right Back' },
                { position: [35, 70], role: 'defender', number: 4, name: 'Right CB' },
                { position: [65, 70], role: 'defender', number: 5, name: 'Left CB' },
                { position: [80, 70], role: 'defender', number: 3, name: 'Left Back' },
                { position: [35, 55], role: 'midfielder', number: 6, name: 'CDM' },
                { position: [65, 55], role: 'midfielder', number: 8, name: 'CDM' },
                { position: [20, 40], role: 'midfielder', number: 7, name: 'Right Wing' },
                { position: [50, 35], role: 'midfielder', number: 10, name: 'CAM' },
                { position: [80, 40], role: 'midfielder', number: 11, name: 'Left Wing' },
                { position: [50, 20], role: 'forward', number: 9, name: 'Striker' }
            ],
            attacking: [
                { position: [50, 90], role: 'goalkeeper', number: 1, name: 'Goalkeeper' },
                { position: [30, 75], role: 'defender', number: 2, name: 'Right Back' },
                { position: [50, 75], role: 'defender', number: 4, name: 'Right CB' },
                { position: [70, 75], role: 'defender', number: 5, name: 'Left CB' },
                { position: [25, 60], role: 'midfielder', number: 6, name: 'CDM' },
                { position: [40, 55], role: 'midfielder', number: 8, name: 'CDM' },
                { position: [60, 55], role: 'midfielder', number: 10, name: 'CAM' },
                { position: [75, 60], role: 'midfielder', number: 11, name: 'Left Wing' },
                { position: [15, 45], role: 'midfielder', number: 7, name: 'Right Wing' },
                { position: [50, 35], role: 'forward', number: 9, name: 'Striker' },
                { position: [85, 45], role: 'forward', number: 20, name: 'Support' }
            ],
            defending: [
                { position: [50, 90], role: 'goalkeeper', number: 1, name: 'Goalkeeper' },
                { position: [25, 80], role: 'defender', number: 2, name: 'Right Back' },
                { position: [40, 80], role: 'defender', number: 4, name: 'Right CB' },
                { position: [60, 80], role: 'defender', number: 5, name: 'Left CB' },
                { position: [75, 80], role: 'defender', number: 3, name: 'Left Back' },
                { position: [35, 65], role: 'midfielder', number: 6, name: 'CDM' },
                { position: [65, 65], role: 'midfielder', number: 8, name: 'CDM' },
                { position: [20, 55], role: 'midfielder', number: 7, name: 'Right Wing' },
                { position: [50, 60], role: 'midfielder', number: 10, name: 'CAM' },
                { position: [80, 55], role: 'midfielder', number: 11, name: 'Left Wing' },
                { position: [50, 45], role: 'forward', number: 9, name: 'Striker' }
            ],
            analysis: {
                pros: [
                    "Excellent balance between defense and attack",
                    "Two holding midfielders provide defensive stability",
                    "Attacking midfielder creates link between midfield and attack",
                    "Flexible in both offensive and defensive transitions"
                ],
                cons: [
                    "Can become too defensive if attacking midfielder doesn't push forward",
                    "Relies heavily on the number 10 for creativity",
                    "Wide players need high work rate to support both phases"
                ],
                keyPlayers: ["Central Attacking Midfielder", "Holding Midfielders"],
                style: "Balanced, Counter-Attacking"
            }
        },

        '3-5-2': {
            name: "Wing-back 3-5-2",
            description: "Formation emphasizing wing-backs and midfield dominance",
            manager: "Antonio Conte",
            teams: ["Inter Milan 2021", "Chelsea 2017", "Italy National Team"],
            base: [
                { position: [50, 90], role: 'goalkeeper', number: 1, name: 'Goalkeeper' },
                { position: [35, 70], role: 'defender', number: 2, name: 'Right CB' },
                { position: [50, 70], role: 'defender', number: 4, name: 'Central CB' },
                { position: [65, 70], role: 'defender', number: 5, name: 'Left CB' },
                { position: [15, 50], role: 'midfielder', number: 7, name: 'Right Wing-back' },
                { position: [30, 50], role: 'midfielder', number: 8, name: 'Central Mid' },
                { position: [50, 50], role: 'midfielder', number: 6, name: 'CDM' },
                { position: [70, 50], role: 'midfielder', number: 10, name: 'Central Mid' },
                { position: [85, 50], role: 'midfielder', number: 11, name: 'Left Wing-back' },
                { position: [40, 30], role: 'forward', number: 9, name: 'Striker' },
                { position: [60, 30], role: 'forward', number: 10, name: 'Striker' }
            ],
            attacking: [
                { position: [50, 90], role: 'goalkeeper', number: 1, name: 'Goalkeeper' },
                { position: [40, 75], role: 'defender', number: 2, name: 'Right CB' },
                { position: [50, 75], role: 'defender', number: 4, name: 'Central CB' },
                { position: [60, 75], role: 'defender', number: 5, name: 'Left CB' },
                { position: [10, 55], role: 'midfielder', number: 7, name: 'Right Wing-back' },
                { position: [30, 60], role: 'midfielder', number: 8, name: 'Central Mid' },
                { position: [50, 65], role: 'midfielder', number: 6, name: 'CDM' },
                { position: [70, 60], role: 'midfielder', number: 10, name: 'Central Mid' },
                { position: [90, 55], role: 'midfielder', number: 11, name: 'Left Wing-back' },
                { position: [35, 35], role: 'forward', number: 9, name: 'Striker' },
                { position: [65, 35], role: 'forward', number: 10, name: 'Striker' }
            ],
            defending: [
                { position: [50, 90], role: 'goalkeeper', number: 1, name: 'Goalkeeper' },
                { position: [30, 80], role: 'defender', number: 2, name: 'Right CB' },
                { position: [50, 80], role: 'defender', number: 4, name: 'Central CB' },
                { position: [70, 80], role: 'defender', number: 5, name: 'Left CB' },
                { position: [20, 65], role: 'midfielder', number: 7, name: 'Right Wing-back' },
                { position: [40, 70], role: 'midfielder', number: 8, name: 'Central Mid' },
                { position: [50, 75], role: 'midfielder', number: 6, name: 'CDM' },
                { position: [60, 70], role: 'midfielder', number: 10, name: 'Central Mid' },
                { position: [80, 65], role: 'midfielder', number: 11, name: 'Left Wing-back' },
                { position: [40, 55], role: 'forward', number: 9, name: 'Striker' },
                { position: [60, 55], role: 'forward', number: 10, name: 'Striker' }
            ],
            analysis: {
                pros: [
                    "Midfield dominance with 5 players in central areas",
                    "Wing-backs provide both width and defensive cover",
                    "Solid defensive base with three center-backs",
                    "Excellent for counter-attacking football"
                ],
                cons: [
                    "Vulnerable to attacks down the wings if wing-backs don't track back",
                    "Can be outnumbered in wide areas against 4-3-3",
                    "Requires extremely fit wing-backs"
                ],
                keyPlayers: ["Wing-backs", "Central Defensive Midfielder"],
                style: "Wing-play, Counter-Attacking"
            }
        },

        '3-4-3': {
            name: "Attacking 3-4-3",
            description: "Very offensive formation with three forwards and attacking wing-backs",
            manager: "Jürgen Klopp",
            teams: ["Liverpool 2020", "Chelsea 2017", "Barcelona"],
            base: [
                { position: [50, 90], role: 'goalkeeper', number: 1, name: 'Goalkeeper' },
                { position: [35, 70], role: 'defender', number: 2, name: 'Right CB' },
                { position: [50, 70], role: 'defender', number: 4, name: 'Central CB' },
                { position: [65, 70], role: 'defender', number: 5, name: 'Left CB' },
                { position: [20, 50], role: 'midfielder', number: 7, name: 'Right Mid' },
                { position: [40, 50], role: 'midfielder', number: 8, name: 'Central Mid' },
                { position: [60, 50], role: 'midfielder', number: 10, name: 'Central Mid' },
                { position: [80, 50], role: 'midfielder', number: 11, name: 'Left Mid' },
                { position: [25, 30], role: 'forward', number: 9, name: 'Right Wing' },
                { position: [50, 25], role: 'forward', number: 10, name: 'Striker' },
                { position: [75, 30], role: 'forward', number: 11, name: 'Left Wing' }
            ],
            attacking: [
                { position: [50, 90], role: 'goalkeeper', number: 1, name: 'Goalkeeper' },
                { position: [40, 75], role: 'defender', number: 2, name: 'Right CB' },
                { position: [50, 75], role: 'defender', number: 4, name: 'Central CB' },
                { position: [60, 75], role: 'defender', number: 5, name: 'Left CB' },
                { position: [10, 55], role: 'midfielder', number: 7, name: 'Right Mid' },
                { position: [35, 60], role: 'midfielder', number: 8, name: 'Central Mid' },
                { position: [65, 60], role: 'midfielder', number: 10, name: 'Central Mid' },
                { position: [90, 55], role: 'midfielder', number: 11, name: 'Left Mid' },
                { position: [20, 35], role: 'forward', number: 9, name: 'Right Wing' },
                { position: [50, 30], role: 'forward', number: 10, name: 'Striker' },
                { position: [80, 35], role: 'forward', number: 11, name: 'Left Wing' }
            ],
            defending: [
                { position: [50, 90], role: 'goalkeeper', number: 1, name: 'Goalkeeper' },
                { position: [30, 80], role: 'defender', number: 2, name: 'Right CB' },
                { position: [50, 80], role: 'defender', number: 4, name: 'Central CB' },
                { position: [70, 80], role: 'defender', number: 5, name: 'Left CB' },
                { position: [25, 65], role: 'midfielder', number: 7, name: 'Right Mid' },
                { position: [40, 70], role: 'midfielder', number: 8, name: 'Central Mid' },
                { position: [60, 70], role: 'midfielder', number: 10, name: 'Central Mid' },
                { position: [75, 65], role: 'midfielder', number: 11, name: 'Left Mid' },
                { position: [35, 55], role: 'forward', number: 9, name: 'Right Wing' },
                { position: [50, 50], role: 'forward', number: 10, name: 'Striker' },
                { position: [65, 55], role: 'forward', number: 11, name: 'Left Wing' }
            ],
            analysis: {
                pros: [
                    "Extremely potent attacking threat with three forwards",
                    "Midfield control with four central players",
                    "Wing-backs create overloads in wide areas",
                    "Excellent for high-pressing systems"
                ],
                cons: [
                    "Vulnerable to counter-attacks with only three defenders",
                    "Requires exceptional fitness levels from wing-backs",
                    "Can be exposed in defensive transitions"
                ],
                keyPlayers: ["Wing-backs", "Central Midfielders", "Front Three"],
                style: "High Press, Attacking Football"
            }
        },

        '5-3-2': {
            name: "Defensive 5-3-2",
            description: "Very solid defensive formation that transforms to 3-5-2 in attack",
            manager: "Diego Simeone",
            teams: ["Atlético Madrid", "Italy 2006", "Leicester City"],
            base: [
                { position: [50, 90], role: 'goalkeeper', number: 1, name: 'Goalkeeper' },
                { position: [20, 70], role: 'defender', number: 2, name: 'Right Wing-back' },
                { position: [35, 70], role: 'defender', number: 3, name: 'Right CB' },
                { position: [50, 70], role: 'defender', number: 4, name: 'Central CB' },
                { position: [65, 70], role: 'defender', number: 5, name: 'Left CB' },
                { position: [80, 70], role: 'defender', number: 6, name: 'Left Wing-back' },
                { position: [35, 50], role: 'midfielder', number: 7, name: 'Central Mid' },
                { position: [50, 50], role: 'midfielder', number: 8, name: 'Central Mid' },
                { position: [65, 50], role: 'midfielder', number: 10, name: 'Central Mid' },
                { position: [40, 30], role: 'forward', number: 9, name: 'Striker' },
                { position: [60, 30], role: 'forward', number: 11, name: 'Striker' }
            ],
            attacking: [
                { position: [50, 90], role: 'goalkeeper', number: 1, name: 'Goalkeeper' },
                { position: [10, 60], role: 'defender', number: 2, name: 'Right Wing-back' },
                { position: [35, 75], role: 'defender', number: 3, name: 'Right CB' },
                { position: [50, 75], role: 'defender', number: 4, name: 'Central CB' },
                { position: [65, 75], role: 'defender', number: 5, name: 'Left CB' },
                { position: [90, 60], role: 'defender', number: 6, name: 'Left Wing-back' },
                { position: [30, 55], role: 'midfielder', number: 7, name: 'Central Mid' },
                { position: [50, 60], role: 'midfielder', number: 8, name: 'Central Mid' },
                { position: [70, 55], role: 'midfielder', number: 10, name: 'Central Mid' },
                { position: [35, 35], role: 'forward', number: 9, name: 'Striker' },
                { position: [65, 35], role: 'forward', number: 11, name: 'Striker' }
            ],
            defending: [
                { position: [50, 90], role: 'goalkeeper', number: 1, name: 'Goalkeeper' },
                { position: [25, 80], role: 'defender', number: 2, name: 'Right Wing-back' },
                { position: [35, 85], role: 'defender', number: 3, name: 'Right CB' },
                { position: [50, 85], role: 'defender', number: 4, name: 'Central CB' },
                { position: [65, 85], role: 'defender', number: 5, name: 'Left CB' },
                { position: [75, 80], role: 'defender', number: 6, name: 'Left Wing-back' },
                { position: [35, 70], role: 'midfielder', number: 7, name: 'Central Mid' },
                { position: [50, 75], role: 'midfielder', number: 8, name: 'Central Mid' },
                { position: [65, 70], role: 'midfielder', number: 10, name: 'Central Mid' },
                { position: [40, 60], role: 'forward', number: 9, name: 'Striker' },
                { position: [60, 60], role: 'forward', number: 11, name: 'Striker' }
            ],
            analysis: {
                pros: [
                    "Extremely solid defensive structure with five defenders",
                    "Difficult to break down through central areas",
                    "Excellent for defensive organization and set pieces",
                    "Transforms into attacking formation when needed"
                ],
                cons: [
                    "Can be too defensive and lack attacking options",
                    "Relies heavily on counter-attacks for goals",
                    "Requires disciplined defensive organization"
                ],
                keyPlayers: ["Center-backs", "Wing-backs", "Target Striker"],
                style: "Defensive, Counter-Attacking, Organized"
            }
        }
    };

    // ==================== FEATURE 3: Team Colors & Kits ====================
    const teamStyles = {
        'default': { 
            primary: '#1e3c72', 
            secondary: '#ffffff',
            name: 'Default Blue',
            kitStyle: 'solid'
        },
        'barcelona': { 
            primary: '#a50044', 
            secondary: '#004d98',
            name: 'FC Barcelona',
            kitStyle: 'stripes'
        },
        'realmadrid': { 
            primary: '#ffffff', 
            secondary: '#004d98',
            name: 'Real Madrid',
            kitStyle: 'solid'
        },
        'manutd': { 
            primary: '#DA291C', 
            secondary: '#FBE122',
            name: 'Manchester United',
            kitStyle: 'solid'
        },
        'mancity': { 
            primary: '#6CABDD', 
            secondary: '#FFC659',
            name: 'Manchester City',
            kitStyle: 'solid'
        },
        'liverpool': { 
            primary: '#C8102E', 
            secondary: '#00B2A9',
            name: 'Liverpool',
            kitStyle: 'solid'
        },
        'chelsea': { 
            primary: '#034694', 
            secondary: '#D1D3D4',
            name: 'Chelsea',
            kitStyle: 'solid'
        },
        'arsenal': { 
            primary: '#EF0107', 
            secondary: '#FFFFFF',
            name: 'Arsenal',
            kitStyle: 'solid'
        },
        'bayern': { 
            primary: '#DC052D', 
            secondary: '#FFFFFF',
            name: 'Bayern Munich',
            kitStyle: 'solid'
        },
        'psg': { 
            primary: '#004170', 
            secondary: '#FFFFFF',
            name: 'PSG',
            kitStyle: 'solid'
        }
    };

    let currentTeam = 'default';
    let currentFormation = '4-4-2';
    let currentPhase = 'base';

    // ==================== FEATURE 4: Player Movement & Heat Maps ====================
    function showMovementLines(formation, fromPhase, toPhase) {
        const fromPositions = formations[formation][fromPhase];
        const toPositions = formations[formation][toPhase];
        
        // Clear existing lines
        document.querySelectorAll('.movement-line').forEach(line => line.remove());
        
        fromPositions.forEach((fromPlayer, index) => {
            const toPlayer = toPositions[index];
            const line = document.createElement('div');
            line.className = 'movement-line';
            line.style.left = `${fromPlayer.position[0]}%`;
            line.style.top = `${fromPlayer.position[1]}%`;
            
            const dx = toPlayer.position[0] - fromPlayer.position[0];
            const dy = toPlayer.position[1] - fromPlayer.position[1];
            const length = Math.sqrt(dx * dx + dy * dy) * 1.5;
            const angle = Math.atan2(dy, dx) * 180 / Math.PI;
            
            line.style.width = `${length}%`;
            line.style.transform = `rotate(${angle}deg)`;
            line.style.transformOrigin = '0 0';
            
            playersContainer.appendChild(line);
            
            // Remove line after animation
            setTimeout(() => {
                if (line.parentNode) {
                    line.remove();
                }
            }, 2000);
        });
    }

    // ==================== FEATURE 5: Real-time Formation Customization ====================
    function makePlayersDraggable() {
        const players = document.querySelectorAll('.player');
        
        players.forEach(player => {
            player.setAttribute('draggable', 'true');
            
            player.addEventListener('dragstart', (e) => {
                e.dataTransfer.setData('text/plain', player.id);
                player.classList.add('dragging');
            });
            
            player.addEventListener('dragend', () => {
                player.classList.remove('dragging');
                updateCustomFormation();
                addToHistory();
            });
        });
        
        playersContainer.addEventListener('dragover', (e) => {
            e.preventDefault();
        });
        
        playersContainer.addEventListener('drop', (e) => {
            e.preventDefault();
            const playerId = e.dataTransfer.getData('text/plain');
            const player = document.getElementById(playerId);
            
            if (!player) return;
            
            const pitchRect = playersContainer.getBoundingClientRect();
            const x = ((e.clientX - pitchRect.left) / pitchRect.width) * 100;
            const y = ((e.clientY - pitchRect.top) / pitchRect.height) * 100;
            
            player.style.left = `${Math.max(5, Math.min(95, x))}%`;
            player.style.top = `${Math.max(5, Math.min(95, y))}%`;
            
            updateCustomFormation();
            addToHistory();
        });
    }

    // ==================== FEATURE 6: Save & Share Formations ====================
    function saveCustomFormation() {
        const players = document.querySelectorAll('.player');
        const formation = Array.from(players).map(player => ({
            position: [
                parseFloat(player.style.left),
                parseFloat(player.style.top)
            ],
            role: player.classList[1],
            number: parseInt(player.textContent),
            name: player.getAttribute('data-name')
        }));
        
        localStorage.setItem('customFormation', JSON.stringify(formation));
        localStorage.setItem('customFormationTeam', currentTeam);
        showNotification('Formation saved successfully!', 'success');
    }

    function loadCustomFormation() {
        const saved = localStorage.getItem('customFormation');
        const savedTeam = localStorage.getItem('customFormationTeam');
        
        if (saved) {
            const formation = JSON.parse(saved);
            if (savedTeam) {
                currentTeam = savedTeam;
                updateTeamSelector();
            }
            renderCustomFormation(formation);
            showNotification('Custom formation loaded!', 'success');
        } else {
            showNotification('No saved formation found', 'warning');
        }
    }

    function renderCustomFormation(formation) {
        playersContainer.innerHTML = '';
        formation.forEach(player => {
            createPlayerElement(player);
        });
        makePlayersDraggable();
    }

    function updateCustomFormation() {
        // Update any custom formation logic here
        console.log('Formation updated with new positions');
    }

    // ==================== FEATURE 8: Real Manager Profiles ====================
    const managers = {
        'pep': {
            name: "Pep Guardiola",
            preferredFormations: ["4-3-3", "3-2-4-1"],
            philosophy: "Possession-based, high press, positional play",
            teams: ["Barcelona", "Bayern Munich", "Manchester City"],
            success: "Multiple Champions League and League titles",
            style: "Tiki-taka, Possession Dominance"
        },
        'klopp': {
            name: "Jürgen Klopp",
            preferredFormations: ["4-3-3", "4-2-3-1"],
            philosophy: "Gegenpressing, high intensity, vertical football",
            teams: ["Borussia Dortmund", "Liverpool"],
            success: "Champions League, Premier League, Bundesliga",
            style: "Heavy Metal Football, Counter-Press"
        },
        'ferguson': {
            name: "Sir Alex Ferguson",
            preferredFormations: ["4-4-2", "4-4-1-1"],
            philosophy: "Wing play, attacking football, strong mentality",
            teams: ["Manchester United"],
            success: "13 Premier League titles, 2 Champions Leagues",
            style: "Traditional 4-4-2, Wing Play"
        },
        'mourinho': {
            name: "José Mourinho",
            preferredFormations: ["4-2-3-1", "4-3-3"],
            philosophy: "Defensive organization, counter-attack, tactical discipline",
            teams: ["Chelsea", "Real Madrid", "Inter Milan"],
            success: "Multiple Champions League titles across clubs",
            style: "Park the Bus, Counter-Attack"
        },
        'conte': {
            name: "Antonio Conte",
            preferredFormations: ["3-5-2", "3-4-3"],
            philosophy: "Tactical discipline, wing-backs, aggressive pressing",
            teams: ["Juventus", "Chelsea", "Inter Milan"],
            success: "Multiple Serie A and Premier League titles",
            style: "3-5-2 System, Wing-back Focus"
        },
        'simeone': {
            name: "Diego Simeone",
            preferredFormations: ["4-4-2", "5-3-2"],
            philosophy: "Defensive solidity, counter-attack, team unity",
            teams: ["Atlético Madrid"],
            success: "La Liga, Europa League titles",
            style: "Defensive Organization, Counter-Attack"
        }
    };

    // ==================== FEATURE 9: Match Simulation ====================
    function simulateMatch(formationA, formationB, teamA = 'default', teamB = 'default') {
        const statsA = generateFormationStats(formationA);
        const statsB = generateFormationStats(formationB);
        
        // Team quality modifiers
        const teamModifiers = {
            'barcelona': 1.2,
            'realmadrid': 1.15,
            'manutd': 1.1,
            'mancity': 1.1,
            'liverpool': 1.1,
            'chelsea': 1.05,
            'arsenal': 1.05,
            'bayern': 1.15,
            'psg': 1.1,
            'default': 1.0
        };

        const teamAMod = teamModifiers[teamA] || 1.0;
        const teamBMod = teamModifiers[teamB] || 1.0;

        // Enhanced simulation logic
        const attackDiff = (statsA.attackingPotential * teamAMod) - (statsB.defensiveSolidity * teamBMod);
        const midfieldDiff = (statsA.midfieldControl * teamAMod) - (statsB.midfieldControl * teamBMod);
        
        const goalsA = Math.max(0, Math.floor((attackDiff + midfieldDiff + 60) / 40));
        const goalsB = Math.max(0, Math.floor((statsB.attackingPotential * teamBMod - statsA.defensiveSolidity * teamAMod + 60) / 40));

        return {
            score: `${goalsA} - ${goalsB}`,
            stats: { 
                formationA: { ...statsA, team: teamA },
                formationB: { ...statsB, team: teamB }
            },
            events: generateMatchEvents(formationA, formationB),
            winner: goalsA > goalsB ? 'Team A' : goalsB > goalsA ? 'Team B' : 'Draw',
            possession: calculatePossession(statsA, statsB)
        };
    }

    function generateFormationStats(formation) {
        const formationData = formations[formation];
        const basePositions = formationData.base;
        
        const defenders = basePositions.filter(p => p.role === 'defender').length;
        const midfielders = basePositions.filter(p => p.role === 'midfielder').length;
        const forwards = basePositions.filter(p => p.role === 'forward').length;

        // Calculate positions for better analysis
        const avgDefenderHeight = basePositions
            .filter(p => p.role === 'defender')
            .reduce((sum, p) => sum + p.position[1], 0) / defenders;

        const avgForwardHeight = basePositions
            .filter(p => p.role === 'forward')
            .reduce((sum, p) => sum + p.position[1], 0) / forwards;

        return {
            defensiveSolidity: Math.min(defenders * 15 + (avgDefenderHeight > 75 ? 10 : 0), 100),
            attackingPotential: Math.min(forwards * 20 + midfielders * 5, 100),
            midfieldControl: Math.min(midfielders * 25, 100),
            widthUtilization: calculateWidthScore(formation),
            defensiveLine: avgDefenderHeight > 75 ? 'Deep' : 'High',
            attackingLine: avgForwardHeight < 40 ? 'Advanced' : 'Balanced'
        };
    }

    function calculateWidthScore(formation) {
        const basePositions = formations[formation].base;
        const widePlayers = basePositions.filter(p => 
            p.position[0] < 30 || p.position[0] > 70
        ).length;
        return Math.min(widePlayers * 25, 100);
    }

    function calculatePossession(statsA, statsB) {
        const totalControl = statsA.midfieldControl + statsB.midfieldControl;
        const possessionA = Math.round((statsA.midfieldControl / totalControl) * 100);
        return `${possessionA}% - ${100 - possessionA}%`;
    }

    function generateMatchEvents(formationA, formationB) {
        const events = [];
        const eventTypes = [
            { type: 'Goal', probability: 0.1 },
            { type: 'Shot on target', probability: 0.2 },
            { type: 'Corner', probability: 0.15 },
            { type: 'Free kick', probability: 0.15 },
            { type: 'Yellow card', probability: 0.1 },
            { type: 'Substitution', probability: 0.05 }
        ];
        
        for (let minute = 1; minute <= 90; minute++) {
            eventTypes.forEach(eventType => {
                if (Math.random() < eventType.probability / 10) {
                    const team = Math.random() > 0.5 ? 'Team A' : 'Team B';
                    events.push({
                        minute: minute,
                        event: eventType.type,
                        team: team,
                        description: `${eventType.type} for ${team}`
                    });
                }
            });
        }
        
        return events.sort((a, b) => a.minute - b.minute);
    }

    // ==================== FEATURE 10: Enhanced UI & Notifications ====================
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        document.querySelectorAll('.notification').forEach(notif => notif.remove());
        
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <span class="notification-icon">${type === 'success' ? '✓' : type === 'warning' ? '⚠' : 'ℹ'}</span>
            <span class="notification-message">${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 3000);
    }

    function createPlayerElement(playerData) {
        const playerElement = document.createElement('div');
        playerElement.className = `player ${playerData.role}`;
        playerElement.style.left = `${playerData.position[0]}%`;
        playerElement.style.top = `${playerData.position[1]}%`;
        playerElement.textContent = playerData.number;
        playerElement.id = `player-${playerData.number}`;
        playerElement.setAttribute('data-name', playerData.name);
        playerElement.title = `${playerData.name} - ${playerData.role}`;
        
        // Apply team colors
        applyTeamColors(playerElement, playerData.role);
        
        playersContainer.appendChild(playerElement);
        return playerElement;
    }

    function applyTeamColors(playerElement, role) {
        const teamStyle = teamStyles[currentTeam];
        playerElement.style.backgroundColor = teamStyle.primary;
        playerElement.style.color = teamStyle.secondary;
        playerElement.style.borderColor = teamStyle.secondary;
        
        // Add kit style effects
        if (teamStyle.kitStyle === 'stripes') {
            playerElement.style.background = `linear-gradient(90deg, ${teamStyle.primary} 50%, ${teamStyle.secondary} 50%)`;
        }
    }

    function updateTeamSelector() {
        // This would update a team selector UI element
        console.log('Current team:', teamStyles[currentTeam].name);
    }

    // ==================== UNDO/REDO FUNCTIONALITY ====================
    let history = [];
    let historyIndex = -1;

    function addToHistory() {
        const players = document.querySelectorAll('.player');
        const formation = Array.from(players).map(player => ({
            position: [
                parseFloat(player.style.left),
                parseFloat(player.style.top)
            ],
            role: player.classList[1],
            number: parseInt(player.textContent)
        }));
        
        // Remove future history if we're not at the end
        if (historyIndex < history.length - 1) {
            history = history.slice(0, historyIndex + 1);
        }
        
        history.push(JSON.stringify(formation));
        historyIndex = history.length - 1;
        
        // Limit history size
        if (history.length > 50) {
            history.shift();
            historyIndex--;
        }
    }

    function undo() {
        if (historyIndex > 0) {
            historyIndex--;
            const formation = JSON.parse(history[historyIndex]);
            renderCustomFormation(formation);
            showNotification('Undo: Reverted to previous formation', 'info');
        } else {
            showNotification('No more actions to undo', 'warning');
        }
    }

    function redo() {
        if (historyIndex < history.length - 1) {
            historyIndex++;
            const formation = JSON.parse(history[historyIndex]);
            renderCustomFormation(formation);
            showNotification('Redo: Restored formation', 'info');
        } else {
            showNotification('No more actions to redo', 'warning');
        }
    }

    // Keyboard shortcuts for undo/redo
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
            e.preventDefault();
            undo();
        } else if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.shiftKey && e.key === 'Z'))) {
            e.preventDefault();
            redo();
        }
    });

    // ==================== INITIALIZATION ====================
    function initializeApp() {
        // Render initial formation
        renderFormation('4-4-2', 'base');
        updateAnalysis('4-4-2');
        addToHistory(); // Add initial state to history

        // Make players draggable
        setTimeout(() => {
            makePlayersDraggable();
        }, 1000);

        // Load saved formation if exists
        loadCustomFormation();
    }

    // Event listeners
    analyzeBtn.addEventListener('click', function() {
        const formation = baseFormationSelect.value;
        const transition = transitionTypeSelect.value;
        
        currentFormation = formation;
        currentPhase = 'base';
        
        renderFormation(formation, 'base');
        showMovementLines(formation, 'base', transition);
        
        setTimeout(() => {
            currentPhase = transition;
            renderFormation(formation, transition);
            updateAnalysis(formation);
            addToHistory();
        }, 1500);
    });

    function renderFormation(formation, phase) {
        playersContainer.innerHTML = '';
        currentFormation = formation;
        currentPhase = phase;
        
        const positions = formations[formation][phase];
        
        positions.forEach(player => {
            createPlayerElement(player);
        });
        
        // Re-enable dragging
        setTimeout(() => {
            makePlayersDraggable();
        }, 100);
    }

    function updateAnalysis(formation) {
        const formationData = formations[formation];
        const stats = generateFormationStats(formation);
        
        let html = `
            <h4>${formationData.name}</h4>
            <p>${formationData.description}</p>
            <p><strong>Famous Manager:</strong> ${formationData.manager}</p>
            <p><strong>Successful Teams:</strong> ${formationData.teams.join(', ')}</p>
            
            <div class="stats-grid">
                <div class="stat-item">
                    <label>Defense:</label>
                    <div class="stat-bar"><div class="stat-fill defense" style="width: ${stats.defensiveSolidity}%"></div></div>
                    <span>${stats.defensiveSolidity}%</span>
                </div>
                <div class="stat-item">
                    <label>Attack:</label>
                    <div class="stat-bar"><div class="stat-fill attack" style="width: ${stats.attackingPotential}%"></div></div>
                    <span>${stats.attackingPotential}%</span>
                </div>
                <div class="stat-item">
                    <label>Midfield:</label>
                    <div class="stat-bar"><div class="stat-fill midfield" style="width: ${stats.midfieldControl}%"></div></div>
                    <span>${stats.midfieldControl}%</span>
                </div>
                <div class="stat-item">
                    <label>Width:</label>
                    <div class="stat-bar"><div class="stat-fill width" style="width: ${stats.widthUtilization}%"></div></div>
                    <span>${stats.widthUtilization}%</span>
                </div>
            </div>
            
            <div class="formation-details">
                <p><strong>Defensive Line:</strong> ${stats.defensiveLine}</p>
                <p><strong>Attacking Line:</strong> ${stats.attackingLine}</p>
            </div>
            
            <div class="pros-cons">
                <div class="pros">
                    <h5>Strengths</h5>
                    <ul>
        `;
        
        formationData.analysis.pros.forEach(pro => {
            html += `<li>${pro}</li>`;
        });
        
        html += `
                    </ul>
                </div>
                
                <div class="cons">
                    <h5>Weaknesses</h5>
                    <ul>
        `;
        
        formationData.analysis.cons.forEach(con => {
            html += `<li>${con}</li>`;
        });
        
        html += `
                    </ul>
                </div>
            </div>
            
            <div class="key-players">
                <h5>Key Players</h5>
                <p>${formationData.analysis.keyPlayers.join(', ')}</p>
            </div>
            
            <div class="style-info">
                <h5>Playing Style</h5>
                <p>${formationData.analysis.style}</p>
            </div>
            
            <div class="match-simulation">
                <h5>Quick Simulation vs 4-4-2</h5>
                <button onclick="runQuickSimulation('${formation}')" class="simulate-btn">Run Simulation</button>
                <div id="simulation-result"></div>
            </div>
        `;
        
        analysisContent.innerHTML = html;
    }

    // Expose simulation function globally
    window.runQuickSimulation = function(formation) {
        const result = simulateMatch(formation, '4-4-2');
        const resultElement = document.getElementById('simulation-result');
        resultElement.innerHTML = `
            <div class="simulation-result">
                <h4>Match Result: ${result.score}</h4>
                <p><strong>Winner:</strong> ${result.winner}</p>
                <p><strong>Possession:</strong> ${result.possession}</p>
                <div class="match-events">
                    <h5>Key Match Events:</h5>
                    <ul>
                        ${result.events.slice(0, 5).map(event => 
                            `<li>${event.minute}' - ${event.description}</li>`
                        ).join('')}
                    </ul>
                </div>
            </div>
        `;
    };

    // Initialize the application
    initializeApp();

    // Demo: Show available features
    setTimeout(() => {
        showNotification('Welcome! Try dragging players or running simulations!', 'success');
    }, 2000);
});