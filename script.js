(() => {
      const STORAGE_KEY = "mes-renovations-v1";
  const CALCULATOR_STORAGE_KEY = "mes-renovations-calculators-v1";
      const FLOORPLAN_TOOLS_STORAGE_KEY = "mes-renovations-floorplan-tools-open-v1";
      const FLOORPLAN_SNAP_SENSITIVITY_STORAGE_KEY = "mes-renovations-floorplan-snap-sensitivity-v1";
  const FLOORPLAN_CAMERA_STORAGE_KEY = "mes-renovations-floorplan-cameras-v1";
      const RECOVERY_DATABASE = "mes-renovations-recovery-v1";
      const RECOVERY_STORE = "snapshots";
      const FLOOR_LEVELS = [
        { id: "basement", label: "Sous-sol" },
        { id: "ground", label: "Rez-de-chaussée" },
        { id: "floor-1", label: "Étage 1" },
        { id: "floor-2", label: "Étage 2" },
        { id: "attic", label: "Combles" }
      ];
      const FLOOR_MATERIALS = {
        parquet: { label: "Parquet", pattern: "boards" },
        laminate: { label: "Stratifié", pattern: "boards" },
        tile: { label: "Carrelage", pattern: "grid" },
        vinyl: { label: "Sol vinyle", pattern: "plain" },
        carpet: { label: "Moquette", pattern: "dots" },
        concrete: { label: "Béton", pattern: "plain" },
        stone: { label: "Pierre", pattern: "grid" }
      };
      const ELECTRICAL_TYPES = {
        outlet: { label: "Prise", short: "P", width: 0.12, height: 0.12, color: "#b77445" },
        switch: { label: "Interrupteur", short: "I", width: 0.08, height: 0.08, color: "#5d7c9f" },
        light: { label: "Point lumineux", short: "L", width: 0.15, height: 0.15, color: "#b28a37" },
        rj45: { label: "Prise RJ45", short: "RJ", width: 0.12, height: 0.12, color: "#79669d" },
        junction: { label: "Boîte de dérivation", short: "BD", width: 0.15, height: 0.15, color: "#a55364" }
      };
      const PLUMBING_TYPES = {
        sink: { label: "Évier", short: "É", pipeLength: 2.5, width: 0.8, height: 0.55, color: "#397c91" },
        basin: { label: "Lavabo", short: "L", pipeLength: 2, width: 0.6, height: 0.45, color: "#397c91" },
        shower: { label: "Douche / baignoire", short: "D", pipeLength: 3.5, width: 0.9, height: 0.9, color: "#397c91" },
        toilet: { label: "WC", short: "WC", pipeLength: 1.5, width: 0.4, height: 0.7, color: "#397c91" },
        washer: { label: "Lave-linge", short: "LL", pipeLength: 2.5, width: 0.6, height: 0.6, color: "#397c91" },
        dishwasher: { label: "Lave-vaisselle", short: "LV", pipeLength: 2.5, width: 0.6, height: 0.6, color: "#397c91" }
      };
      const INSULATION_TYPES = {
        glassWool: "Laine de verre",
        rockWool: "Laine de roche",
        woodFiber: "Fibre de bois",
        cellulose: "Ouate de cellulose",
        polystyrene: "Polystyrène",
        polyurethane: "Polyuréthane",
        other: "Autre"
      };
      const WALL_MATERIALS = {
        brick: "Brique",
        concrete: "Béton",
        stone: "Pierre",
        wood: "Bois",
        plasterboard: "Plaque de plâtre",
        other: "Autre"
      };
      const WALL_THICKNESS_PRESETS = [10, 20, 30, 40, 50, 70, 100, 120, 140, 200, 400];
      const PLAN_FEATURE_TYPES = {
        door: { label: "Porte", category: "Ouvertures et chauffage", color: "#a65e42", width: 0.8, height: 2.04 },
        window: { label: "Fenêtre", category: "Ouvertures et chauffage", color: "#4b7890", width: 1.2, height: 1.2 },
        radiator: { label: "Radiateur", category: "Ouvertures et chauffage", color: "#9b7138", width: 1, height: 0.15 },
        sofa: { label: "Canapé 3 places", category: "Salon et séjour", color: "#668477", width: 2.1, height: 0.9 },
        loveseat: { label: "Canapé 2 places", category: "Salon et séjour", color: "#668477", width: 1.6, height: 0.85 },
        armchair: { label: "Fauteuil", category: "Salon et séjour", color: "#8a7563", width: 0.85, height: 0.85 },
        coffeeTable: { label: "Table basse", category: "Salon et séjour", color: "#987b5c", width: 1.1, height: 0.6 },
        tvStand: { label: "Meuble TV", category: "Salon et séjour", color: "#766b61", width: 1.4, height: 0.4 },
        ottoman: { label: "Pouf", category: "Salon et séjour", color: "#8a7563", width: 0.6, height: 0.6 },
        sideboard: { label: "Buffet", category: "Salon et séjour", color: "#987b5c", width: 1.4, height: 0.45 },
        diningTable: { label: "Table à manger", category: "Tables et assises", color: "#987b5c", width: 1.6, height: 0.9 },
        roundTable: { label: "Table ronde", category: "Tables et assises", color: "#987b5c", width: 1.1, height: 1.1 },
        chair: { label: "Chaise", category: "Tables et assises", color: "#766b61", width: 0.45, height: 0.45 },
        stool: { label: "Tabouret", category: "Tables et assises", color: "#8a7563", width: 0.38, height: 0.38 },
        bench: { label: "Banc", category: "Tables et assises", color: "#8a7563", width: 1.2, height: 0.4 },
        console: { label: "Console", category: "Entrée", color: "#987b5c", width: 1, height: 0.35 },
        shoeCabinet: { label: "Meuble à chaussures", category: "Entrée", color: "#8a7563", width: 0.9, height: 0.35 },
        coatRack: { label: "Porte-manteau", category: "Entrée", color: "#8a7563", width: 0.45, height: 0.45 },
        bedSingle: { label: "Lit simple", category: "Chambre et rangement", color: "#71879a", width: 0.9, height: 2 },
        bedDouble: { label: "Lit double", category: "Chambre et rangement", color: "#71879a", width: 1.6, height: 2 },
        bunkBed: { label: "Lit superposé", category: "Chambre et rangement", color: "#71879a", width: 0.9, height: 2 },
        crib: { label: "Lit bébé", category: "Chambre et rangement", color: "#a18d76", width: 0.7, height: 1.4 },
        bedside: { label: "Table de chevet", category: "Chambre et rangement", color: "#987b5c", width: 0.45, height: 0.45 },
        wardrobe: { label: "Armoire", category: "Chambre et rangement", color: "#8a7563", width: 1.2, height: 0.6 },
        dresser: { label: "Commode", category: "Chambre et rangement", color: "#987b5c", width: 0.9, height: 0.45 },
        desk: { label: "Bureau", category: "Chambre et rangement", color: "#987b5c", width: 1.2, height: 0.6 },
        bookshelf: { label: "Bibliothèque", category: "Chambre et rangement", color: "#8a7563", width: 0.9, height: 0.3 },
        vanityDesk: { label: "Coiffeuse", category: "Chambre et rangement", color: "#987b5c", width: 0.9, height: 0.45 },
        kitchenUnit: { label: "Meuble de cuisine", category: "Cuisine", color: "#829581", width: 0.6, height: 0.6 },
        kitchenBaseUnit: { label: "Meuble bas", category: "Cuisine", color: "#829581", width: 0.6, height: 0.6 },
        kitchenWallUnit: { label: "Meuble haut", category: "Cuisine", color: "#829581", width: 0.6, height: 0.35 },
        kitchenIsland: { label: "Îlot central", category: "Cuisine", color: "#829581", width: 1.6, height: 0.9 },
        pantry: { label: "Colonne de rangement", category: "Cuisine", color: "#829581", width: 0.6, height: 0.6 },
        fridge: { label: "Réfrigérateur", category: "Cuisine", color: "#8397a0", width: 0.7, height: 0.7 },
        freezer: { label: "Congélateur", category: "Cuisine", color: "#8397a0", width: 0.65, height: 0.7 },
        oven: { label: "Four / plaque", category: "Cuisine", color: "#65747b", width: 0.6, height: 0.6 },
        microwave: { label: "Micro-ondes", category: "Cuisine", color: "#65747b", width: 0.5, height: 0.4 },
        rangeHood: { label: "Hotte", category: "Cuisine", color: "#65747b", width: 0.6, height: 0.35 },
        dishwasher: { label: "Lave-vaisselle", category: "Cuisine", color: "#8397a0", width: 0.6, height: 0.6 },
        sink: { label: "Évier", category: "Cuisine", color: "#4b7890", width: 0.8, height: 0.55 },
        bathtub: { label: "Baignoire", category: "Salle de bain", color: "#4b7890", width: 1.7, height: 0.75 },
        shower: { label: "Douche", category: "Salle de bain", color: "#4b7890", width: 0.9, height: 0.9 },
        toilet: { label: "WC", category: "Salle de bain", color: "#8397a0", width: 0.4, height: 0.7 },
        bidet: { label: "Bidet", category: "Salle de bain", color: "#8397a0", width: 0.4, height: 0.6 },
        washbasin: { label: "Lavabo", category: "Salle de bain", color: "#4b7890", width: 0.6, height: 0.45 },
        bathroomCabinet: { label: "Meuble vasque", category: "Salle de bain", color: "#829581", width: 0.8, height: 0.45 },
        bathroomDresser: { label: "Commode de salle de bains", category: "Salle de bain", color: "#987b5c", width: 0.8, height: 0.4 },
        bathroomShelf: { label: "Étagère de salle de bains", category: "Salle de bain", color: "#8a7563", width: 0.7, height: 0.25 },
        towelRail: { label: "Sèche-serviettes", category: "Salle de bain", color: "#9b7138", width: 0.6, height: 0.15 },
        washingMachine: { label: "Lave-linge", category: "Appareils et équipements", color: "#8397a0", width: 0.6, height: 0.6 },
        dryer: { label: "Sèche-linge", category: "Appareils et équipements", color: "#8397a0", width: 0.6, height: 0.6 },
        plant: { label: "Plante", category: "Décoration", color: "#56805b", width: 0.5, height: 0.5 },
        rug: { label: "Tapis", category: "Décoration", color: "#a47b69", width: 1.6, height: 1.2 },
        floorLamp: { label: "Lampadaire", category: "Décoration", color: "#b28a37", width: 0.35, height: 0.35 },
        gardenTable: { label: "Table de jardin", category: "Extérieur", color: "#829581", width: 1.4, height: 0.8 },
        sunLounger: { label: "Bain de soleil", category: "Extérieur", color: "#71879a", width: 0.7, height: 1.9 },
        barbecue: { label: "Barbecue", category: "Extérieur", color: "#65747b", width: 0.8, height: 0.55 },
        planter: { label: "Bac à plantes", category: "Extérieur", color: "#a47b69", width: 0.8, height: 0.4 },
        terrace: { label: "Terrasse", category: "Extérieur", color: "#947b5c", width: 4, height: 3 },
        fence: { label: "Clôture (segment)", category: "Extérieur", color: "#796b58", width: 2, height: 0.12 },
        gate: { label: "Portail", category: "Extérieur", color: "#5e6f61", width: 3, height: 0.18 },
        driveway: { label: "Allée", category: "Extérieur", color: "#777d7c", width: 3, height: 6 },
        shed: { label: "Cabanon", category: "Extérieur", color: "#927457", width: 2.5, height: 2 },
        hedge: { label: "Haie", category: "Extérieur", color: "#4f7650", width: 3, height: 0.8 },
        tree: { label: "Arbre", category: "Extérieur", color: "#4d7b4c", width: 1.5, height: 1.5 },
        pool: { label: "Piscine", category: "Extérieur", color: "#4b9db2", width: 6, height: 3 },
        soil: { label: "Terre végétale", category: "Extérieur", color: "#8b684d", width: 5, height: 4 },
        lawn: { label: "Gazon", category: "Extérieur", color: "#66945c", width: 6, height: 4 },
        flower: { label: "Fleur", category: "Extérieur", color: "#c75d79", width: 0.45, height: 0.45 }
      };
      const PLAN_LIBRARY_CATEGORIES = [
        "Murs", "Portes", "Fenêtres", "Mobiliers", "Cuisine", "Salon",
        "Chambre", "Salle de bains", "Entrée", "Extérieur", "Électricité", "Plomberie", "Isolation"
      ];
      const PLAN_LIBRARY_FEATURES = {
        Portes: ["door"],
        Fenêtres: ["window"],
        Mobiliers: ["diningTable", "roundTable", "chair", "stool", "bench"],
        Cuisine: ["sink", "dishwasher", "oven", "fridge", "freezer", "kitchenBaseUnit", "kitchenWallUnit", "kitchenUnit", "kitchenIsland", "pantry", "microwave", "rangeHood", "washingMachine", "dryer"],
        Salon: ["sofa", "loveseat", "armchair", "coffeeTable", "tvStand", "ottoman", "sideboard", "radiator", "rug", "plant", "floorLamp"],
        Chambre: ["bedSingle", "bedDouble", "bunkBed", "crib", "bedside", "wardrobe", "dresser", "desk", "bookshelf", "vanityDesk"],
        "Salle de bains": ["shower", "bathtub", "toilet", "bathroomCabinet", "bathroomDresser", "bathroomShelf", "washbasin", "bidet", "towelRail"],
        Entrée: ["console", "shoeCabinet", "coatRack"],
        Extérieur: [
          "terrace", "fence", "gate", "driveway", "shed", "hedge", "tree", "pool", "soil", "lawn", "flower",
          "gardenTable", "sunLounger", "barbecue", "planter"
        ]
      };
      const today = new Date().toISOString().slice(0, 10);
      const seedData = {
        rooms: [
          { id: "r-salon", name: "Salon" },
          { id: "r-cuisine", name: "Cuisine" },
          { id: "r-entree", name: "Entrée" },
          { id: "r-chambre", name: "Chambre" },
          { id: "r-salle-de-bain", name: "Salle de bain" },
          { id: "r-bureau", name: "Bureau" },
          { id: "r-exterieur", name: "Extérieur" }
        ],
        projects: [
          { id: "p-cuisine", name: "Rafraîchir la cuisine", room: "Cuisine", budget: 4800, due: "", createdAt: "2026-01-08" },
          { id: "p-salon", name: "Un salon plus lumineux", room: "Salon", budget: 3200, due: "", createdAt: "2026-02-12" },
          { id: "p-entree", name: "Réorganiser l'entrée", room: "Entrée", budget: 1500, due: "", createdAt: "2026-03-02" }
        ],
        tasks: [
          { id: "t-1", projectId: "p-cuisine", title: "Mesurer le plan de travail", done: true },
          { id: "t-2", projectId: "p-cuisine", title: "Comparer les devis de peinture", done: false },
          { id: "t-3", projectId: "p-cuisine", title: "Choisir les poignées des placards", done: false },
          { id: "t-4", projectId: "p-salon", title: "Déplacer les meubles", done: true },
          { id: "t-5", projectId: "p-salon", title: "Choisir une couleur pour les murs", done: false },
          { id: "t-6", projectId: "p-entree", title: "Mesurer l'espace pour le rangement", done: false }
        ],
        expenses: [
          { id: "e-1", projectId: "p-cuisine", title: "Échantillons de peinture", amount: 28.5, date: "2026-02-10" },
          { id: "e-2", projectId: "p-cuisine", title: "Nouvelles poignées", amount: 86, date: "2026-03-04" },
          { id: "e-3", projectId: "p-salon", title: "Échantillons de couleurs", amount: 18.9, date: "2026-03-12" }
        ],
        materials: [],
        journal: [],
        placoCalculations: [],
        floorPlans: [],
        planDocuments: []
      };
      const views = {
        home: ["Bonjour !", "Voici où en sont vos projets de rénovation."],
        projects: ["Mes projets", "Tous vos chantiers, réunis au même endroit."],
        planning: ["Mon planning", "Les prochaines étapes de vos rénovations."],
        budget: ["Mon budget", "Suivez vos dépenses et gardez le cap."],
        rooms: ["Les pièces de la maison", "Organisez vos espaces et retrouvez les projets de chaque pièce."],
        floorplan: ["Plan maison complète", "Explorez chaque étage, la vue générale et les fiches détaillées des pièces."],
        roomDetail: ["Fiche de la pièce", "Retrouvez le plan, les notes et les informations de cette pièce."],
        renovation: ["Calculateur rénovation", "Estimez vos matériaux à partir du plan de la maison."],
        materials: ["Mes matériaux", "Estimez vos achats et suivez ce qu'il reste à acheter."],
        journal: ["Journal de chantier", "Consignez les avancées, décisions et observations de vos projets."],
        paint: ["Calculateur peinture", "Estimez la quantité de peinture et le nombre de pots à prévoir."],
        placo: ["Calculateur placo", "Estimez les plaques nécessaires pour vos murs et plafonds."],
        floor: ["Calculateur sol", "Estimez le nombre de paquets de revêtement à acheter."]
      };
      let activeView = "home";
      let searchTerm = "";
      let selectedProject = "all";
      let selectedTaskStatus = "todo";
      let selectedMaterialProject = "all";
      let selectedMaterialStatus = "all";
      let selectedJournalProject = "all";
      let selectedFloorPlanId = "";
      let floorPlanViewMode = "2d";
      let floorPlan3DPanMode = false;
      let selectedFloorLevel = "ground";
      let floorPlanOverviewMode = false;
      let selectedPlanRoomId = "";
      let selectedRoomDetailId = "";
      let selectedPlanPointIndex = 0;
      let selectedElectricalType = "";
      let selectedElectricalItemId = "";
      let selectedPlumbingType = "";
      let selectedPlumbingItemId = "";
      let selectedPlanFeatureType = "";
      let selectedPlanFeatureId = "";
      let selectedPlanLibraryCategory = "Mobiliers";
      let planLibraryContextKey = "";
      let floorPlanLibraryOpen = false;
      let planLibrarySearch = "";
      let selectedInsulationRoomId = "";
      let selectedInsulationWallIndex = 0;
      const planFeatureInputs = { width: "1.6", height: "0.9", rotation: "0", color: "#987b5c" };
      let activeElectricalRouteType = "";
      let floorPlanRouteDraft = null;
      let floorPlanRoomDraft = null;
      let selectedRenovationPlanId = "";
      let floorPlanCalibrationMode = false;
      let floorPlanCalibrationPoints = [];
      let floorPlanDrag = null;
      let floorPlanPanDrag = null;
      let floorPlanPanMode = false;
      let floorPlanPanSuppressClick = false;
      let floorPlanActiveTool = "select";
      let floorPlanMeasurePoints = [];
      let selectedFloorPlanWall = null;
      let floorPlanToolsOpen = true;
      try {
        floorPlanToolsOpen = localStorage.getItem(FLOORPLAN_TOOLS_STORAGE_KEY) !== "false";
      } catch (error) {
        console.warn("L’état du panneau du plan ne peut pas être lu depuis le stockage local.", error);
      }
      const FLOORPLAN_SNAP_RADII = { low: 7, medium: 14, high: 22, veryHigh: 32 };
      let floorPlanSnapSensitivity = "medium";
      try {
        const savedSensitivity = localStorage.getItem(FLOORPLAN_SNAP_SENSITIVITY_STORAGE_KEY);
        if (Object.prototype.hasOwnProperty.call(FLOORPLAN_SNAP_RADII, savedSensitivity)) {
          floorPlanSnapSensitivity = savedSensitivity;
        }
      } catch (error) {
        console.warn("La sensibilité de l’accrochage ne peut pas être lue depuis le stockage local.", error);
      }
      let floorPlanPrecisionMode = false;
      const FLOORPLAN_POINT_MERGE_TOLERANCE = 0.00001;
      const FLOORPLAN_COORDINATE_DECIMALS = 5;
      const FLOORPLAN_ANGLE_SNAP_TOLERANCE = 5;
      const floorPlanView = {
        zoom: 1, panX: 0, panY: 0, cameraPlanId: "", centerX: null, centerY: null, scale: null
      };
      let floorPlanCameras = {};
      try {
        const savedCameras = JSON.parse(localStorage.getItem(FLOORPLAN_CAMERA_STORAGE_KEY) || "{}");
        if (savedCameras && typeof savedCameras === "object" && !Array.isArray(savedCameras)) {
          Object.keys(savedCameras).forEach((planId) => {
            const camera = savedCameras[planId];
            if (camera && Number.isFinite(camera.centerX) && Number.isFinite(camera.centerY) &&
              Number.isFinite(camera.scale) && camera.scale > 0 && camera.scale <= 100000 &&
              Number.isFinite(camera.zoom) && camera.zoom >= 0.25 && camera.zoom <= 4 &&
              Number.isFinite(camera.panX) && Math.abs(camera.panX) <= 1000000 &&
              Number.isFinite(camera.panY) && Math.abs(camera.panY) <= 1000000) {
              floorPlanCameras[planId] = {
                centerX: camera.centerX, centerY: camera.centerY, scale: camera.scale,
                zoom: camera.zoom, panX: camera.panX, panY: camera.panY
              };
            }
          });
        }
      } catch (error) {
        console.warn("Les positions de caméra des plans ne peuvent pas être lues.", error);
      }
      let floorPlanMeasurementsVisible = true;
      let floorPlanTransform = null;
      let floorPlanMiniMapTransform = null;
      let roomPhotoDraft = { before: "", after: "" };
      let roomDialogReturnView = "rooms";
      const paintInputs = { roomId: "", area: "", openings: "0", coats: "2", coverage: "10", waste: "10", canSize: "2.5" };
      const placoInputs = {
        roomId: "", surfaceType: "walls", length: "", width: "", height: "", area: "", openings: "0",
        layers: "1", boardType: "standard", boardArea: "3", spacing: "0.6", waste: "10",
        railLength: "3", boardPrice: "8.5", railPrice: "4.5", studPrice: "5.5",
        screwPackPrice: "6.5", tapeRollPrice: "5.5", compoundBagPrice: "18"
      };
      const floorInputs = { roomId: "", area: "", packCoverage: "2", waste: "10" };
      const renovationInputs = {
        defaultHeight: "2.5",
        paintCoats: "2", paintCoverage: "10", paintCanSize: "2.5", paintWaste: "10", paintCeiling: "true",
        paintCanPrice: "32",
        placoBoardArea: "3", placoWaste: "10", placoRailLength: "3", placoSpacing: "0.6", placoCeiling: "true",
        placoBoardPrice: "8.5", placoRailPrice: "4.5", placoStudPrice: "5.5", placoScrewPackPrice: "6.5",
        placoTapePrice: "5.5", placoCompoundPrice: "18",
        insulationCoverage: "5", insulationWaste: "10", insulationCeiling: "true",
        insulationPackPrice: "35",
        floorPackCoverage: "2", floorWaste: "10", skirtingLength: "2.4", skirtingWaste: "10",
        floorPackPrice: "45", skirtingPackPrice: "10",
        electricalCablePrice: "1", electricalConduitPrice: "0.5",
        plumbingPipePrice: "2", plumbingWaste: "15"
      };
      let projectDialogReturnView = "projects";
      let toastTimer;

      const content = document.getElementById("content");
      const toast = document.getElementById("toast");
      const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      })[char]);
      const formatMoney = (value) => new Intl.NumberFormat("fr-FR", {
        style: "currency", currency: "EUR", maximumFractionDigits: 2
      }).format(Number(value) || 0);
      const formatDate = (value) => {
        if (!value) return "À planifier";
        const date = new Date(value + "T12:00:00");
        return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", year: "numeric" }).format(date);
      };
      const id = () => (window.crypto && crypto.randomUUID)
        ? crypto.randomUUID()
        : "item-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      const readOptionalNumber = (value) => value === "" || value == null ? null : Number(value);
      const formatMeasurement = (value, unit) => {
        const number = Number(value);
        if (!Number.isFinite(number) || number <= 0) return "Non renseignée";
        return new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 }).format(number) + " " + unit;
      };

      function safeColor(value, fallback) {
        return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value) ? value : fallback;
      }

      function normalizeRoomInsulationWalls(walls, wallCount) {
        if (!Array.isArray(walls)) return [];
        const seenWallIndexes = new Set();
        return walls.filter((wall) => {
          if (!wall || !Number.isInteger(Number(wall.wallIndex)) || Number(wall.wallIndex) < 0 ||
            (Number.isFinite(wallCount) && Number(wall.wallIndex) >= wallCount) ||
            seenWallIndexes.has(Number(wall.wallIndex))) return false;
          seenWallIndexes.add(Number(wall.wallIndex));
          return true;
        }).map((wall) => ({
          wallIndex: Number(wall.wallIndex),
          insulated: wall.insulated === true,
          insulationThickness: Number.isFinite(Number(wall.insulationThickness)) &&
            Number(wall.insulationThickness) >= 20 && Number(wall.insulationThickness) <= 500
            ? Number(wall.insulationThickness) : 100,
          insulationType: Object.prototype.hasOwnProperty.call(INSULATION_TYPES, wall.insulationType)
            ? wall.insulationType : "glassWool",
          boardType: ["ba13", "hydrofuge"].includes(wall.boardType) ? wall.boardType : "ba13",
          doubleLayer: wall.doubleLayer === true,
          openingsArea: Number.isFinite(Number(wall.openingsArea)) && Number(wall.openingsArea) >= 0
            ? Number(wall.openingsArea) : 0,
          wallType: ["interior", "exterior"].includes(wall.wallType) ? wall.wallType : "interior",
          wallThickness: Number.isFinite(Number(wall.wallThickness)) &&
            Number(wall.wallThickness) >= 10 && Number(wall.wallThickness) <= 1000
            ? Number(wall.wallThickness) : 100,
          wallHeight: Number.isFinite(Number(wall.wallHeight)) &&
            Number(wall.wallHeight) >= 0.1 && Number(wall.wallHeight) <= 10
            ? Number(wall.wallHeight) : null,
          wallMaterial: Object.prototype.hasOwnProperty.call(WALL_MATERIALS, wall.wallMaterial)
            ? wall.wallMaterial : "brick"
        }));
      }

      function validRoomInsulationWalls(walls, wallPoints) {
        if (walls == null) return true;
        if (!Array.isArray(walls)) return false;
        const seenWallIndexes = new Set();
        return walls.every((wall) => {
          if (!wall || !Number.isInteger(wall.wallIndex) || wall.wallIndex < 0 ||
            (Array.isArray(wallPoints) && wall.wallIndex >= wallPoints.length) ||
            seenWallIndexes.has(wall.wallIndex) || typeof wall.insulated !== "boolean" ||
            !Number.isFinite(Number(wall.insulationThickness)) || Number(wall.insulationThickness) < 20 ||
            Number(wall.insulationThickness) > 500 ||
            !Object.prototype.hasOwnProperty.call(INSULATION_TYPES, wall.insulationType) ||
            !["ba13", "hydrofuge"].includes(wall.boardType) || typeof wall.doubleLayer !== "boolean" ||
            !Number.isFinite(Number(wall.openingsArea)) || Number(wall.openingsArea) < 0 ||
            (wall.wallType != null && !["interior", "exterior"].includes(wall.wallType)) ||
            (wall.wallThickness != null && (!Number.isFinite(Number(wall.wallThickness)) ||
              Number(wall.wallThickness) < 10 || Number(wall.wallThickness) > 1000)) ||
            (wall.wallHeight != null && (!Number.isFinite(Number(wall.wallHeight)) ||
              Number(wall.wallHeight) < 0.1 || Number(wall.wallHeight) > 10)) ||
            (wall.wallMaterial != null && !Object.prototype.hasOwnProperty.call(WALL_MATERIALS, wall.wallMaterial))) return false;
          seenWallIndexes.add(wall.wallIndex);
          return true;
        });
      }

      let dataLoadError = null;
      let calculatorLoadError = null;
      let storageRecoveryBlocked = false;
      let recoverySnapshotTimer = 0;
      let recoverySnapshotQueue = Promise.resolve();
      let recoveryWarningShown = false;
      let storageRecoveryBlockedNoticeShown = false;

      function warnStorageRecoveryBlocked() {
        if (storageRecoveryBlockedNoticeShown) return;
        storageRecoveryBlockedNoticeShown = true;
        showToast("Enregistrement suspendu : restaurez une sauvegarde valide avant de modifier les données.");
      }

      function loadData() {
        try {
          const saved = localStorage.getItem(STORAGE_KEY);
          if (!saved) {
            const initialData = JSON.parse(JSON.stringify(seedData));
            initialData.rooms = initialData.rooms.map((room) => ({
              ...room, surface: null, length: null, width: null, height: null, description: "", beforePhoto: "", afterPhoto: "",
              electricalItems: [], plumbingItems: [], planFeatures: [], electricalRoutes: [], openingsArea: 0
            }));
            return initialData;
          }
          const data = JSON.parse(saved);
          if (!data || !Array.isArray(data.projects) || !Array.isArray(data.tasks) || !Array.isArray(data.expenses)) {
            throw new Error("Données de sauvegarde invalides.");
          }
          data.materials = Array.isArray(data.materials) ? data.materials : [];
          data.journal = Array.isArray(data.journal) ? data.journal : [];
          data.placoCalculations = Array.isArray(data.placoCalculations) ? data.placoCalculations : [];
          data.planDocuments = Array.isArray(data.planDocuments)
            ? data.planDocuments.filter((document) => document && typeof document.id === "string" &&
              typeof document.dataUrl === "string" && document.dataUrl.startsWith("data:application/pdf;base64,"))
            : [];
          data.floorPlans = Array.isArray(data.floorPlans)
            ? data.floorPlans.filter((plan) => plan && typeof plan.id === "string" && typeof plan.name === "string" && plan.name.trim())
              .map((plan) => ({
                ...plan,
                floorLevel: FLOOR_LEVELS.some((level) => level.id === plan.floorLevel) ? plan.floorLevel : "ground",
                projectId: typeof plan.projectId === "string" ? plan.projectId : "",
                backgroundImage: typeof plan.backgroundImage === "string" &&
                  /^data:image\/(?:jpeg|png|webp);base64,/i.test(plan.backgroundImage) ? plan.backgroundImage : "",
                backgroundType: ["image", "pdf"].includes(plan.backgroundType) ? plan.backgroundType : "",
                documentId: typeof plan.documentId === "string" ? plan.documentId : "",
                pageNumber: Number.isInteger(Number(plan.pageNumber)) && Number(plan.pageNumber) > 0
                  ? Number(plan.pageNumber) : 1,
                backgroundWidth: Number.isFinite(Number(plan.backgroundWidth)) && Number(plan.backgroundWidth) > 0
                  ? Number(plan.backgroundWidth) : 16,
                backgroundHeight: Number.isFinite(Number(plan.backgroundHeight)) && Number(plan.backgroundHeight) > 0
                  ? Number(plan.backgroundHeight) : 10,
                electricalMethod: ["trace", "equipment", "room"].includes(plan.electricalMethod)
                  ? plan.electricalMethod
                  : "trace",
                calibration: plan.calibration && Number.isFinite(Number(plan.calibration.referenceDistance)) &&
                  Number.isFinite(Number(plan.calibration.originalDistance)) &&
                  Number.isFinite(Number(plan.calibration.factor))
                  ? {
                    referenceDistance: Number(plan.calibration.referenceDistance),
                    originalDistance: Number(plan.calibration.originalDistance),
                    factor: Number(plan.calibration.factor),
                    calibratedAt: String(plan.calibration.calibratedAt || "")
                  }
                  : null
              }))
            : [];
          data.floorPlans.forEach((plan) => {
            if (!data.projects.some((project) => project.id === plan.projectId)) plan.projectId = "";
            if (plan.backgroundType === "pdf" &&
              !data.planDocuments.some((document) => document.id === plan.documentId &&
                plan.pageNumber <= Number(document.pageCount))) {
              plan.backgroundType = "";
              plan.documentId = "";
            }
            if (plan.backgroundType === "image" && !plan.backgroundImage) plan.backgroundType = "";
          });
          data.tasks = data.tasks.map((task) => {
            const done = Boolean(task.done);
            return {
              ...task,
              title: String(task.title || "").trim(),
              description: String(task.description || ""),
              due: String(task.due || ""),
              done,
              status: done ? "done" : task.status === "in-progress" ? "in-progress" : "todo"
            };
          });
          const rooms = Array.isArray(data.rooms) ? data.rooms : JSON.parse(JSON.stringify(seedData.rooms));
          data.rooms = rooms.map((room) => ({
            ...room,
            id: room.id || id(),
            name: String(room.name || "").trim(),
            surface: readOptionalNumber(room.surface),
            length: readOptionalNumber(room.length),
            width: readOptionalNumber(room.width),
            height: readOptionalNumber(room.height),
            openingsArea: readOptionalNumber(room.openingsArea) || 0,
            floorMaterial: Object.prototype.hasOwnProperty.call(FLOOR_MATERIALS, room.floorMaterial)
              ? room.floorMaterial : "parquet",
            floorColor: safeColor(room.floorColor, "#d8c6a9"),
            wallColor: safeColor(room.wallColor, "#829581"),
            insulationWalls: normalizeRoomInsulationWalls(
              room.insulationWalls, Array.isArray(room.planPoints) ? room.planPoints.length : null
            ),
            description: String(room.description || ""),
            beforePhoto: typeof room.beforePhoto === "string" ? room.beforePhoto : "",
            afterPhoto: typeof room.afterPhoto === "string" ? room.afterPhoto : "",
            floorPlanId: typeof room.floorPlanId === "string" ? room.floorPlanId : "",
            planPoints: Array.isArray(room.planPoints)
              ? room.planPoints.filter((point) => point && Number.isFinite(Number(point.x)) && Number.isFinite(Number(point.y)))
                .map((point) => ({ x: Number(point.x), y: Number(point.y) }))
              : null,
            electricalItems: Array.isArray(room.electricalItems)
              ? room.electricalItems.filter((item) => item && typeof item.id === "string" &&
                Object.prototype.hasOwnProperty.call(ELECTRICAL_TYPES, item.type) &&
                Number.isFinite(Number(item.x)) && Number.isFinite(Number(item.y)))
                .map((item) => ({
                  ...item, x: Number(item.x), y: Number(item.y),
                  width: Number.isFinite(Number(item.width)) && Number(item.width) >= 0.05 && Number(item.width) <= 20
                    ? Number(item.width) : ELECTRICAL_TYPES[item.type].width,
                  height: Number.isFinite(Number(item.height)) && Number(item.height) >= 0.05 && Number(item.height) <= 20
                    ? Number(item.height) : ELECTRICAL_TYPES[item.type].height,
                  rotation: Number.isFinite(Number(item.rotation)) ? Number(item.rotation) : 0,
                  color: safeColor(item.color, ELECTRICAL_TYPES[item.type].color)
                }))
              : [],
            plumbingItems: Array.isArray(room.plumbingItems)
              ? room.plumbingItems.filter((item) => item && typeof item.id === "string" &&
                Object.prototype.hasOwnProperty.call(PLUMBING_TYPES, item.type) &&
                Number.isFinite(Number(item.x)) && Number.isFinite(Number(item.y)))
                .map((item) => ({
                  ...item, x: Number(item.x), y: Number(item.y),
                  width: Number.isFinite(Number(item.width)) && Number(item.width) >= 0.05 && Number(item.width) <= 20
                    ? Number(item.width) : PLUMBING_TYPES[item.type].width,
                  height: Number.isFinite(Number(item.height)) && Number(item.height) >= 0.05 && Number(item.height) <= 20
                    ? Number(item.height) : PLUMBING_TYPES[item.type].height,
                  rotation: Number.isFinite(Number(item.rotation)) ? Number(item.rotation) : 0,
                  color: safeColor(item.color, PLUMBING_TYPES[item.type].color)
                }))
              : [],
            planFeatures: Array.isArray(room.planFeatures)
              ? room.planFeatures.filter((item) => item && typeof item.id === "string" &&
                Object.prototype.hasOwnProperty.call(PLAN_FEATURE_TYPES, item.type) &&
                Number.isFinite(Number(item.x)) && Number.isFinite(Number(item.y)) &&
                Number.isFinite(Number(item.width)) && Number(item.width) > 0 &&
                Number.isFinite(Number(item.height)) && Number(item.height) > 0)
                .map((item) => ({
                  ...item, x: Number(item.x), y: Number(item.y),
                  width: Number(item.width), height: Number(item.height),
                  rotation: Number.isFinite(Number(item.rotation)) ? Number(item.rotation) : 0,
                  color: safeColor(item.color, PLAN_FEATURE_TYPES[item.type].color)
                }))
              : [],
            electricalRoutes: Array.isArray(room.electricalRoutes)
              ? room.electricalRoutes.filter((route) => route && typeof route.id === "string" &&
                ["cable", "conduit"].includes(route.type) && Array.isArray(route.points) && route.points.length >= 2)
                .map((route) => ({
                  ...route,
                  points: route.points.filter((point) => point && Number.isFinite(Number(point.x)) && Number.isFinite(Number(point.y)))
                    .map((point) => ({ x: Number(point.x), y: Number(point.y) }))
                })).filter((route) => route.points.length >= 2)
              : []
          })).filter((room) => room.name);
          data.rooms.forEach((room) => {
            if (!data.floorPlans.some((plan) => plan.id === room.floorPlanId) || !validFloorPlanPolygon(room.planPoints)) {
              room.floorPlanId = "";
              room.planPoints = null;
              room.electricalItems = [];
              room.plumbingItems = [];
              room.planFeatures = [];
              room.electricalRoutes = [];
            } else {
              room.electricalItems = room.electricalItems.filter((item) => floorPlanContainsPoint(item, room.planPoints));
              room.plumbingItems = room.plumbingItems.filter((item) => floorPlanContainsPoint(item, room.planPoints));
              room.planFeatures = room.planFeatures.filter((item) => floorPlanContainsPoint(item, room.planPoints));
              room.electricalRoutes = room.electricalRoutes.filter((route) => validElectricalRoute(route, room.planPoints));
            }
          });
          data.projects.forEach((project) => {
            const projectRoom = String(project.room || "").trim();
            if (projectRoom && !data.rooms.some((room) => room.name.localeCompare(projectRoom, "fr", { sensitivity: "base" }) === 0)) {
              data.rooms.push({
                id: id(), name: projectRoom, surface: null, length: null, width: null, height: null, description: "",
                beforePhoto: "", afterPhoto: "", electricalItems: [], plumbingItems: [], planFeatures: [],
                electricalRoutes: [], openingsArea: 0
              });
            }
          });
          validateBackupPayload({
            format: "mes-renovations-backup",
            version: 1,
            data,
            calculators: calculatorInputsSnapshot()
          });
          return data;
        } catch (error) {
          console.error("Impossible de charger les données enregistrées :", error);
          dataLoadError = error;
          return JSON.parse(JSON.stringify(seedData));
        }
      }
      let data = loadData();
      storageRecoveryBlocked = Boolean(dataLoadError);
      let lastKnownGoodDataJson = JSON.stringify(data);
      const savedCalculatorInputs = loadCalculatorInputs();
      if (savedCalculatorInputs) {
        restoreCalculatorInputs(paintInputs, savedCalculatorInputs.paint);
        restoreCalculatorInputs(placoInputs, savedCalculatorInputs.placo);
        restoreCalculatorInputs(floorInputs, savedCalculatorInputs.floor);
        restoreCalculatorInputs(renovationInputs, savedCalculatorInputs.renovation);
      }

      function saveData() {
        if (storageRecoveryBlocked) {
          data = JSON.parse(lastKnownGoodDataJson);
          warnStorageRecoveryBlocked();
          return false;
        }
        try {
          const serialized = JSON.stringify(data);
          validateBackupPayload({
            format: "mes-renovations-backup",
            version: 1,
            data: JSON.parse(serialized),
            calculators: calculatorInputsSnapshot()
          });
          localStorage.setItem(STORAGE_KEY, serialized);
          lastKnownGoodDataJson = serialized;
          scheduleRecoverySnapshot();
          return true;
        } catch (error) {
          console.error("Impossible d'enregistrer les données :", error);
          if (lastKnownGoodDataJson) data = JSON.parse(lastKnownGoodDataJson);
          const quotaExceeded = error && /quota/i.test(String(error.name) + " " + String(error.message));
          showToast(quotaExceeded
            ? "Enregistrement impossible : stockage plein. Exportez une sauvegarde et libérez de l’espace."
            : "Enregistrement annulé : " + (error instanceof Error ? error.message : "stockage indisponible."));
          return false;
        }
      }

      function loadCalculatorInputs() {
        try {
          const saved = localStorage.getItem(CALCULATOR_STORAGE_KEY);
          if (!saved) return null;
          const parsed = JSON.parse(saved);
          if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
            throw new Error("Paramètres de calcul sauvegardés invalides.");
          }
          if (["paint", "placo", "floor", "renovation"].some((key) =>
            !parsed[key] || typeof parsed[key] !== "object" || Array.isArray(parsed[key]) ||
            Object.values(parsed[key]).some((value) => typeof value !== "string"))) {
            throw new Error("Les paramètres d’un calculateur sont absents ou invalides.");
          }
          return parsed;
        } catch (error) {
          console.error("Impossible de charger les paramètres des calculateurs :", error);
          calculatorLoadError = error;
          return null;
        }
      }

      function restoreCalculatorInputs(target, saved) {
        if (!saved || typeof saved !== "object" || Array.isArray(saved)) return;
        Object.keys(target).forEach((key) => {
          if (typeof saved[key] === "string") target[key] = saved[key];
        });
        if (target.roomId && !data.rooms.some((room) => room.id === target.roomId)) target.roomId = "";
      }

      function saveCalculatorInputs() {
        try {
          if (storageRecoveryBlocked) {
            warnStorageRecoveryBlocked();
            return false;
          }
          const serialized = JSON.stringify(calculatorInputsSnapshot());
          validateBackupPayload({
            format: "mes-renovations-backup",
            version: 1,
            data: JSON.parse(lastKnownGoodDataJson),
            calculators: JSON.parse(serialized)
          });
          localStorage.setItem(CALCULATOR_STORAGE_KEY, serialized);
          calculatorLoadError = null;
          scheduleRecoverySnapshot();
          return true;
        } catch (error) {
          console.error("Impossible d'enregistrer les paramètres des calculateurs :", error);
          scheduleRecoverySnapshot();
          showToast("Impossible d’enregistrer les paramètres des calculateurs : stockage plein ou indisponible.");
          return false;
        }
      }

      function calculatorInputsSnapshot() {
        return {
          paint: { ...paintInputs },
          placo: { ...placoInputs },
          floor: { ...floorInputs },
          renovation: { ...renovationInputs }
        };
      }

      function openRecoveryDatabase() {
        return new Promise((resolve, reject) => {
          if (!window.indexedDB) {
            reject(new Error("La sauvegarde de secours locale n’est pas prise en charge par ce navigateur."));
            return;
          }
          let request;
          try {
            request = window.indexedDB.open(RECOVERY_DATABASE, 3);
          } catch (error) {
            reject(error);
            return;
          }
          request.onupgradeneeded = () => {
            if (!request.result.objectStoreNames.contains(RECOVERY_STORE)) {
              request.result.createObjectStore(RECOVERY_STORE);
            }
          };
          request.onsuccess = () => resolve(request.result);
          request.onerror = () => reject(request.error || new Error("Impossible d’ouvrir la sauvegarde de secours."));
          request.onblocked = () => reject(new Error("La sauvegarde de secours est bloquée par un autre onglet."));
        });
      }

      function writeRecoverySnapshot(payload) {
        return openRecoveryDatabase().then((database) => new Promise((resolve, reject) => {
          const transaction = database.transaction(RECOVERY_STORE, "readwrite");
          const store = transaction.objectStore(RECOVERY_STORE);
          const currentRequest = store.get("current");
          currentRequest.onsuccess = () => {
            if (currentRequest.result) store.put(currentRequest.result, "previous");
            store.put(payload, "current");
          };
          transaction.oncomplete = () => {
            database.close();
            resolve();
          };
          transaction.onerror = () => {
            database.close();
            reject(transaction.error || new Error("Impossible d’écrire la sauvegarde de secours."));
          };
          transaction.onabort = () => {
            database.close();
            reject(transaction.error || new Error("L’écriture de la sauvegarde de secours a été annulée."));
          };
        }));
      }

      function readRecoverySnapshots() {
        return openRecoveryDatabase().then((database) => new Promise((resolve, reject) => {
          const transaction = database.transaction(RECOVERY_STORE, "readonly");
          const store = transaction.objectStore(RECOVERY_STORE);
          const snapshots = {};
          ["current", "previous"].forEach((key) => {
            const request = store.get(key);
            request.onsuccess = () => { snapshots[key] = request.result || null; };
          });
          transaction.oncomplete = () => {
            database.close();
            resolve([snapshots.current, snapshots.previous].filter(Boolean));
          };
          transaction.onerror = () => {
            database.close();
            reject(transaction.error || new Error("Impossible de lire la sauvegarde de secours."));
          };
        }));
      }

      function scheduleRecoverySnapshot() {
        window.clearTimeout(recoverySnapshotTimer);
        recoverySnapshotTimer = window.setTimeout(() => {
          recoverySnapshotTimer = 0;
          const payload = buildBackupPayload();
          try {
            validateBackupPayload(payload);
          } catch (error) {
            console.error("La sauvegarde de secours a été refusée après validation :", error);
            return;
          }
          recoverySnapshotQueue = recoverySnapshotQueue.then(() => writeRecoverySnapshot(payload)).catch((error) => {
            console.error("Impossible d’actualiser la sauvegarde de secours :", error);
            if (!recoveryWarningShown) {
              recoveryWarningShown = true;
              showToast("Sauvegarde de secours indisponible. Téléchargez régulièrement une sauvegarde JSON.");
            }
          });
        }, 400);
      }

      async function initializeStorage() {
        if (!storageRecoveryBlocked) {
          if (calculatorLoadError) {
            let recoveredCalculatorSettings = false;
            try {
              const snapshots = await readRecoverySnapshots();
              for (const snapshot of snapshots) {
                try {
                  validateBackupPayload(snapshot);
                  const calculators = JSON.stringify(snapshot.calculators);
                  localStorage.setItem(CALCULATOR_STORAGE_KEY, calculators);
                  restoreCalculatorInputs(paintInputs, snapshot.calculators.paint);
                  restoreCalculatorInputs(placoInputs, snapshot.calculators.placo);
                  restoreCalculatorInputs(floorInputs, snapshot.calculators.floor);
                  restoreCalculatorInputs(renovationInputs, snapshot.calculators.renovation);
                  calculatorLoadError = null;
                  recoveredCalculatorSettings = true;
                  showToast("Les paramètres des calculateurs ont été récupérés depuis la sauvegarde locale.");
                  break;
                } catch (error) {
                  console.error("Récupération des paramètres de calcul impossible :", error);
                }
              }
            } catch (error) {
              console.error("Lecture des paramètres de secours impossible :", error);
            }
            if (!recoveredCalculatorSettings) {
              showToast("Paramètres des calculateurs illisibles; les valeurs par défaut sont chargées. Vérifiez-les avant de poursuivre.");
            }
          }
          scheduleRecoverySnapshot();
          return;
        }
        let snapshots;
        try {
          snapshots = await readRecoverySnapshots();
        } catch (error) {
          console.error("Lecture de la sauvegarde de secours impossible :", error);
          showToast("Données enregistrées illisibles et aucune sauvegarde de secours accessible. Elles sont conservées; restaurez un fichier JSON.");
          return;
        }
        for (const snapshot of snapshots) {
          try {
            validateBackupPayload(snapshot);
            const recoveredData = JSON.stringify(snapshot.data);
            const recoveredCalculators = JSON.stringify(snapshot.calculators);
            localStorage.setItem(STORAGE_KEY, recoveredData);
            localStorage.setItem(CALCULATOR_STORAGE_KEY, recoveredCalculators);
            data = JSON.parse(recoveredData);
            restoreCalculatorInputs(paintInputs, snapshot.calculators.paint);
            restoreCalculatorInputs(placoInputs, snapshot.calculators.placo);
            restoreCalculatorInputs(floorInputs, snapshot.calculators.floor);
            restoreCalculatorInputs(renovationInputs, snapshot.calculators.renovation);
            lastKnownGoodDataJson = recoveredData;
            dataLoadError = null;
            calculatorLoadError = null;
            storageRecoveryBlocked = false;
            storageRecoveryBlockedNoticeShown = false;
            showToast("Les données ont été restaurées depuis la sauvegarde de secours locale.");
            scheduleRecoverySnapshot();
            return;
          } catch (error) {
            console.error("Une sauvegarde de secours est invalide ou n’a pas pu être restaurée :", error);
          }
        }
        showToast("Données enregistrées illisibles. Elles sont conservées; restaurez un fichier JSON avant toute modification.");
      }

      function downloadBlob(blob, filename) {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      }

      function buildBackupPayload() {
        return {
          format: "mes-renovations-backup",
          version: 1,
          exportedAt: new Date().toISOString(),
          data: JSON.parse(JSON.stringify(data)),
          calculators: calculatorInputsSnapshot()
        };
      }

      function exportCompleteBackup() {
        const backup = buildBackupPayload();
        try {
          validateBackupPayload(backup);
        } catch (error) {
          console.error("Export de la sauvegarde refusé après validation :", error);
          showToast(error instanceof Error ? "Export annulé : " + error.message : "Export de sauvegarde impossible.");
          return;
        }
        const date = new Date().toISOString().slice(0, 10);
        downloadBlob(new Blob([JSON.stringify(backup, null, 2)], { type: "application/json;charset=utf-8" }),
          "mes-renovations-sauvegarde-" + date + ".json");
        showToast("La sauvegarde complète a été téléchargée. Conservez ce fichier en lieu sûr.");
      }

      function validateBackupPayload(backup) {
        if (!backup || backup.format !== "mes-renovations-backup" || backup.version !== 1 ||
          !backup.data || typeof backup.data !== "object" || Array.isArray(backup.data)) {
          throw new Error("Ce fichier n’est pas une sauvegarde Mes rénovations reconnue.");
        }
        const lists = ["projects", "rooms", "tasks", "expenses", "materials", "journal",
          "placoCalculations", "floorPlans", "planDocuments"];
        lists.forEach((key) => {
          if (!Array.isArray(backup.data[key])) throw new Error("La liste « " + key + " » est absente ou invalide.");
          if (backup.data[key].some((item) => !item || typeof item !== "object" || Array.isArray(item))) {
            throw new Error("La liste « " + key + " » contient une entrée invalide.");
          }
        });
        const projectIds = new Set(backup.data.projects.map((project) => project.id));
        const planIds = new Set(backup.data.floorPlans.map((plan) => plan.id));
        const documentIds = new Set(backup.data.planDocuments.map((document) => document.id));
        [
          ["projets", backup.data.projects],
          ["pièces", backup.data.rooms],
          ["plans", backup.data.floorPlans],
          ["documents PDF", backup.data.planDocuments],
          ["tâches", backup.data.tasks],
          ["dépenses", backup.data.expenses],
          ["matériaux", backup.data.materials],
          ["notes de journal", backup.data.journal],
          ["calculs placo", backup.data.placoCalculations]
        ].forEach(([label, items]) => {
          const ids = items.map((item) => item.id);
          if (ids.some((itemId) => typeof itemId !== "string" || !itemId.trim()) ||
            new Set(ids).size !== ids.length) {
            throw new Error("Les identifiants des " + label + " sont absents ou dupliqués.");
          }
        });
        backup.data.projects.forEach((project) => {
          if (typeof project.name !== "string" || !project.name.trim() ||
            !Number.isFinite(Number(project.budget)) || Number(project.budget) < 0) {
            throw new Error("Un projet n’a pas de nom ou de budget valide.");
          }
        });
        backup.data.rooms.forEach((room) => {
          if (typeof room.name !== "string" || !room.name.trim() ||
            (room.floorPlanId && !planIds.has(room.floorPlanId)) ||
            !validRoomInsulationWalls(room.insulationWalls, room.planPoints) ||
            (room.floorMaterial != null && !Object.prototype.hasOwnProperty.call(FLOOR_MATERIALS, room.floorMaterial)) ||
            ["floorColor", "wallColor"].some((key) => room[key] != null && !/^#[0-9a-f]{6}$/i.test(room[key])) ||
            (room.planFeatures != null && (!Array.isArray(room.planFeatures) ||
              room.planFeatures.some((item) => !item || typeof item.id !== "string" ||
                !Object.prototype.hasOwnProperty.call(PLAN_FEATURE_TYPES, item.type) ||
                !Number.isFinite(Number(item.x)) || !Number.isFinite(Number(item.y)) ||
                !Number.isFinite(Number(item.width)) || Number(item.width) < 0.05 || Number(item.width) > 20 ||
                !Number.isFinite(Number(item.height)) || Number(item.height) < 0.05 || Number(item.height) > 20 ||
                (item.color != null && !/^#[0-9a-f]{6}$/i.test(item.color))))) ||
            ["surface", "length", "width", "height", "openingsArea"].some((key) =>
              room[key] != null && (!Number.isFinite(Number(room[key])) || Number(room[key]) < 0)) ||
            (room.planPoints && (!room.floorPlanId || !validFloorPlanPolygon(room.planPoints)))) {
            throw new Error("Une pièce ou son lien vers un plan est invalide.");
          }
        });
        backup.data.floorPlans.forEach((plan) => {
          if (typeof plan.name !== "string" || !plan.name.trim() ||
            (plan.floorLevel != null && !FLOOR_LEVELS.some((level) => level.id === plan.floorLevel)) ||
            (plan.projectId && !projectIds.has(plan.projectId)) ||
            (plan.documentId && !documentIds.has(plan.documentId))) {
            throw new Error("Un plan ou son lien vers un projet/document est invalide.");
          }
        });
        backup.data.planDocuments.forEach((document) => {
          if (typeof document.dataUrl !== "string" || !document.dataUrl.startsWith("data:application/pdf;base64,") ||
            !Number.isInteger(Number(document.pageCount)) || Number(document.pageCount) < 1) {
            throw new Error("Un document PDF de la sauvegarde est invalide.");
          }
        });
        ["tasks", "expenses", "materials", "journal", "placoCalculations"].forEach((key) => {
          if (backup.data[key].some((item) => !projectIds.has(item.projectId))) {
            throw new Error("Une entrée de « " + key + " » ne correspond à aucun projet.");
          }
        });
        backup.data.tasks.forEach((task) => {
          if (typeof task.title !== "string" || !task.title.trim() || typeof task.done !== "boolean") {
            throw new Error("Une tâche ne contient pas de titre ou d’état valide.");
          }
        });
        backup.data.expenses.forEach((expense) => {
          if (typeof expense.title !== "string" || !expense.title.trim() ||
            !Number.isFinite(Number(expense.amount)) || Number(expense.amount) <= 0) {
            throw new Error("Une dépense ne contient pas de montant valide.");
          }
        });
        backup.data.materials.forEach((material) => {
          if (typeof material.name !== "string" || !material.name.trim() ||
            !Number.isFinite(Number(material.quantity)) || Number(material.quantity) <= 0 ||
            !Number.isFinite(Number(material.unitPrice)) || Number(material.unitPrice) < 0) {
            throw new Error("Un matériau ne contient pas de quantité ou de prix valide.");
          }
        });
        backup.data.journal.forEach((entry) => {
          if (typeof entry.title !== "string" || !entry.title.trim() ||
            typeof entry.content !== "string" || !entry.content.trim()) {
            throw new Error("Une note de journal est incomplète.");
          }
        });
        backup.data.placoCalculations.forEach((calculation) => {
          if (typeof calculation.name !== "string" || !calculation.name.trim() ||
            !calculation.results || typeof calculation.results !== "object" || Array.isArray(calculation.results)) {
            throw new Error("Un calcul placo enregistré est invalide.");
          }
        });
        backup.data.floorPlans.forEach((plan) => {
          const document = backup.data.planDocuments.find((item) => item.id === plan.documentId);
          if (document && (!Number.isInteger(Number(plan.pageNumber)) ||
            Number(plan.pageNumber) < 1 || Number(plan.pageNumber) > Number(document.pageCount))) {
            throw new Error("Un plan référence une page PDF inexistante.");
          }
        });
        const calculators = backup.calculators;
        if (!calculators || typeof calculators !== "object" ||
          ["paint", "placo", "floor", "renovation"].some((key) =>
            !calculators[key] || typeof calculators[key] !== "object" || Array.isArray(calculators[key]))) {
          throw new Error("Les paramètres des calculateurs sont absents ou invalides.");
        }
        if (["paint", "placo", "floor", "renovation"].some((key) =>
          Object.values(calculators[key]).some((value) => typeof value !== "string"))) {
          throw new Error("Les paramètres des calculateurs contiennent une valeur invalide.");
        }
        return backup;
      }

      async function restoreCompleteBackup(backup) {
        validateBackupPayload(backup);
        const previousData = localStorage.getItem(STORAGE_KEY);
        const previousCalculators = localStorage.getItem(CALCULATOR_STORAGE_KEY);
        const nextData = JSON.stringify(backup.data);
        const nextCalculators = JSON.stringify(backup.calculators);
        if (!storageRecoveryBlocked) {
          try {
            await recoverySnapshotQueue;
            await writeRecoverySnapshot(buildBackupPayload());
          } catch (error) {
            console.error("Impossible de créer la copie de secours avant la restauration :", error);
          }
        }
        try {
          localStorage.setItem(STORAGE_KEY, nextData);
          localStorage.setItem(CALCULATOR_STORAGE_KEY, nextCalculators);
        } catch (error) {
          let rollbackComplete = true;
          [[STORAGE_KEY, previousData], [CALCULATOR_STORAGE_KEY, previousCalculators]].forEach(([key, value]) => {
            try {
              if (value === null) localStorage.removeItem(key);
              else localStorage.setItem(key, value);
            } catch (rollbackError) {
              rollbackComplete = false;
              console.error("Impossible de restaurer la valeur précédente de " + key + " :", rollbackError);
            }
          });
          if (rollbackComplete) {
            throw new Error("Restauration annulée : stockage plein ou indisponible. Les données précédentes ont été rétablies.");
          }
          storageRecoveryBlocked = true;
          throw new Error("Restauration interrompue : le retour arrière a échoué. Vérifiez la sauvegarde de secours locale avant toute modification.");
        }
        data = JSON.parse(nextData);
        data.floorPlans = data.floorPlans.map((plan) => ({
          ...plan,
          floorLevel: FLOOR_LEVELS.some((level) => level.id === plan.floorLevel) ? plan.floorLevel : "ground"
        }));
        restoreCalculatorInputs(paintInputs, backup.calculators.paint);
        restoreCalculatorInputs(placoInputs, backup.calculators.placo);
        restoreCalculatorInputs(floorInputs, backup.calculators.floor);
        restoreCalculatorInputs(renovationInputs, backup.calculators.renovation);
        dataLoadError = null;
        storageRecoveryBlocked = false;
        storageRecoveryBlockedNoticeShown = false;
        lastKnownGoodDataJson = nextData;
        scheduleRecoverySnapshot();
        selectedFloorPlanId = "";
        selectedFloorLevel = "ground";
        floorPlanOverviewMode = false;
        resetFloorPlanEditingState();
        return true;
      }

      function printStyles() {
        return '<style>@page{size:A4;margin:13mm}*{box-sizing:border-box}body{margin:0;color:#26342c;font:11px/1.5 Arial,sans-serif}h1,h2,h3{color:#26342c}h1{font-size:25px}h2{margin:24px 0 9px;font-size:17px}h3{margin:17px 0 7px;font-size:13px}.report-project{page-break-before:always}.report-project:first-of-type{page-break-before:auto}.report-meta{color:#667168}.report-summary{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}.report-summary div{padding:9px;border:1px solid #e3e7e0;border-radius:6px}.report-summary strong{display:block;font-size:14px}.report-table{width:100%;border-collapse:collapse;font-size:9px}.report-table th,.report-table td{padding:5px 6px;border:1px solid #dfe4dc;text-align:left;vertical-align:top}.report-table th{background:#edf1eb}.report-plan{position:relative;width:100%;aspect-ratio:1.6;margin:8px 0 14px;overflow:hidden;border:1px solid #dfe4dc;break-inside:avoid}.report-plan iframe,.report-plan svg{position:absolute;inset:0;width:100%;height:100%;border:0}.report-plan svg{z-index:1}.report-plan .floorplan-shape{fill:rgba(82,110,89,.1);stroke:#526e59;stroke-width:2}.report-plan .floorplan-shape.selected{fill:rgba(82,110,89,.2)}.report-plan .floorplan-dimension{fill:#46564a;stroke:#fff;stroke-width:5px;paint-order:stroke;font-size:13px;font-weight:700;text-anchor:middle}.report-plan .floorplan-room-label,.report-plan .floorplan-area-label{fill:#26342c;font-size:16px;font-weight:700;text-anchor:middle}.report-plan .floorplan-area-label{fill:#3e5845;font-size:13px}.report-plan .electrical-route{fill:none;stroke-width:4;stroke-linecap:round;stroke-linejoin:round}.report-plan .electrical-route-cable{stroke:#c06f43}.report-plan .electrical-route-conduit{stroke:#607d70;stroke-dasharray:8 5}.report-plan .electrical-symbol{fill:none;stroke:currentColor;stroke-width:1.8}.report-plan .electrical-outlet{color:#b77445}.report-plan .electrical-switch{color:#5d7c9f}.report-plan .electrical-light{color:#b28a37}.report-plan .electrical-rj45{color:#79669d}.report-plan .electrical-junction{color:#a55364}.report-plan .electrical-marker-bg{fill:white;stroke:currentColor;stroke-width:2}.report-plan .plumbing-marker-bg{fill:white;stroke:#397c91;stroke-width:2}.report-plan .plumbing-symbol{fill:#28697e;font-size:8px;text-anchor:middle}.report-photos{display:grid;grid-template-columns:repeat(2,1fr);gap:9px}.report-photos img{display:block;width:100%;max-height:210px;object-fit:contain;border:1px solid #e3e7e0}.report-note{color:#69736b;font-size:9px}.report-cover{margin-bottom:20px}.report-plan-section{break-inside:avoid}@media print{a{color:inherit;text-decoration:none}.report-project{break-before:page}.report-plan{break-inside:avoid}}</style>';
      }

      function printPlanMarkup(plan) {
        const planRooms = data.rooms.filter((room) => room.floorPlanId === plan.id &&
          Array.isArray(room.planPoints) && room.planPoints.length >= 3);
        const svg = renderFloorPlanSvg(planRooms, "", plan, false)
          .replace('id="floorplan-canvas" class="floorplan-canvas', 'class="report-plan-svg floorplan-canvas');
        const backgroundRect = floorPlanBackgroundScreenRect(plan, floorPlanTransform);
        const pdfDocument = plan.backgroundType === "pdf"
          ? (data.planDocuments || []).find((document) => document.id === plan.documentId)
          : null;
        const pdfFrame = pdfDocument && backgroundRect
          ? '<iframe title="' + escapeHtml(plan.name) + '" src="' +
            escapeHtml(pdfDocument.dataUrl + "#page=" + plan.pageNumber + "&toolbar=0&navpanes=0&scrollbar=0&view=Fit") +
            '" style="left:' + (backgroundRect.x / 8).toFixed(3) + '%;top:' + (backgroundRect.y / 5).toFixed(3) +
            '%;width:' + (backgroundRect.width / 8).toFixed(3) + '%;height:' + (backgroundRect.height / 5).toFixed(3) + '%"></iframe>'
          : "";
        const roomNames = planRooms.map((room) => escapeHtml(room.name) + " · " +
          formatQuantity(floorPlanMeasurements(room.planPoints).area) + " m²").join(" | ");
        return '<section class="report-plan-section"><h3>' + escapeHtml(plan.name) + '</h3><div class="report-plan">' +
          pdfFrame + svg + '</div><p class="report-note">' +
          (roomNames || "Aucune pièce tracée.") +
          (plan.calibration ? " · Échelle définie à " + formatQuantity(plan.calibration.referenceDistance) + " m." : "") +
          '</p></section>';
      }

      function reportTable(headers, rows) {
        if (!rows.length) return '<p class="report-note">Aucune donnée enregistrée.</p>';
        return '<table class="report-table"><thead><tr>' + headers.map((header) =>
          "<th>" + escapeHtml(header) + "</th>").join("") + '</tr></thead><tbody>' +
          rows.map((row) => "<tr>" + row.map((cell) => "<td>" + escapeHtml(cell) + "</td>").join("") + "</tr>").join("") +
          "</tbody></table>";
      }

      function paintReportSummary() {
        const area = Number(paintInputs.area);
        const openings = Number(paintInputs.openings);
        const coats = Number(paintInputs.coats);
        const coverage = Number(paintInputs.coverage);
        const waste = Number(paintInputs.waste);
        const canSize = Number(paintInputs.canSize);
        if (!(area > 0) || !(openings >= 0 && openings < area) || !(coats >= 1) ||
          !(coverage > 0) || !(waste >= 0) || !(canSize > 0)) return "Aucun calcul peinture valide enregistré.";
        const netArea = area - openings;
        const liters = netArea * coats / coverage * (1 + waste / 100);
        return formatQuantity(netArea) + " m² nets · " + formatQuantity(liters) + " L · " +
          Math.ceil(liters / canSize) + " pot(s) de " + formatQuantity(canSize) + " L.";
      }

      function renderProjectReport(project) {
        const tasks = data.tasks.filter((task) => task.projectId === project.id);
        const expenses = data.expenses.filter((expense) => expense.projectId === project.id);
        const materials = data.materials.filter((material) => material.projectId === project.id);
        const journal = data.journal.filter((entry) => entry.projectId === project.id)
          .sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")));
        const calculations = (data.placoCalculations || []).filter((item) => item.projectId === project.id);
        const plans = (data.floorPlans || []).filter((plan) => plan.projectId === project.id);
        const planIds = new Set(plans.map((plan) => plan.id));
        const rooms = data.rooms.filter((room) => (room.floorPlanId && planIds.has(room.floorPlanId)) ||
          (project.room && room.name.localeCompare(project.room, "fr", { sensitivity: "base" }) === 0));
        const spent = expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
        const planMetrics = plans.flatMap((plan) => {
          const planRooms = rooms.filter((room) => room.floorPlanId === plan.id && Array.isArray(room.planPoints));
          return planRooms.map((room) => {
            const electrical = electricalRoomMetrics(room, plan.electricalMethod || "trace");
            const plumbing = room.plumbingItems || [];
            const features = room.planFeatures || [];
            const featureSummary = Object.keys(PLAN_FEATURE_TYPES).map((type) =>
              features.filter((item) => item.type === type).length + " " + PLAN_FEATURE_TYPES[type].label.toLowerCase() +
              (features.filter((item) => item.type === type).length === 1 ? "" : "s")
            ).join(", ");
            return [plan.name + " · " + room.name,
              "Prises " + electrical.counts.outlet + ", interrupteurs " + electrical.counts.switch +
              ", points lumineux " + electrical.counts.light + ", RJ45 " + electrical.counts.rj45,
              formatQuantity(electrical.cableLength) + " m câble · " + formatQuantity(electrical.conduitLength) + " m gaine",
              featureSummary + " · " + plumbing.length + " appareil(s), " + formatQuantity(plumbing.reduce((sum, item) =>
                sum + (PLUMBING_TYPES[item.type] ? PLUMBING_TYPES[item.type].pipeLength : 0), 0)) + " m de canalisation estimée"];
          });
        });
        const shoppingRows = plans.flatMap((plan) => {
          const planRooms = rooms.filter((room) => room.floorPlanId === plan.id && Array.isArray(room.planPoints));
          const result = buildRenovationShoppingList(planRooms);
          return result && Array.isArray(result.rows) ? result.rows.map((row) => [
            String(row.item || "Matériau"),
            formatQuantity(row.quantity), String(row.unit || ""), formatMoney(row.cost || 0)
          ]) : [];
        });
        const photoMarkup = rooms.flatMap((room) => [
          room.beforePhoto ? '<div><p>Avant · ' + escapeHtml(room.name) + '</p><img src="' +
            escapeHtml(room.beforePhoto) + '" alt="Photo avant ' + escapeHtml(room.name) + '"></div>' : "",
          room.afterPhoto ? '<div><p>Après · ' + escapeHtml(room.name) + '</p><img src="' +
            escapeHtml(room.afterPhoto) + '" alt="Photo après ' + escapeHtml(room.name) + '"></div>' : ""
        ]).filter(Boolean).join("");
        return '<section class="report-project"><h2>' + escapeHtml(project.name) + '</h2><p class="report-meta">' +
          escapeHtml(project.room || "Pièce non attribuée") + " · Échéance : " + escapeHtml(formatDate(project.due)) +
          '</p><div class="report-summary"><div>Budget prévu<strong>' + formatMoney(project.budget) +
          '</strong></div><div>Dépenses réelles<strong>' + formatMoney(spent) +
          '</strong></div><div>Avancement<strong>' + progressFor(project.id) + '%</strong></div></div>' +
          '<h3>Tâches</h3>' + reportTable(["Tâche", "État", "Échéance"], tasks.map((task) => [
            task.title, task.done ? "Terminée" : task.status === "in-progress" ? "En cours" : "À faire",
            formatDate(task.due)])) +
          '<h3>Dépenses</h3>' + reportTable(["Dépense", "Date", "Montant"], expenses.map((item) =>
            [item.title, formatDate(item.date), formatMoney(item.amount)])) +
          '<h3>Matériaux</h3>' + reportTable(["Article", "Quantité", "Prix estimé", "État"], materials.map((item) =>
            [item.name, formatQuantity(item.quantity) + " " + item.unit, formatMoney(materialCost(item)),
              item.purchased ? "Acheté" : "À acheter"])) +
          '<h3>Journal de chantier</h3>' + reportTable(["Date", "Note", "Compte rendu"], journal.map((item) =>
            [formatDate(item.date), item.title, item.content])) +
          '<h3>Calculs placo enregistrés</h3>' + reportTable(["Calcul", "Date", "Surface", "Plaques", "Coût estimé"],
            calculations.map((item) => [item.name, formatDate(String(item.createdAt || "").slice(0, 10)),
              formatQuantity(item.results && item.results.netArea) + " m²",
              String(item.results && item.results.boards || "—"),
              formatMoney(item.results && item.results.totalCost)])) +
          '<h3>Électricité et plomberie des plans</h3>' + reportTable(
            ["Plan · pièce", "Équipements électriques", "Longueurs estimées", "Plomberie et menuiseries"],
            planMetrics) +
          '<h3>Liste d’achat estimée depuis les plans</h3>' + reportTable(
            ["Article", "Quantité", "Unité", "Coût estimé"], shoppingRows) +
          plans.map((plan) => printPlanMarkup(plan)).join("") +
          (photoMarkup ? '<h3>Photos avant / après</h3><div class="report-photos">' + photoMarkup + '</div>' : "") +
          "</section>";
      }

      function openPrintDocument(title, content) {
        const printWindow = window.open("", "_blank");
        if (!printWindow) {
          showToast("Autorisez les fenêtres contextuelles pour préparer le PDF.");
          return false;
        }
        printWindow.addEventListener("load", () => window.setTimeout(() => {
          printWindow.focus();
          printWindow.print();
        }, 1200), { once: true });
        printWindow.document.open();
        printWindow.document.write("<!DOCTYPE html><html lang=\"fr\"><head><meta charset=\"UTF-8\"><title>" +
          escapeHtml(title) + "</title>" + printStyles() + "</head><body>" + content + "</body></html>");
        printWindow.document.close();
        return true;
      }

      function exportFloorPlanPdf(plan) {
        const project = data.projects.find((item) => item.id === plan.projectId);
        const title = "Plan — " + plan.name;
        return openPrintDocument(title, '<header class="report-cover"><h1>' + escapeHtml(plan.name) +
          '</h1><p class="report-meta">Projet : ' + escapeHtml(project ? project.name : "Non associé") +
          " · Généré le " + escapeHtml(formatDate(new Date().toISOString().slice(0, 10))) +
          '</p></header>' + printPlanMarkup(plan));
      }

      function exportAllProjectsPdf() {
        const plans = data.floorPlans || [];
        const unassignedPlans = plans.filter((plan) => !plan.projectId);
        const content = '<header class="report-cover"><h1>Mes rénovations — rapport complet</h1><p class="report-meta">Généré le ' +
          escapeHtml(formatDate(new Date().toISOString().slice(0, 10))) + " · " + data.projects.length +
          (data.projects.length > 1 ? " projets" : " projet") + '</p><div class="report-summary"><div>Budget total<strong>' +
          formatMoney(data.projects.reduce((sum, project) => sum + Number(project.budget || 0), 0)) +
          '</strong></div><div>Dépenses enregistrées<strong>' +
          formatMoney(data.expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0)) +
          '</strong></div><div>Calcul peinture actuel<strong>' + escapeHtml(paintReportSummary()) +
          '</strong></div></div><p class="report-note">Le calcul peinture reflète les paramètres actuellement enregistrés, car ces paramètres sont communs au calculateur et ne sont pas historisés par projet.</p></header>' +
          (data.projects.length ? data.projects.map(renderProjectReport).join("") :
            '<p>Aucun projet enregistré.</p>') +
          (unassignedPlans.length ? '<section class="report-project"><h2>Plans non associés à un projet</h2>' +
            unassignedPlans.map((plan) => printPlanMarkup(plan)).join("") + '</section>' : "");
        return openPrintDocument("Mes rénovations — rapport complet", content);
      }

      function readFileAsDataUrl(file) {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.addEventListener("load", () => resolve(String(reader.result || "")), { once: true });
          reader.addEventListener("error", () => reject(new Error("Impossible de lire le fichier « " + file.name + " ».")), { once: true });
          reader.readAsDataURL(file);
        });
      }

      function compressPlanImage(file) {
        return new Promise((resolve, reject) => {
          const sourceUrl = URL.createObjectURL(file);
          const image = new Image();
          image.addEventListener("load", () => {
            try {
              const maxDimension = 2600;
              const scale = Math.min(1, maxDimension / Math.max(image.naturalWidth, image.naturalHeight));
              const canvas = document.createElement("canvas");
              canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
              canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
              const context = canvas.getContext("2d");
              if (!context) throw new Error("Impossible de préparer l’image pour l’enregistrement.");
              context.fillStyle = "#ffffff";
              context.fillRect(0, 0, canvas.width, canvas.height);
              context.drawImage(image, 0, 0, canvas.width, canvas.height);
              const dataUrl = canvas.toDataURL("image/jpeg", 0.84);
              URL.revokeObjectURL(sourceUrl);
              resolve({ dataUrl, width: canvas.width, height: canvas.height });
            } catch (error) {
              URL.revokeObjectURL(sourceUrl);
              reject(error);
            }
          }, { once: true });
          image.addEventListener("error", () => {
            URL.revokeObjectURL(sourceUrl);
            reject(new Error("Le fichier « " + file.name + " » n’est pas une image JPG ou PNG lisible."));
          }, { once: true });
          image.src = sourceUrl;
        });
      }

      function parsePdfPageMetadata(buffer) {
        const bytes = new Uint8Array(buffer);
        let source = "";
        if (typeof TextDecoder !== "undefined") {
          source = new TextDecoder("windows-1252").decode(bytes);
        } else {
          for (let offset = 0; offset < bytes.length; offset += 32768) {
            source += String.fromCharCode.apply(null, bytes.subarray(offset, Math.min(offset + 32768, bytes.length)));
          }
        }
        const directPageCount = (source.match(/\/Type\s*\/Page\b/g) || []).length;
        const treeCounts = Array.from(source.matchAll(/\/Type\s*\/Pages\b[\s\S]{0,1200}?\/Count\s+(\d+)/g))
          .map((match) => Number(match[1])).filter((count) => Number.isInteger(count) && count > 0);
        const pageCount = Math.max(directPageCount, ...treeCounts, 0);
        const boxes = Array.from(source.matchAll(/\/MediaBox\s*\[\s*(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)\s*\]/g))
          .map((match) => ({
            width: Math.abs(Number(match[3]) - Number(match[1])),
            height: Math.abs(Number(match[4]) - Number(match[2]))
          })).filter((box) => Number.isFinite(box.width) && Number.isFinite(box.height) &&
            box.width > 0 && box.height > 0);
        return { pageCount, boxes };
      }

      function uniquePlanName(baseName, reservedNames) {
        let name = baseName.slice(0, 60);
        let suffix = 2;
        while (reservedNames.some((existing) =>
          existing.localeCompare(name, "fr", { sensitivity: "base" }) === 0)) {
          const ending = " (" + suffix + ")";
          name = baseName.slice(0, Math.max(1, 60 - ending.length)) + ending;
          suffix += 1;
        }
        reservedNames.push(name);
        return name;
      }

      async function importFloorPlanFiles(files) {
        const selectedFiles = Array.from(files || []);
        if (!selectedFiles.length) return;
        const projectSelect = document.getElementById("floorplan-project-select");
        const projectId = projectSelect ? projectSelect.value : "";
        if (projectId && !data.projects.some((project) => project.id === projectId)) {
          showToast("Sélectionnez un projet valide avant d’importer les plans.");
          return;
        }
        const newPlans = [];
        const newDocuments = [];
        const reservedNames = data.floorPlans.map((plan) => plan.name);
        try {
          for (const file of selectedFiles) {
            const extension = file.name.split(".").pop().toLowerCase();
            const isPdf = file.type === "application/pdf" || extension === "pdf";
            const isImage = file.type === "image/jpeg" || file.type === "image/png" ||
              ["jpg", "jpeg", "png"].includes(extension);
            if (!isPdf && !isImage) throw new Error("Format non pris en charge pour « " + file.name + " ». Choisissez JPG, PNG ou PDF.");
            if (isPdf && file.size > 3 * 1024 * 1024) {
              throw new Error("Le PDF « " + file.name + " » dépasse 3 Mo. Le stockage local du navigateur est limité; réduisez le fichier avant de l’importer.");
            }
            if (isImage && file.size > 20 * 1024 * 1024) {
              throw new Error("L’image « " + file.name + " » dépasse la limite de 20 Mo.");
            }
            const baseName = file.name.replace(/\.[^.]+$/, "").trim() || "Plan importé";
            if (isPdf) {
              const buffer = await file.arrayBuffer();
              const metadata = parsePdfPageMetadata(buffer);
              if (!metadata.pageCount) {
                throw new Error("Le nombre de pages de « " + file.name + " » n’a pas pu être identifié. Essayez de réexporter le PDF depuis un lecteur PDF.");
              }
              if (metadata.pageCount > 300) {
                throw new Error("Ce PDF contient plus de 300 pages. Séparez-le en plusieurs fichiers pour éviter de saturer le navigateur.");
              }
              const document = {
                id: id(), name: file.name, pageCount: metadata.pageCount,
                dataUrl: await readFileAsDataUrl(file)
              };
              newDocuments.push(document);
              for (let pageIndex = 0; pageIndex < metadata.pageCount; pageIndex += 1) {
                const pageNumber = pageIndex + 1;
                const box = metadata.boxes[pageIndex] || metadata.boxes[0] || { width: 16, height: 10 };
                const aspectRatio = box.width / box.height;
                const pageName = metadata.pageCount > 1 ? baseName + " — page " + pageNumber : baseName;
                newPlans.push({
                  id: id(),
                  name: uniquePlanName(pageName, reservedNames),
                  floorLevel: selectedFloorLevel,
                  projectId,
                  backgroundType: "pdf",
                  documentId: document.id,
                  pageNumber,
                  backgroundWidth: 16,
                  backgroundHeight: 16 / aspectRatio,
                  electricalMethod: "trace",
                  createdAt: new Date().toISOString()
                });
              }
            } else {
              const image = await compressPlanImage(file);
              const aspectRatio = image.width / image.height;
              newPlans.push({
                id: id(),
                name: uniquePlanName(baseName, reservedNames),
                floorLevel: selectedFloorLevel,
                projectId,
                backgroundType: "image",
                backgroundImage: image.dataUrl,
                backgroundWidth: 16,
                backgroundHeight: 16 / aspectRatio,
                electricalMethod: "trace",
                createdAt: new Date().toISOString()
              });
            }
          }
          const previousData = data;
          const previousPlanId = selectedFloorPlanId;
          const previousRoomId = selectedPlanRoomId;
          const previousFloorLevel = selectedFloorLevel;
          data = {
            ...data,
            floorPlans: [...data.floorPlans, ...newPlans],
            planDocuments: [...(data.planDocuments || []), ...newDocuments]
          };
          selectedFloorPlanId = newPlans.length ? newPlans[0].id : previousPlanId;
          selectedFloorLevel = newPlans.length ? newPlans[0].floorLevel : selectedFloorLevel;
          selectedPlanRoomId = "";
          selectedElectricalType = "";
          selectedElectricalItemId = "";
          selectedPlanFeatureId = "";
          selectedPlumbingType = "";
          selectedPlumbingItemId = "";
          floorPlanRoomDraft = null;
          floorPlanCalibrationMode = false;
          floorPlanCalibrationPoints = [];
          if (!saveData()) {
            data = previousData;
            selectedFloorPlanId = previousPlanId;
            selectedPlanRoomId = previousRoomId;
            selectedFloorLevel = previousFloorLevel;
            return;
          }
          resetFloorPlanEditingState();
          floorPlanOverviewMode = false;
          activeView = "floorplan";
          render();
          showToast(newPlans.length + (newPlans.length > 1 ? " plans ont été importés." : " plan a été importé."));
        } catch (error) {
          console.error("Import des plans impossible :", error);
          showToast(error instanceof Error ? error.message : "Impossible d’importer ces plans.");
        }
      }

      function showToast(message) {
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
      }

      function icon(name) {
        const paths = {
          project: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v6"/>',
          task: '<path d="M9 11l2 2 4-4"/><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h8"/>',
          money: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h3M16 15h1"/>',
          calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
          material: '<path d="m4 7 8-4 8 4-8 4z"/><path d="m4 7v10l8 4 8-4V7M12 11v10"/>',
          journal: '<path d="M7 3h10v18H7zM10 7h4M10 11h4M10 15h4"/><path d="M4 6v14a1 1 0 0 0 1 1"/>',
          paint: '<path d="M4 5h16v7H4zM7 12v8h10v-8M9 8h6M12 12v4"/>',
          placo: '<path d="M4 3h16v18H4zM8 3v18M16 3v18M4 9h4M16 15h4"/>',
          floor: '<path d="M3 19 12 4l9 15zM7 19l5-8 5 8M9 9l2 2M15 9l-2 2"/>',
          check: '<path d="m5 12 4 4L19 6"/>',
          room: '<path d="M4 20V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v15"/><path d="M3 20h18M9 20v-6h6v6M8 7h.01M16 7h.01"/>',
          home: '<path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9M9 20v-6h6v6"/>'
        };
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[name] + "</svg>";
      }

      const tasksFor = (projectId) => data.tasks.filter((task) => task.projectId === projectId);
      const taskStatus = (task) => task.done ? "done" : task.status === "in-progress" ? "in-progress" : "todo";
      const expensesFor = (projectId) => data.expenses.filter((expense) => expense.projectId === projectId);
      const materialsFor = (projectId) => data.materials.filter((material) => material.projectId === projectId);
      const journalFor = (projectId) => data.journal.filter((entry) => entry.projectId === projectId);
      const spentFor = (projectId) => expensesFor(projectId).reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
      const materialCost = (material) => Number(material.quantity || 0) * Number(material.unitPrice || 0);
      const formatQuantity = (value) => new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 }).format(Number(value) || 0);
      const progressFor = (projectId) => {
        const tasks = tasksFor(projectId);
        if (!tasks.length) return 0;
        return Math.round(tasks.filter((task) => task.done).length / tasks.length * 100);
      };
      const visibleProjects = () => data.projects.filter((project) =>
        (project.name + " " + (project.room || "")).toLocaleLowerCase("fr").includes(searchTerm.toLocaleLowerCase("fr"))
      );
      const roomProjects = (room) => data.projects.filter((project) =>
        String(project.room || "").localeCompare(room.name, "fr", { sensitivity: "base" }) === 0
      );

      function projectCard(project) {
        const tasks = tasksFor(project.id);
        const progress = progressFor(project.id);
        const spent = spentFor(project.id);
        const isComplete = tasks.length > 0 && tasks.every((task) => task.done);
        return '<article class="project-card">' +
          '<div class="project-top"><div><h3 class="project-title">' + escapeHtml(project.name) + '</h3><p class="project-room">' + escapeHtml(project.room || "Pièce non attribuée") + '</p></div>' +
          '<span class="status' + (isComplete ? " complete" : "") + '">' + (isComplete ? "Terminé" : "En cours") + "</span></div>" +
          '<div class="progress-labels"><span>Avancement</span><strong>' + progress + "%</strong></div>" +
          '<div class="progress-track" role="progressbar" aria-label="Avancement de ' + escapeHtml(project.name) + '" aria-valuenow="' + progress + '" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill" style="width:' + progress + '%"></div></div>' +
          '<div class="project-meta"><span>' + tasks.filter((task) => !task.done).length + ' tâche(s) restante(s)</span><span>Échéance <strong>' + escapeHtml(formatDate(project.due)) + "</strong></span></div>" +
          '<div class="project-meta"><span>Budget utilisé</span><strong>' + formatMoney(spent) + " / " + formatMoney(project.budget) + "</strong></div>" +
          '<div class="project-bottom"><button class="text-button" type="button" data-open-planning="' + escapeHtml(project.id) + '">Voir les tâches →</button><div class="project-actions"><button class="text-button" type="button" data-edit-project="' + escapeHtml(project.id) + '">Modifier</button><button class="text-button danger" type="button" data-delete-project="' + escapeHtml(project.id) + '">Supprimer</button></div></div>' +
          "</article>";
      }

      function roomCard(room) {
        const projects = roomProjects(room);
        const measurements = [
          ["Surface", formatMeasurement(room.surface, "m²")],
          ["Longueur", formatMeasurement(room.length, "m")],
          ["Largeur", formatMeasurement(room.width, "m")],
          ["Hauteur", formatMeasurement(room.height, "m")]
        ].map(([label, value]) => '<div class="room-detail">' + label + "<strong>" + escapeHtml(value) + "</strong></div>").join("");
        const description = String(room.description || "").trim();
        const projectList = projects.length
          ? projects.map((project) => '<div class="room-project-link"><strong>' + escapeHtml(project.name) + "</strong><span>" + formatMoney(spentFor(project.id)) + " dépensés</span></div>").join("")
          : '<div class="room-project-link"><span>Aucun projet pour le moment</span></div>';
        const photos = room.beforePhoto || room.afterPhoto
          ? '<div class="room-photos" aria-label="Photos avant et après">' +
            '<figure class="room-photo-tile"><figcaption>Avant travaux</figcaption>' +
            (room.beforePhoto
              ? '<img src="' + escapeHtml(room.beforePhoto) + '" alt="Avant travaux : ' + escapeHtml(room.name) + '" loading="lazy">'
              : '<div class="room-photo-empty">Pas encore de photo</div>') + "</figure>" +
            '<figure class="room-photo-tile"><figcaption>Après travaux</figcaption>' +
            (room.afterPhoto
              ? '<img src="' + escapeHtml(room.afterPhoto) + '" alt="Après travaux : ' + escapeHtml(room.name) + '" loading="lazy">'
              : '<div class="room-photo-empty">Pas encore de photo</div>') + "</figure></div>"
          : "";
        return '<article class="room-card"><div class="project-top"><div><h3 class="project-title">' + escapeHtml(room.name) + '</h3><p class="project-room">' + projects.length + (projects.length > 1 ? " projets associés" : " projet associé") + "</p></div><span class=\"stat-icon\">" + icon("room") + "</span></div>" +
          '<div class="room-details">' + measurements + (description ? '<div class="room-detail room-description">Description<strong>' + escapeHtml(description) + "</strong></div>" : "") + "</div>" +
          photos + '<div class="room-projects">' + projectList + '</div><div class="room-actions">' +
          '<button class="text-button" type="button" data-open-room="' + escapeHtml(room.id) + '">Ouvrir la fiche →</button>' +
          '<button class="text-button" type="button" data-edit-room="' + escapeHtml(room.id) + '">Modifier</button>' +
          '<button class="text-button danger" type="button" data-delete-room="' + escapeHtml(room.id) + '">Supprimer</button>' +
          "</div></article>";
      }

      function taskRow(task) {
        const project = data.projects.find((item) => item.id === task.projectId);
        if (!project) return "";
        const status = taskStatus(task);
        const statusLabel = status === "done" ? "Terminée" : status === "in-progress" ? "En cours" : "À faire";
        const description = String(task.description || "").trim();
        return '<div class="task-row' + (task.done ? " task-done" : "") + '">' +
          '<input class="task-check" type="checkbox" data-toggle-task="' + escapeHtml(task.id) + '" aria-label="' + escapeHtml(task.title) + '" ' + (task.done ? "checked" : "") + ">" +
          '<div class="task-info"><div class="task-title-row"><p class="task-title">' + escapeHtml(task.title) + '</p><span class="task-status task-status-' + status + '">' + statusLabel + "</span></div>" +
          (description ? '<p class="task-description">' + escapeHtml(description) + "</p>" : "") +
          '<p class="task-project">' + escapeHtml(project.name) + " · " + escapeHtml(project.room || "Pièce non attribuée") + " · " + (task.due ? "Échéance " + escapeHtml(formatDate(task.due)) : "Sans date prévue") + "</p></div>" +
          '<div class="task-actions"><button class="text-button" type="button" data-edit-task="' + escapeHtml(task.id) + '">Modifier</button><button class="text-button danger" type="button" data-delete-task="' + escapeHtml(task.id) + '">Supprimer</button></div>' +
          "</div>";
      }

      function renderDashboard() {
        const projects = visibleProjects();
        const projectsInProgress = data.projects.filter((project) => {
          const projectTasks = tasksFor(project.id);
          return !projectTasks.length || projectTasks.some((task) => !task.done);
        }).length;
        const unfinished = data.tasks.filter((task) => !task.done).length;
        const totalBudget = data.projects.reduce((sum, project) => sum + Number(project.budget || 0), 0);
        const totalSpent = data.expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
        const measuredRooms = data.rooms.filter((room) => Number.isFinite(Number(room.surface)) && Number(room.surface) > 0);
        const totalRoomArea = measuredRooms.reduce((sum, room) => sum + Number(room.surface), 0);
        const recentTasks = data.tasks.filter((task) => !task.done).slice(0, 3);
        const recentProjects = projects.slice(0, 2);
        return '<section class="hero"><div class="hero-copy"><p class="hero-kicker">Petit à petit, chez vous</p><h2>Chaque idée devient un projet.</h2><p>Organisez vos travaux, gardez un œil sur votre budget et avancez à votre rythme.</p></div><div class="hero-art" aria-hidden="true">' + icon("home") + "</div></section>" +
          '<section class="stats" aria-label="Résumé de vos projets">' +
          '<article class="stat-card"><div class="stat-top"><span>Projets en cours</span><span class="stat-icon">' + icon("project") + "</span></div><strong class=\"stat-value\">" + projectsInProgress + '</strong><span class="stat-note">dans votre espace</span></article>' +
          '<article class="stat-card"><div class="stat-top"><span>Tâches restantes</span><span class="stat-icon">' + icon("task") + "</span></div><strong class=\"stat-value\">" + unfinished + '</strong><span class="stat-note">à faire ou en cours</span></article>' +
          '<article class="stat-card"><div class="stat-top"><span>Budget prévu</span><span class="stat-icon">' + icon("money") + "</span></div><strong class=\"stat-value\">" + formatMoney(totalBudget) + '</strong><span class="stat-note">pour tous les projets</span></article>' +
          '<article class="stat-card"><div class="stat-top"><span>Dépensé</span><span class="stat-icon">' + icon("money") + "</span></div><strong class=\"stat-value\">" + formatMoney(totalSpent) + '</strong><span class="stat-note">dépenses enregistrées</span></article>' +
          '<article class="stat-card"><div class="stat-top"><span>Pièces de la maison</span><span class="stat-icon">' + icon("room") + "</span></div><strong class=\"stat-value\">" + data.rooms.length + '</strong><span class="stat-note">espaces enregistrés</span></article>' +
          '<article class="stat-card"><div class="stat-top"><span>Surface renseignée</span><span class="stat-icon">' + icon("room") + "</span></div><strong class=\"stat-value\">" + (measuredRooms.length ? formatQuantity(totalRoomArea) + " m²" : "—") + '</strong><span class="stat-note">' + measuredRooms.length + (measuredRooms.length > 1 ? " pièces mesurées" : " pièce mesurée") + "</span></article></section>" +
          '<section><div class="section-heading"><h2>Vos projets</h2><button class="text-button" type="button" data-navigate="projects">Voir tous les projets →</button></div>' +
          (recentProjects.length ? '<div class="project-grid">' + recentProjects.map(projectCard).join("") + "</div>" : '<div class="empty-state">Aucun projet ne correspond à votre recherche.</div>') + "</section>" +
          '<section class="section-spaced"><div class="section-heading"><h2>Pièces de la maison</h2><button class="text-button" type="button" data-navigate="rooms">Gérer les pièces →</button></div>' +
          '<div class="project-grid">' + data.rooms.slice(0, 2).map(roomCard).join("") + "</div></section>" +
          '<section class="section-spaced"><div class="section-heading"><h2>Prochaines étapes</h2><button class="text-button" type="button" data-navigate="planning">Ouvrir le planning →</button></div>' +
          (recentTasks.length ? '<div class="task-list">' + recentTasks.map(taskRow).join("") + "</div>" : '<div class="empty-state">Bravo, toutes vos tâches sont terminées !</div>') + "</section>";
      }

      function renderProjects() {
        const projects = visibleProjects();
        return '<div class="section-heading"><h2>' + data.projects.length + (data.projects.length > 1 ? " projets" : " projet") + '</h2><button class="button small" type="button" data-action="new-project">' + icon("project") + "Créer un projet</button></div>" +
          (projects.length ? '<div class="project-grid">' + projects.map(projectCard).join("") + "</div>" : '<div class="empty-state">' + (data.projects.length ? "Aucun projet ne correspond à votre recherche." : "Créez votre premier projet pour commencer à organiser vos travaux.") + "</div>");
      }

      function renderRooms() {
        const rooms = data.rooms.filter((room) =>
          (room.name + " " + room.description + " " + roomProjects(room).map((project) => project.name).join(" ")).toLocaleLowerCase("fr").includes(searchTerm.toLocaleLowerCase("fr"))
        );
        return '<div class="section-heading"><h2>' + data.rooms.length + (data.rooms.length > 1 ? " pièces" : " pièce") +
          '</h2><button class="button small" type="button" data-action="new-room">' + icon("room") + "Ajouter une pièce</button></div>" +
          (rooms.length ? '<div class="project-grid">' + rooms.map(roomCard).join("") + "</div>" :
            '<div class="empty-state">' + (data.rooms.length ? "Aucune pièce ne correspond à votre recherche." : "Ajoutez les pièces de votre maison pour organiser vos rénovations.") + "</div>");
      }

      function roomInsulationWallSettings(room, wallIndex) {
        const saved = (room.insulationWalls || []).find((wall) => wall.wallIndex === wallIndex);
        return saved ? { ...saved } : {
          wallIndex,
          insulated: false,
          insulationThickness: 100,
          insulationType: "glassWool",
          boardType: "ba13",
          doubleLayer: false,
          openingsArea: 0,
          wallType: "interior",
          wallThickness: 100,
          wallHeight: null,
          wallMaterial: "brick"
        };
      }

      function roomInsulationEstimateSettings() {
        const settings = {
          defaultHeight: Number(renovationInputs.defaultHeight),
          boardArea: Number(renovationInputs.placoBoardArea),
          boardWaste: Number(renovationInputs.placoWaste),
          boardPrice: Number(renovationInputs.placoBoardPrice),
          railLength: Number(renovationInputs.placoRailLength),
          railPrice: Number(renovationInputs.placoRailPrice),
          studSpacing: Number(renovationInputs.placoSpacing),
          studPrice: Number(renovationInputs.placoStudPrice),
          insulationCoverage: Number(renovationInputs.insulationCoverage),
          insulationWaste: Number(renovationInputs.insulationWaste),
          insulationPackPrice: Number(renovationInputs.insulationPackPrice)
        };
        if (![3, 3.12, 3.6].includes(settings.boardArea) ||
          ![3, 4].includes(settings.railLength) || ![0.4, 0.6].includes(settings.studSpacing) ||
          settings.boardWaste < 0 || settings.boardWaste > 30 ||
          !Number.isFinite(settings.insulationCoverage) ||
          settings.insulationCoverage < 0.1 || settings.insulationCoverage > 100 ||
          settings.insulationWaste < 0 || settings.insulationWaste > 30 ||
          ["defaultHeight", "boardWaste", "boardPrice", "railPrice", "studPrice",
            "insulationWaste", "insulationPackPrice"].some((key) =>
            !Number.isFinite(settings[key]) || settings[key] < 0 || settings[key] > 10000) ||
          settings.defaultHeight < 0.1 || settings.defaultHeight > 10) {
          return { error: "Vérifiez les prix et les paramètres de plaques, rails et isolant dans le calculateur rénovation." };
        }
        return { settings };
      }

      function renderRoomFinishControls(room) {
        const materialOptions = Object.keys(FLOOR_MATERIALS).map((material) =>
          '<option value="' + material + '"' +
          ((room.floorMaterial || "parquet") === material ? " selected" : "") + ">" +
          FLOOR_MATERIALS[material].label + "</option>"
        ).join("");
        return '<section class="room-finish-controls"><h3>Couleurs et revêtements</h3>' +
          '<div class="room-finish-fields"><label class="field">Type de sol<select data-room-finish-field="floorMaterial">' +
          materialOptions + '</select></label><label class="field">Couleur du sol<input type="color" data-room-finish-field="floorColor" value="' +
          safeColor(room.floorColor, "#d8c6a9") + '"></label><label class="field">Couleur des murs<input type="color" data-room-finish-field="wallColor" value="' +
          safeColor(room.wallColor, "#829581") + '"></label></div></section>';
      }

      function roomInsulationWallEstimate(room, wallIndex, height, settings) {
        const start = room.planPoints[wallIndex];
        const end = room.planPoints[(wallIndex + 1) % room.planPoints.length];
        const length = Math.hypot(end.x - start.x, end.y - start.y);
        const config = roomInsulationWallSettings(room, wallIndex);
        const wallHeight = config.wallHeight == null ? height : config.wallHeight;
        const grossArea = length * wallHeight;
        if (!Number.isFinite(length) || length <= 0 ||
          !Number.isFinite(config.openingsArea) || config.openingsArea < 0 || config.openingsArea > grossArea) {
          return { wallIndex, length, config, error: "La surface des ouvertures doit être comprise entre 0 et la surface du mur." };
        }
        const netArea = grossArea - config.openingsArea;
        const roundUp = (quantity) => quantity > 0 ? Math.ceil(quantity - 1e-10) : 0;
        const boardLayers = config.doubleLayer ? 2 : 1;
        const boardCount = netArea > 0
          ? roundUp(netArea * boardLayers * (1 + settings.boardWaste / 100) / settings.boardArea)
          : 0;
        const railCount = netArea > 0
          ? roundUp(length * 2 * (1 + settings.boardWaste / 100) / settings.railLength)
          : 0;
        const studCount = netArea > 0
          ? roundUp((Math.ceil(length / settings.studSpacing) + 1) * (1 + settings.boardWaste / 100))
          : 0;
        const insulationPackCount = config.insulated && netArea > 0
          ? roundUp(netArea * (1 + settings.insulationWaste / 100) / settings.insulationCoverage)
          : 0;
        const cost = boardCount * settings.boardPrice + railCount * settings.railPrice +
          studCount * settings.studPrice + insulationPackCount * settings.insulationPackPrice;
        return {
          wallIndex, length, height: wallHeight, grossArea, netArea, config, boardLayers,
          boardCount, railCount, studCount, insulationPackCount, cost
        };
      }

      function roomInsulationEstimate(room) {
        if (!Array.isArray(room.planPoints) || room.planPoints.length < 3) {
          return { error: "Dessinez le plan de la pièce pour sélectionner ses murs.", walls: [] };
        }
        const settingResult = roomInsulationEstimateSettings();
        if (settingResult.error) return { error: settingResult.error, walls: [] };
        const settings = settingResult.settings;
        const height = room.height == null ? settings.defaultHeight : Number(room.height);
        if (!Number.isFinite(height) || height < 0.1 || height > 10) {
          return { error: "Renseignez une hauteur de pièce comprise entre 0,1 m et 10 m.", walls: [] };
        }
        const walls = room.planPoints.map((point, index) =>
          roomInsulationWallEstimate(room, index, height, settings));
        const error = walls.find((wall) => wall.error);
        return {
          walls,
          error: error ? "Vérifiez la surface des ouvertures du mur " + (error.wallIndex + 1) + "." : "",
          height,
          totalCost: error ? null : walls.reduce((total, wall) => total + wall.cost, 0)
        };
      }

      function renderRoomInsulationModule(room) {
        const estimate = roomInsulationEstimate(room);
        if (!estimate.walls.length) {
          return '<section class="room-detail-panel insulation-module"><div class="section-heading"><h2>Isolation par mur</h2></div>' +
            '<p class="room-detail-placeholder">' + escapeHtml(estimate.error) + "</p></section>";
        }
        if (selectedInsulationRoomId !== room.id) {
          selectedInsulationRoomId = room.id;
          selectedInsulationWallIndex = 0;
        }
        selectedInsulationWallIndex = Math.max(0, Math.min(selectedInsulationWallIndex, estimate.walls.length - 1));
        const selectedWall = estimate.walls[selectedInsulationWallIndex];
        const config = selectedWall.config;
        const wallButtons = estimate.walls.map((wall) =>
          '<button class="insulation-wall-option' + (wall.wallIndex === selectedInsulationWallIndex ? " active" : "") +
          '" type="button" data-select-insulation-wall="' + wall.wallIndex + '"><span>Mur ' + (wall.wallIndex + 1) +
          '</span><strong>' + formatQuantity(wall.length) + ' m</strong><small>' +
          (wall.error ? "À vérifier" : formatQuantity(wall.netArea) + " m²") + "</small></button>"
        ).join("");
        const typeOptions = Object.keys(INSULATION_TYPES).map((type) =>
          '<option value="' + type + '"' + (type === config.insulationType ? " selected" : "") + ">" +
          escapeHtml(INSULATION_TYPES[type]) + "</option>"
        ).join("");
        const boardOptions = [
          ["ba13", "BA13 standard"],
          ["hydrofuge", "BA13 hydrofuge"]
        ].map(([type, label]) => '<option value="' + type + '"' +
          (type === config.boardType ? " selected" : "") + ">" + label + "</option>"
        ).join("");
        const wallResult = selectedWall.error
          ? '<p class="insulation-error">' + escapeHtml(selectedWall.error) + "</p>"
          : '<div class="insulation-quantities"><div><span>Surface nette</span><strong>' + formatQuantity(selectedWall.netArea) + ' m²</strong></div>' +
            '<div><span>Plaques ' + (config.doubleLayer ? "× 2 couches" : "") + '</span><strong>' + selectedWall.boardCount + '</strong></div>' +
            '<div><span>Rails (' + formatQuantity(renovationInputs.placoRailLength) + ' m)</span><strong>' + selectedWall.railCount + '</strong></div>' +
            '<div><span>Montants</span><strong>' + selectedWall.studCount + '</strong></div>' +
            (config.insulated
              ? '<div><span>Isolant (' + formatQuantity(renovationInputs.insulationCoverage) + ' m²/paquet)</span><strong>' +
                selectedWall.insulationPackCount + " paquet(s)</strong></div>"
              : '<div><span>Isolant</span><strong>Non prévu</strong></div>') +
            '<div class="insulation-wall-cost"><span>Estimation du mur</span><strong>' + formatMoney(selectedWall.cost) + "</strong></div></div>";
        return '<section class="room-detail-panel insulation-module"><div class="section-heading"><div><h2>Isolation par mur</h2>' +
          '<p class="room-detail-caption">Hauteur utilisée : ' + formatQuantity(estimate.height) + ' m' +
          (room.height == null ? " (valeur par défaut)" : "") + '</p></div><strong class="insulation-total">' +
          (estimate.error ? "À vérifier" : formatMoney(estimate.totalCost)) + '</strong></div>' +
          '<p class="field-note">Sélectionnez un mur dans la liste ou sur le plan. Les prix indicatifs viennent des paramètres matériaux du calculateur rénovation.</p>' +
          '<div class="insulation-layout"><div class="insulation-wall-list" aria-label="Murs de la pièce">' + wallButtons + '</div>' +
          '<div class="insulation-wall-editor"><h3>Mur ' + (selectedInsulationWallIndex + 1) +
          " · " + formatQuantity(selectedWall.length) + " m</h3>" +
          '<div class="insulation-fields"><label class="insulation-check"><input type="checkbox" data-insulation-wall-field="insulated"' +
          (config.insulated ? " checked" : "") + '> Isoler ce mur</label>' +
          '<label class="field">Épaisseur de l’isolant (mm)<input type="number" min="20" max="500" step="5" data-insulation-wall-field="insulationThickness" value="' +
          config.insulationThickness + '"' + (config.insulated ? "" : " disabled") + "></label>" +
          '<label class="field">Type d’isolant<select data-insulation-wall-field="insulationType"' +
          (config.insulated ? "" : " disabled") + ">" + typeOptions + "</select></label>" +
          '<label class="field">Plaque de plâtre<select data-insulation-wall-field="boardType">' + boardOptions + "</select></label>" +
          '<label class="insulation-check"><input type="checkbox" data-insulation-wall-field="doubleLayer"' +
          (config.doubleLayer ? " checked" : "") + "> Doublage (2 couches de plaques)</label>" +
          '<label class="field">Ouvertures à déduire (m²)<input type="number" min="0" max="' +
          (Number.isFinite(selectedWall.grossArea) ? selectedWall.grossArea.toFixed(2) : "0") +
          '" step="0.01" data-insulation-wall-field="openingsArea" value="' + config.openingsArea + '"></label></div>' +
          wallResult + (estimate.error ? '<p class="insulation-error">' + escapeHtml(estimate.error) + "</p>" : "") +
          '<p class="insulation-footnote">Quantités avant pose : plaques et isolant avec les marges configurées, 2 rails par mur et montants selon l’entraxe. Hors vis, bandes, enduit, renforts et main-d’œuvre.</p></div></div></section>';
      }

      function renderRoomDetailView() {
        const room = data.rooms.find((item) => item.id === selectedRoomDetailId);
        if (!room) {
          return '<div class="empty-state">Cette pièce n’existe plus. <button class="text-button" type="button" data-back-floorplan>Retour au plan de la maison</button></div>';
        }
        selectedPlanRoomId = room.id;
        if (selectedFloorPlanWall && selectedFloorPlanWall.roomId !== room.id) selectedFloorPlanWall = null;
        if (room.floorPlanId) selectedFloorPlanId = room.floorPlanId;
        if (selectedInsulationRoomId !== room.id) {
          selectedInsulationRoomId = room.id;
          selectedInsulationWallIndex = 0;
        }
        const plan = data.floorPlans.find((item) => item.id === room.floorPlanId);
        const hasPlanShape = plan && Array.isArray(room.planPoints) && room.planPoints.length >= 3;
        const projects = roomProjects(room);
        const projectIds = new Set(projects.map((project) => project.id));
        const tasks = data.tasks.filter((task) => projectIds.has(task.projectId));
        const materials = data.materials.filter((material) => projectIds.has(material.projectId));
        const plannedBudget = projects.reduce((total, project) => total + Number(project.budget || 0), 0);
        const spentBudget = projects.reduce((total, project) => total + spentFor(project.id), 0);
        const photo = (label, source, alt) => '<figure class="room-photo-tile"><figcaption>' + label + '</figcaption>' +
          (source
            ? '<img src="' + escapeHtml(source) + '" alt="' + escapeHtml(alt) + '" loading="lazy">'
            : '<div class="room-photo-empty">Photo à ajouter</div>') + "</figure>";
        const taskList = tasks.length
          ? '<ul class="room-detail-list">' + tasks.map((task) =>
            '<li><span>' + escapeHtml(task.title) + '</span><span class="room-detail-status">' +
            (task.done ? "Terminée" : task.status === "in-progress" ? "En cours" : "À faire") + "</span></li>"
          ).join("") + "</ul>"
          : '<p class="room-detail-placeholder">Les travaux et étapes de cette pièce apparaîtront ici.</p>';
        const materialList = materials.length
          ? '<ul class="room-detail-list">' + materials.map((material) =>
            '<li><span>' + escapeHtml(material.name) + '</span><span>' +
            formatQuantity(material.quantity) + " " + escapeHtml(material.unit || "unité") + "</span></li>"
          ).join("") + "</ul>"
          : '<p class="room-detail-placeholder">Les matériaux associés aux projets de cette pièce apparaîtront ici.</p>';
        const electricalCount = (room.electricalItems || []).length;
        const plumbingCount = (room.plumbingItems || []).length;
        const insulationEstimate = roomInsulationEstimate(room);
        const insulatedWalls = (room.insulationWalls || []).filter((wall) => wall.insulated).length;
        const insulationCard = '<article class="room-work-card"><span class="room-work-icon">01</span><div><h3>Isolation</h3>' +
          '<p>' + (insulationEstimate.walls.length
            ? insulatedWalls + (insulatedWalls > 1 ? " murs isolés" : " mur isolé") + " · " +
              (insulationEstimate.error ? "à vérifier" : formatMoney(insulationEstimate.totalCost))
            : "Plan de la pièce requis pour calculer les murs.") + "</p></div></article>";
        const electricalCard = '<article class="room-work-card"><span class="room-work-icon">02</span><div><h3>Électricité</h3>' +
          '<p>' + electricalCount + (electricalCount > 1 ? " repères" : " repère") +
          " · " + (room.electricalRoutes || []).length + " cheminement(s) sur le plan</p></div></article>";
        const plumbingCard = '<article class="room-work-card"><span class="room-work-icon">03</span><div><h3>Plomberie</h3>' +
          '<p>' + plumbingCount + (plumbingCount > 1 ? " équipement(s) repéré(s)" : " équipement repéré") + "</p></div></article>";
        const planContent = hasPlanShape
          ? renderFloorPlanCanvas(plan, [room], "", false)
          : '<div class="empty-state">Le plan de cette pièce n’est pas encore dessiné.' +
            '<button class="text-button" type="button" data-show-room-plan="' + escapeHtml(room.id) + '">Ajouter au plan maison complète →</button></div>';
        return '<div class="room-detail-page">' +
          '<div class="room-detail-toolbar"><button class="text-button" type="button" data-back-floorplan>← Plan maison complète</button>' +
          '<div><button class="button secondary small" type="button" data-edit-room="' + escapeHtml(room.id) + '">Modifier la pièce</button>' +
          (hasPlanShape ? '<button class="button small" type="button" data-show-room-plan="' + escapeHtml(room.id) + '">Voir sur le plan général</button>' : "") +
          "</div></div>" +
          '<section class="room-detail-hero"><div><p class="hero-kicker">Fiche pièce</p><h2>' + escapeHtml(room.name) + '</h2>' +
          '<p>' + escapeHtml(formatMeasurement(room.surface, "m²")) + " · " + projects.length +
          (projects.length > 1 ? " projets associés" : " projet associé") + "</p></div>" +
          '<div class="room-detail-measures"><span>Longueur<strong>' + escapeHtml(formatMeasurement(room.length, "m")) +
          '</strong></span><span>Largeur<strong>' + escapeHtml(formatMeasurement(room.width, "m")) +
          '</strong></span><span>Hauteur<strong>' + escapeHtml(formatMeasurement(room.height, "m")) + "</strong></span></div></section>" +
          '<div class="room-detail-layout room-detail-plan-layout' + (floorPlanToolsOpen && hasPlanShape ? " floorplan-wall-panel-open" : "") +
          '"><section class="room-detail-panel"><div class="section-heading"><h2>Plan de la pièce</h2>' +
          '<div class="room-detail-plan-actions">' + (plan ? '<span class="room-detail-caption">' + escapeHtml(plan.name) + "</span>" : "") +
          (hasPlanShape
            ? '<button class="button secondary small" type="button" data-floorplan-measurements-toggle aria-pressed="' +
              floorPlanMeasurementsVisible + '">' + (floorPlanMeasurementsVisible ? "Masquer les mesures" : "Afficher les mesures") + "</button>"
            : "") +
          (hasPlanShape
            ? '<button class="button secondary small" type="button" data-floorplan-precision-toggle aria-pressed="' +
              floorPlanPrecisionMode + '">' + (floorPlanPrecisionMode ? "Mode précision actif" : "Mode précision") + "</button>"
            : "") +
          (hasPlanShape && !floorPlanToolsOpen ? floorPlanToolsToggleMarkup("room-detail-wall-tools") : "") +
          (hasPlanShape ? '<button class="button secondary small plan-library-toggle" type="button" data-plan-library-toggle aria-controls="plan-object-library" aria-expanded="' +
            floorPlanLibraryOpen + '">' + (floorPlanLibraryOpen ? "Fermer la bibliothèque" : "Bibliothèque") + "</button>" : "") +
          "</div></div>" + planContent + floorPlanObjectPropertiesMarkup() +
          '</section><aside class="room-detail-panel floorplan-wall-properties-host" id="room-detail-wall-tools"' +
          (hasPlanShape && floorPlanToolsOpen ? "" : " hidden") +
          '>' + (hasPlanShape ? floorPlanToolsPanelHeaderMarkup("room-detail-wall-tools", "Propriétés du mur") +
            floorPlanWallPropertiesMarkup(room, true) : "") +
          '</aside></div><div class="room-detail-layout"><section class="room-detail-panel"><div class="section-heading"><h2>Photos</h2></div>' +
          '<div class="room-photos room-detail-photos">' + photo("Avant travaux", room.beforePhoto, "Avant travaux : " + room.name) +
          photo("Après travaux", room.afterPhoto, "Après travaux : " + room.name) + "</div>" +
          '<div class="room-detail-subsection"><h2>Notes</h2>' +
          (room.description
            ? '<p class="room-detail-notes">' + escapeHtml(room.description) + "</p>"
            : '<p class="room-detail-placeholder">Ajoutez vos idées, observations et notes dans « Modifier la pièce ».</p>') + "</div></section></div>" +
          '<section class="room-detail-section"><div class="section-heading"><h2>Travaux à réaliser</h2><span class="room-detail-caption">Suivi par pièce</span></div>' +
          '<div class="room-work-grid">' + insulationCard + electricalCard + plumbingCard + "</div>" +
          renderRoomInsulationModule(room) +
          renderRoomFinishControls(room) +
          '<div class="room-detail-panel room-detail-tasks"><h3>Étapes des projets associés</h3>' + taskList + "</div></section>" +
          '<div class="room-detail-layout room-detail-bottom"><section class="room-detail-panel"><div class="section-heading"><h2>Budget de la pièce</h2></div>' +
          '<div class="room-budget-values"><div><span>Budget prévu</span><strong>' + formatMoney(plannedBudget) +
          '</strong></div><div><span>Dépenses enregistrées</span><strong>' + formatMoney(spentBudget) +
          '</strong></div></div><p class="room-detail-placeholder">Montants calculés depuis les projets associés à cette pièce.</p></section>' +
          '<section class="room-detail-panel"><div class="section-heading"><h2>Matériaux</h2></div>' + materialList + "</section></div></div>";
      }

      function floorPlanMeasurements(points) {
        let twiceArea = 0;
        let perimeter = 0;
        let minX = Infinity;
        let maxX = -Infinity;
        let minY = Infinity;
        let maxY = -Infinity;
        points.forEach((point, index) => {
          const next = points[(index + 1) % points.length];
          twiceArea += point.x * next.y - next.x * point.y;
          perimeter += Math.hypot(next.x - point.x, next.y - point.y);
          minX = Math.min(minX, point.x);
          maxX = Math.max(maxX, point.x);
          minY = Math.min(minY, point.y);
          maxY = Math.max(maxY, point.y);
        });
        return {
          area: Math.abs(twiceArea) / 2,
          perimeter,
          length: maxX - minX,
          width: maxY - minY
        };
      }

      function floorPlanInteriorAngle(points, index, orientation) {
        const previous = points[(index - 1 + points.length) % points.length];
        const current = points[index];
        const next = points[(index + 1) % points.length];
        const incoming = { x: current.x - previous.x, y: current.y - previous.y };
        const outgoing = { x: next.x - current.x, y: next.y - current.y };
        const cross = incoming.x * outgoing.y - incoming.y * outgoing.x;
        const dot = incoming.x * outgoing.x + incoming.y * outgoing.y;
        const polygonOrientation = orientation || floorPlanOrientation(points);
        return 180 - Math.atan2(cross, dot) * 180 / Math.PI * polygonOrientation;
      }

      function floorPlanOrientation(points) {
        const signedAreaTwice = points.reduce((area, point, index) => {
          const next = points[(index + 1) % points.length];
          return area + point.x * next.y - next.x * point.y;
        }, 0);
        return signedAreaTwice >= 0 ? 1 : -1;
      }

      function floorPlanBackgroundPoints(plan) {
        return plan && ["image", "pdf"].includes(plan.backgroundType)
          ? [{ x: 0, y: 0 }, { x: Number(plan.backgroundWidth) || 16, y: Number(plan.backgroundHeight) || 10 }]
          : [];
      }

      function floorPlanBackgroundScreenRect(plan, transform) {
        const bounds = floorPlanBackgroundPoints(plan);
        if (bounds.length < 2) return null;
        const topLeft = floorPlanScreenPoint({ x: bounds[0].x, y: bounds[1].y }, transform);
        const bottomRight = floorPlanScreenPoint({ x: bounds[1].x, y: bounds[0].y }, transform);
        return {
          x: topLeft.x, y: topLeft.y,
          width: bottomRight.x - topLeft.x, height: bottomRight.y - topLeft.y
        };
      }

      function floorPlanCameraIsValid(camera) {
        return camera && Number.isFinite(camera.centerX) && Number.isFinite(camera.centerY) &&
          Number.isFinite(camera.scale) && camera.scale > 0 && camera.scale <= 100000 &&
          Number.isFinite(camera.zoom) && camera.zoom >= 0.25 && camera.zoom <= 4 &&
          Number.isFinite(camera.panX) && Math.abs(camera.panX) <= 1000000 &&
          Number.isFinite(camera.panY) && Math.abs(camera.panY) <= 1000000;
      }

      function restoreFloorPlanCamera(planId) {
        if (!planId) return;
        if (floorPlanView.cameraPlanId === planId && floorPlanCameraIsValid(floorPlanView)) return;
        const savedCamera = floorPlanCameras[planId];
        floorPlanView.cameraPlanId = planId;
        if (floorPlanCameraIsValid(savedCamera)) {
          Object.assign(floorPlanView, savedCamera);
          floorPlanView.cameraPlanId = planId;
          return;
        }
        floorPlanView.zoom = 1;
        floorPlanView.panX = 0;
        floorPlanView.panY = 0;
        floorPlanView.centerX = null;
        floorPlanView.centerY = null;
        floorPlanView.scale = null;
      }

      function persistFloorPlanCamera(planId) {
        if (!planId || !floorPlanCameraIsValid(floorPlanView)) return;
        floorPlanCameras[planId] = {
          centerX: floorPlanView.centerX,
          centerY: floorPlanView.centerY,
          scale: floorPlanView.scale,
          zoom: floorPlanView.zoom,
          panX: floorPlanView.panX,
          panY: floorPlanView.panY
        };
        try {
          localStorage.setItem(FLOORPLAN_CAMERA_STORAGE_KEY, JSON.stringify(floorPlanCameras));
        } catch (error) {
          console.warn("La position de caméra ne peut pas être mémorisée.", error);
          showToast("La position de la vue n’a pas pu être mémorisée sur cet appareil.");
        }
      }

      function floorPlanTransformFor(points, plan, preserveCamera) {
        if (preserveCamera && plan) {
          restoreFloorPlanCamera(plan.id);
          if (floorPlanCameraIsValid(floorPlanView)) {
            return {
              centerX: floorPlanView.centerX,
              centerY: floorPlanView.centerY,
              scale: floorPlanView.scale,
              panX: floorPlanView.panX,
              panY: floorPlanView.panY
            };
          }
        }
        const visiblePoints = points.length
          ? [...points, ...floorPlanBackgroundPoints(plan)]
          : floorPlanBackgroundPoints(plan).length
            ? floorPlanBackgroundPoints(plan)
            : [{ x: 0, y: 0 }, { x: 16, y: 10 }];
        const bounds = visiblePoints.reduce((result, point) => ({
          minX: Math.min(result.minX, point.x),
          maxX: Math.max(result.maxX, point.x),
          minY: Math.min(result.minY, point.y),
          maxY: Math.max(result.maxY, point.y)
        }), { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity });
        const centerX = (bounds.minX + bounds.maxX) / 2;
        const centerY = (bounds.minY + bounds.maxY) / 2;
        const spanX = Math.max(bounds.maxX - bounds.minX, 0.1);
        const spanY = Math.max(bounds.maxY - bounds.minY, 0.1);
        const transform = {
          centerX,
          centerY,
          scale: Math.min(700 / spanX, 420 / spanY) * floorPlanView.zoom,
          panX: floorPlanView.panX,
          panY: floorPlanView.panY
        };
        if (preserveCamera && plan) {
          floorPlanView.cameraPlanId = plan.id;
          floorPlanView.centerX = transform.centerX;
          floorPlanView.centerY = transform.centerY;
          floorPlanView.scale = transform.scale;
          persistFloorPlanCamera(plan.id);
        }
        return transform;
      }

      function floorPlanScreenPoint(point, transform) {
        return {
          x: 400 + (point.x - transform.centerX) * transform.scale + (transform.panX || 0),
          y: 250 - (point.y - transform.centerY) * transform.scale + (transform.panY || 0)
        };
      }

      function floorPlanGridStep(scale, worldWidth, worldHeight) {
        const steps = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000];
        const targetStep = 45 / scale;
        return steps.find((step) => step >= targetStep &&
          Math.ceil(worldWidth / step) <= 100 && Math.ceil(worldHeight / step) <= 100) || 1000;
      }

      function floorPlanMetricGridMarkup(transform) {
        const scale = transform.scale;
        const left = transform.centerX + (-400 - (transform.panX || 0)) / scale;
        const right = transform.centerX + (400 - (transform.panX || 0)) / scale;
        const top = transform.centerY + (250 - (transform.panY || 0)) / scale;
        const bottom = transform.centerY + (-250 - (transform.panY || 0)) / scale;
        const minX = Math.min(left, right);
        const maxX = Math.max(left, right);
        const minY = Math.min(top, bottom);
        const maxY = Math.max(top, bottom);
        const step = floorPlanGridStep(scale, maxX - minX, maxY - minY);
        const startX = Math.ceil(minX / step) * step;
        const startY = Math.ceil(minY / step) * step;
        const gridLines = [];
        for (let x = startX, index = 0; x <= maxX && index < 120; x += step, index += 1) {
          const point = floorPlanScreenPoint({ x, y: transform.centerY }, transform);
          const major = Math.abs(Math.round(x / step)) % 5 === 0;
          gridLines.push('<line class="floorplan-grid-line' + (major ? " major" : "") + '" x1="' +
            point.x.toFixed(2) + '" y1="0" x2="' + point.x.toFixed(2) + '" y2="500"></line>');
          if (major && point.x >= 0 && point.x <= 800) {
            gridLines.push('<text class="floorplan-grid-label" x="' + point.x.toFixed(2) +
              '" y="490">' + escapeHtml(formatQuantity(x)) + ' m</text>');
          }
        }
        for (let y = startY, index = 0; y <= maxY && index < 120; y += step, index += 1) {
          const point = floorPlanScreenPoint({ x: transform.centerX, y }, transform);
          const major = Math.abs(Math.round(y / step)) % 5 === 0;
          gridLines.push('<line class="floorplan-grid-line' + (major ? " major" : "") + '" x1="0" y1="' +
            point.y.toFixed(2) + '" x2="800" y2="' + point.y.toFixed(2) + '"></line>');
          if (major && point.y >= 0 && point.y <= 500) {
            gridLines.push('<text class="floorplan-grid-label vertical" x="8" y="' +
              point.y.toFixed(2) + '">' + escapeHtml(formatQuantity(y)) + ' m</text>');
          }
        }
        return gridLines.join("");
      }

      function floorPlanFeatureSymbol(item, scale) {
        const width = Math.max(14, Math.min(150, item.width * scale));
        const height = Math.max(12, Math.min(110, item.height * scale));
        const x = -width / 2;
        const y = -height / 2;
        if (item.type === "door") {
          return '<path class="plan-feature-symbol" d="M' + x.toFixed(2) + ' 0H' + (width / 2).toFixed(2) +
            'M' + x.toFixed(2) + ' 0V-8M' + x.toFixed(2) + ' 0A' +
            (width / 2).toFixed(2) + " " + (width / 2).toFixed(2) + ' 0 0 1 0 ' + (-(width / 2)).toFixed(2) + '"></path>';
        }
        if (item.type === "window") {
          return '<path class="plan-feature-symbol" d="M' + x.toFixed(2) + ' -5H' + (width / 2).toFixed(2) +
            'M' + x.toFixed(2) + ' 0H' + (width / 2).toFixed(2) +
            'M' + x.toFixed(2) + ' 5H' + (width / 2).toFixed(2) + '"></path>';
        }
        if (item.type === "roundTable") {
          return '<ellipse class="plan-feature-symbol" cx="0" cy="0" rx="' + (width / 2).toFixed(2) +
            '" ry="' + (height / 2).toFixed(2) + '"></ellipse>';
        }
        if (item.type === "plant" || item.type === "floorLamp") {
          return '<circle class="plan-feature-symbol" r="' + (Math.min(width, height) / 2).toFixed(2) +
            '"></circle><path class="plan-feature-symbol" d="M0 0V-' + (height / 2.8).toFixed(2) +
            'M0 0l-' + (width / 4).toFixed(2) + ' -' + (height / 4).toFixed(2) +
            'M0 0l' + (width / 4).toFixed(2) + ' -' + (height / 4).toFixed(2) + '"></path>';
        }
        const body = '<rect class="plan-feature-symbol" x="' + x.toFixed(2) + '" y="' + y.toFixed(2) +
          '" width="' + width.toFixed(2) + '" height="' + height.toFixed(2) +
          '" rx="' + (["sofa", "loveseat", "armchair", "bedSingle", "bedDouble", "rug", "bathtub", "shower"].includes(item.type) ? 4 : 1) +
          '"></rect>';
        if (["sofa", "loveseat", "armchair"].includes(item.type)) {
          return body + '<path class="plan-feature-symbol" d="M' + (x + 5).toFixed(2) + " " + (y + height * 0.62).toFixed(2) +
            "H" + (width / 2 - 5).toFixed(2) + "M" + (x + 5).toFixed(2) + " " + (y + 5).toFixed(2) +
            "V" + (y + height - 5).toFixed(2) + "M" + (width / 2 - 5).toFixed(2) + " " + (y + 5).toFixed(2) +
            "V" + (y + height - 5).toFixed(2) + '"></path>';
        }
        if (["bedSingle", "bedDouble"].includes(item.type)) {
          return body + '<path class="plan-feature-symbol" d="M' + x.toFixed(2) + " " + (y + height * 0.28).toFixed(2) +
            "H" + (width / 2).toFixed(2) + "M" + (x + width * 0.28).toFixed(2) + " " + y.toFixed(2) +
            "v" + (height * 0.24).toFixed(2) + '"></path>';
        }
        if (["toilet", "washbasin", "sink"].includes(item.type)) {
          return body + '<ellipse class="plan-feature-symbol" cx="0" cy="0" rx="' + (width * 0.28).toFixed(2) +
            '" ry="' + (height * 0.3).toFixed(2) + '"></ellipse>';
        }
        if (["wardrobe", "dresser", "bookshelf", "kitchenUnit", "kitchenBaseUnit", "kitchenWallUnit", "kitchenIsland", "bathroomDresser", "bathroomShelf"].includes(item.type)) {
          return body + '<path class="plan-feature-symbol" d="M0 ' + y.toFixed(2) + "V" + (y + height).toFixed(2) +
            "M-3 -3h1M3 -3h1" + '"></path>';
        }
        if (["radiator", "oven", "fridge", "freezer", "dishwasher", "washingMachine", "dryer"].includes(item.type)) {
          return body + '<circle class="plan-feature-symbol" r="' + (Math.min(width, height) * 0.23).toFixed(2) +
            '"></circle><path class="plan-feature-symbol" d="M' + (x + 4).toFixed(2) + " " + (y + 4).toFixed(2) +
            "H" + (x + width - 4).toFixed(2) + '"></path>';
        }
        return body + '<path class="plan-feature-symbol" d="M' + (x + width * 0.2).toFixed(2) + " 0H" +
          (x + width * 0.8).toFixed(2) + "M0 " + (y + height * 0.2).toFixed(2) + "V" + (y + height * 0.8).toFixed(2) + '"></path>';
      }

      function renderPlanObjectHandles(width, height) {
        const halfWidth = width / 2;
        const halfHeight = height / 2;
        const rotationY = -halfHeight - 18;
        return '<g class="plan-object-transform-controls"><rect class="plan-object-selection-box" x="' +
          (-halfWidth).toFixed(2) + '" y="' + (-halfHeight).toFixed(2) + '" width="' + width.toFixed(2) +
          '" height="' + height.toFixed(2) + '"></rect><line class="plan-object-rotation-stem" x1="0" y1="' +
          (-halfHeight).toFixed(2) + '" x2="0" y2="' + rotationY.toFixed(2) + '"></line>' +
          '<circle class="plan-object-handle plan-object-rotation-handle" data-plan-object-handle="rotate" cx="0" cy="' +
          rotationY.toFixed(2) + '" r="6" tabindex="-1" aria-label="Tourner l’objet"></circle>' +
          '<circle class="plan-object-handle plan-object-resize-handle" data-plan-object-handle="resize" cx="' +
          halfWidth.toFixed(2) + '" cy="' + halfHeight.toFixed(2) +
          '" r="6" tabindex="-1" aria-label="Redimensionner l’objet"></circle></g>';
      }

      function floorPlanSvgContent(rooms, selectedRoomId, transform, plan, includeDraft, interactive) {
        const backgroundPoints = floorPlanBackgroundPoints(plan);
        const backgroundRect = floorPlanBackgroundScreenRect(plan, transform);
        const backgroundImage = plan && plan.backgroundType === "image" && plan.backgroundImage && backgroundRect
          ? '<image class="floorplan-background-image" href="' + escapeHtml(plan.backgroundImage) +
            '" x="' + backgroundRect.x.toFixed(2) + '" y="' + backgroundRect.y.toFixed(2) +
            '" width="' + backgroundRect.width.toFixed(2) + '" height="' + backgroundRect.height.toFixed(2) +
            '" preserveAspectRatio="none" pointer-events="none"></image>'
          : "";
        const roomMarkup = rooms.map((room, roomIndex) => {
          const points = room.planPoints;
          const selected = room.id === selectedRoomId;
          const screenPoints = points.map((point) => floorPlanScreenPoint(point, transform));
          const area = floorPlanMeasurements(points).area;
          const polygon = screenPoints.map((point) => point.x.toFixed(2) + "," + point.y.toFixed(2)).join(" ");
          const floorMaterial = FLOOR_MATERIALS[room.floorMaterial] || FLOOR_MATERIALS.parquet;
          const floorColor = safeColor(room.floorColor, "#d8c6a9");
          const wallColor = safeColor(room.wallColor, "#829581");
          const floorPatternId = "room-floor-" + roomIndex + "-" +
            String(room.id).replace(/[^a-z0-9_-]/gi, "").slice(0, 40);
          const floorPatternContent = floorMaterial.pattern === "grid"
            ? '<path d="M20 0V20M0 20H20" stroke="#fff" stroke-opacity=".48" stroke-width="1"></path>'
            : floorMaterial.pattern === "boards"
              ? '<path d="M0 10H40M12 0V10M30 10V20" stroke="#fff" stroke-opacity=".42" stroke-width="1"></path>'
              : floorMaterial.pattern === "dots"
                ? '<circle cx="4" cy="4" r="1" fill="#fff" fill-opacity=".4"></circle><circle cx="14" cy="14" r="1" fill="#fff" fill-opacity=".4"></circle>'
                : "";
          const floorPatternMarkup = '<defs><pattern id="' + floorPatternId +
            '" width="' + (floorMaterial.pattern === "boards" ? "40" : "20") +
            '" height="20" patternUnits="userSpaceOnUse"><rect width="100%" height="100%" fill="' + floorColor +
            '"></rect>' + floorPatternContent + "</pattern></defs>";
          const wallSegments = screenPoints.map((point, index) => {
            const next = screenPoints[(index + 1) % screenPoints.length];
            const config = roomInsulationWallSettings(room, index);
            const length = Math.hypot(
              points[(index + 1) % points.length].x - points[index].x,
              points[(index + 1) % points.length].y - points[index].y
            );
            const selectedWall = selectedFloorPlanWall &&
              selectedFloorPlanWall.roomId === room.id && selectedFloorPlanWall.edgeIndex === index;
            const wallLabel = "Mur " + (index + 1) + ", " + formatQuantity(length) + " m, " +
              config.wallThickness + " mm, " + WALL_MATERIALS[config.wallMaterial] +
              (config.insulated ? ", isolé" : "");
            const wallInteractionAttributes = ["floorplan", "roomDetail"].includes(activeView) && interactive !== false
              ? ' data-plan-wall-measurement="' + escapeHtml(room.id) + '" data-plan-wall-index="' + index +
                '" tabindex="0" role="button" aria-label="Sélectionner ' + escapeHtml(wallLabel) + '"'
              : "";
            return '<line class="floorplan-wall-thickness floorplan-wall-' + config.wallType +
              ' floorplan-wall-material-' + config.wallMaterial +
              (selectedWall ? " selected" : "") + '"' + wallInteractionAttributes +
              ' x1="' + point.x.toFixed(2) + '" y1="' +
              point.y.toFixed(2) + '" x2="' + next.x.toFixed(2) + '" y2="' + next.y.toFixed(2) +
              '" stroke-width="' + Math.max(1, config.wallThickness * transform.scale / 1000).toFixed(2) +
              '"><title>' + escapeHtml(wallLabel) + '</title></line>';
          }).join("");
          const edges = screenPoints.map((point, index) => {
            const next = screenPoints[(index + 1) % screenPoints.length];
            const start = points[index];
            const end = points[(index + 1) % points.length];
            const length = Math.hypot(end.x - start.x, end.y - start.y);
            const midpointX = (point.x + next.x) / 2;
            const midpointY = (point.y + next.y) / 2;
            const dimensionInteractionAttributes = ["floorplan", "roomDetail"].includes(activeView) && interactive !== false
              ? ' data-plan-wall-measurement="' + escapeHtml(room.id) + '" data-plan-wall-index="' + index +
                '" tabindex="0" role="button" aria-label="Mur ' + (index + 1) + ', longueur ' +
                escapeHtml(formatQuantity(length)) + ' mètres. Cliquer pour modifier."'
              : "";
            const activeWall = selectedFloorPlanWall &&
              selectedFloorPlanWall.roomId === room.id && selectedFloorPlanWall.edgeIndex === index;
            return '<text class="floorplan-dimension' + (selected || activeWall ? " selected" : "") +
              '"' + dimensionInteractionAttributes + ' x="' + midpointX.toFixed(2) + '" y="' +
              (midpointY - 9).toFixed(2) + '"><title>Mur ' + (index + 1) + ' · ' +
              escapeHtml(formatQuantity(length)) + ' m' +
              (dimensionInteractionAttributes ? " · cliquer pour modifier" : "") + '</title>' +
              escapeHtml(formatQuantity(length)) + ' m</text>';
          }).join("");
          const roomOrientation = floorPlanOrientation(points);
          const angleDimensions = floorPlanMeasurementsVisible
            ? points.map((point, index) => {
              const previousScreen = screenPoints[(index - 1 + screenPoints.length) % screenPoints.length];
              const currentScreen = screenPoints[index];
              const nextScreen = screenPoints[(index + 1) % screenPoints.length];
              const previousVector = { x: previousScreen.x - currentScreen.x, y: previousScreen.y - currentScreen.y };
              const nextVector = { x: nextScreen.x - currentScreen.x, y: nextScreen.y - currentScreen.y };
              const bisector = {
                x: previousVector.x / Math.hypot(previousVector.x, previousVector.y) +
                  nextVector.x / Math.hypot(nextVector.x, nextVector.y),
                y: previousVector.y / Math.hypot(previousVector.x, previousVector.y) +
                  nextVector.y / Math.hypot(nextVector.x, nextVector.y)
              };
              const bisectorLength = Math.hypot(bisector.x, bisector.y) || 1;
              const labelX = currentScreen.x + bisector.x / bisectorLength * 22;
              const labelY = currentScreen.y + bisector.y / bisectorLength * 22;
              const interiorAngle = floorPlanInteriorAngle(points, index, roomOrientation);
              const angleInteractionAttributes = activeView === "floorplan"
                ? ' data-plan-angle-room="' + escapeHtml(room.id) + '" data-plan-angle-index="' + index +
                  '" tabindex="0" role="button" aria-label="Angle intérieur ' + (index + 1) + ', ' +
                  escapeHtml(formatQuantity(interiorAngle)) + ' degrés. Sélectionner pour corriger."'
                : "";
              return '<text class="floorplan-angle-dimension' + (selected && index === selectedPlanPointIndex ? " selected" : "") +
                '"' + angleInteractionAttributes + ' x="' + labelX.toFixed(2) + '" y="' + labelY.toFixed(2) +
                '"><title>Angle intérieur ' + (index + 1) + ' · ' + escapeHtml(formatQuantity(interiorAngle)) +
                '°' + (activeView === "floorplan" ? " · sélectionner pour corriger" : "") + '</title>' +
                escapeHtml(formatQuantity(interiorAngle)) + '°</text>';
            }).join("")
            : "";
          const insulationWallTargets = activeView === "roomDetail" && room.id === selectedRoomDetailId
            ? screenPoints.map((point, index) => {
              const next = screenPoints[(index + 1) % screenPoints.length];
              return '<line class="insulation-wall-target' +
                (index === selectedInsulationWallIndex ? " selected" : "") +
                '" data-insulation-wall="' + index + '" data-insulation-room="' + escapeHtml(room.id) +
                '" x1="' + point.x.toFixed(2) + '" y1="' + point.y.toFixed(2) +
                '" x2="' + next.x.toFixed(2) + '" y2="' + next.y.toFixed(2) +
                '" tabindex="0" role="button" aria-label="Sélectionner le mur ' + (index + 1) + '"></line>';
            }).join("")
            : "";
          const handles = selected ? screenPoints.map((point, index) =>
            '<circle class="floorplan-point' + (index === selectedPlanPointIndex ? " selected" : "") + '" data-plan-point="' + index +
            '" cx="' + point.x.toFixed(2) + '" cy="' + point.y.toFixed(2) + '" r="8" tabindex="0" role="button" aria-label="Angle ' +
            (index + 1) + ', déplacer pour modifier la pièce"></circle>'
          ).join("") : "";
          const electricalRoutes = (room.electricalRoutes || []).map((route) => {
            const routePoints = route.points.map((point) => floorPlanScreenPoint(point, transform));
            const pointsAttribute = routePoints.map((point) => point.x.toFixed(2) + "," + point.y.toFixed(2)).join(" ");
            return '<polyline class="electrical-route electrical-route-' + route.type + '" points="' + pointsAttribute +
              '"><title>' + (route.type === "cable" ? "Cheminement de câble" : "Cheminement de gaine") +
              " · " + formatQuantity(electricalRouteLength(route)) + " m</title></polyline>";
          }).join("");
          const draftRoute = includeDraft !== false && floorPlanRouteDraft &&
            floorPlanRouteDraft.roomId === room.id && floorPlanRouteDraft.points.length
            ? (() => {
              const draftPoints = floorPlanRouteDraft.points.map((point) => floorPlanScreenPoint(point, transform));
              return '<polyline class="electrical-route electrical-route-draft electrical-route-' + floorPlanRouteDraft.type +
                '" points="' + draftPoints.map((point) => point.x.toFixed(2) + "," + point.y.toFixed(2)).join(" ") + '"></polyline>' +
                draftPoints.map((point, index) => '<circle class="electrical-route-draft-point" cx="' +
                  point.x.toFixed(2) + '" cy="' + point.y.toFixed(2) + '" r="5"><title>Point de cheminement ' +
                  (index + 1) + '</title></circle>').join("");
            })()
            : "";
          const electricalMarkers = (room.electricalItems || []).map((item) => {
            const type = ELECTRICAL_TYPES[item.type];
            const position = floorPlanScreenPoint(item, transform);
            const selectedMarker = item.id === selectedElectricalItemId;
            const markerWidth = Math.max(18, Math.min(100, Number(item.width || type.width) * transform.scale));
            const markerHeight = Math.max(18, Math.min(100, Number(item.height || type.height) * transform.scale));
            const scaleX = markerWidth / 26;
            const scaleY = markerHeight / 26;
            const symbol = item.type === "outlet"
              ? '<circle class="electrical-symbol" r="10"></circle><circle class="electrical-symbol" cx="-3" cy="-2" r="1"></circle><circle class="electrical-symbol" cx="3" cy="-2" r="1"></circle><path class="electrical-symbol" d="M0 1v4"></path>'
              : item.type === "switch"
                ? '<rect class="electrical-symbol" x="-8" y="-8" width="16" height="16" rx="3"></rect><path class="electrical-symbol" d="m-4 4 8-8"></path>'
                : item.type === "light"
                  ? '<circle class="electrical-symbol" r="9"></circle><path class="electrical-symbol" d="M-5 0h10M0-5v10M-4-4l8 8M4-4l-8 8"></path>'
                    : item.type === "junction"
                      ? '<rect class="electrical-symbol" x="-7" y="-7" width="14" height="14" rx="2"></rect><path class="electrical-symbol" d="M-4 0h8M0-4v8"></path>'
                  : '<rect class="electrical-symbol" x="-10" y="-8" width="20" height="16" rx="3"></rect><path class="electrical-symbol" d="M-5-3v4M-2-3v4M2-3v4M5-3v4M-5 4h10"></path>';
            const accessibleLabel = type.label + " dans " + room.name + (selectedMarker ? ", sélectionné" : "");
            return '<g class="electrical-marker electrical-' + item.type + (selectedMarker ? " selected" : "") +
              '" style="color:' + safeColor(item.color, type.color) +
              '" data-electrical-id="' + escapeHtml(item.id) + '" data-electrical-room="' + escapeHtml(room.id) +
              '" transform="translate(' + position.x.toFixed(2) + " " + position.y.toFixed(2) +
              ') rotate(' + Number(item.rotation || 0).toFixed(1) + ')" tabindex="0" role="button" aria-label="' +
              escapeHtml(accessibleLabel) + '"><title>' + escapeHtml(type.label + " · " + room.name) +
              '</title><g transform="scale(' + scaleX.toFixed(2) + " " + scaleY.toFixed(2) +
              ')"><circle class="electrical-marker-bg" r="13"></circle>' + symbol + '</g>' +
              (selectedMarker ? renderPlanObjectHandles(markerWidth, markerHeight) : "") + '</g>';
          }).join("");
          const plumbingMarkers = (room.plumbingItems || []).map((item) => {
            const type = PLUMBING_TYPES[item.type];
            const position = floorPlanScreenPoint(item, transform);
            const selectedMarker = item.id === selectedPlumbingItemId;
            const markerWidth = Math.max(18, Math.min(110, Number(item.width || type.width) * transform.scale));
            const markerHeight = Math.max(18, Math.min(110, Number(item.height || type.height) * transform.scale));
            return '<g class="plumbing-marker' + (selectedMarker ? " selected" : "") +
              '" style="color:' + safeColor(item.color, type.color) + '" data-plumbing-id="' +
              escapeHtml(item.id) + '" data-plumbing-room="' + escapeHtml(room.id) +
              '" transform="translate(' + position.x.toFixed(2) + " " + position.y.toFixed(2) +
              ') rotate(' + Number(item.rotation || 0).toFixed(1) + ')" tabindex="0" role="button" aria-label="' +
              escapeHtml(type.label + " dans " + room.name) + '"><title>' + escapeHtml(type.label + " · " + room.name) +
              '</title><g transform="scale(' + (markerWidth / 26).toFixed(2) + " " +
              (markerHeight / 26).toFixed(2) + ')"><circle class="plumbing-marker-bg" r="13"></circle>' +
              '<text class="plumbing-symbol" y="3">' + escapeHtml(type.short) + '</text></g>' +
              (selectedMarker ? renderPlanObjectHandles(markerWidth, markerHeight) : "") + '</g>';
          }).join("");
          const planFeatureMarkers = (room.planFeatures || []).map((item) => {
            const type = PLAN_FEATURE_TYPES[item.type];
            const position = floorPlanScreenPoint(item, transform);
            const selectedMarker = item.id === selectedPlanFeatureId;
            const label = formatQuantity(item.width) + " × " + formatQuantity(item.height) + " m";
            const markerWidth = Math.max(16, Math.min(150, item.width * transform.scale));
            const markerHeight = Math.max(16, Math.min(110, item.height * transform.scale));
            return '<g class="plan-feature-marker plan-feature-' + item.type + (selectedMarker ? " selected" : "") +
              '" style="color:' + safeColor(item.color, type.color) +
              '" data-plan-feature-id="' + escapeHtml(item.id) + '" data-plan-feature-room="' + escapeHtml(room.id) +
              '" transform="translate(' + position.x.toFixed(2) + " " + position.y.toFixed(2) +
              ') rotate(' + Number(item.rotation || 0).toFixed(1) + ')" tabindex="0" role="button" aria-label="' +
              escapeHtml(type.label + " · " + label + " dans " + room.name) + '"><title>' +
              escapeHtml(type.label + " · " + label) + '</title><circle class="plan-feature-hit-area" r="13"></circle>' +
              floorPlanFeatureSymbol(item, transform.scale) +
              (selectedMarker ? renderPlanObjectHandles(markerWidth, markerHeight) : "") +
              '<text class="plan-feature-label" x="0" y="-11">' + escapeHtml(formatQuantity(item.width)) +
              ' m</text></g>';
          }).join("");
          const center = screenPoints.reduce((total, point) => ({
            x: total.x + point.x / screenPoints.length,
            y: total.y + point.y / screenPoints.length
          }), { x: 0, y: 0 });
          const roomInteractionAttributes = activeView === "roomDetail" || interactive === false
            ? ""
            : ' data-plan-room-shape="' + escapeHtml(room.id) + '" tabindex="0" role="button" aria-label="Ouvrir la fiche de ' +
              escapeHtml(room.name) + '"';
          return floorPatternMarkup + '<polygon class="floorplan-shape' + (selected ? " selected" : "") + '"' + roomInteractionAttributes +
            ' points="' + polygon + '" style="fill:url(#' + floorPatternId + ")" +
            ";stroke:" + (selected ? "var(--green-dark)" : wallColor) + ';stroke-width:' + (selected ? "3" : "2") +
            '"></polygon>' + insulationWallTargets + wallSegments + (floorPlanMeasurementsVisible ? edges + angleDimensions : "") +
            handles + electricalRoutes + draftRoute +
            '<text class="floorplan-room-label" x="' + center.x.toFixed(2) + '" y="' + (center.y - 5).toFixed(2) + '">' + escapeHtml(room.name) + '</text>' +
            (floorPlanMeasurementsVisible
              ? '<text class="floorplan-area-label" x="' + center.x.toFixed(2) + '" y="' + (center.y + 16).toFixed(2) + '">' +
                escapeHtml(formatQuantity(area)) + ' m²</text>'
              : "") +
            electricalMarkers + plumbingMarkers + planFeatureMarkers;
        }).join("");
        const draftRoom = includeDraft !== false && floorPlanRoomDraft &&
          floorPlanRoomDraft.planId === (plan && plan.id) && floorPlanRoomDraft.points.length
          ? (() => {
            const element = floorPlanRoomDraft.points.length >= 3 ? "polygon" : "polyline";
            const draftPoints = floorPlanRoomDraft.points.map((point) => {
              const screenPoint = floorPlanScreenPoint(point, transform);
              return screenPoint.x.toFixed(2) + "," + screenPoint.y.toFixed(2);
            }).join(" ");
            return "<" + element + ' class="floorplan-draft-room" points="' + draftPoints +
              '"></' + element + ">";
          })()
          : "";
        const snapGuides = '<g id="floorplan-snap-guides" class="floorplan-snap-guides" visibility="hidden" aria-hidden="true">' +
          '<line id="floorplan-guide-horizontal" class="floorplan-guide-horizontal" visibility="hidden"></line>' +
          '<line id="floorplan-guide-vertical" class="floorplan-guide-vertical" visibility="hidden"></line>' +
          '<line id="floorplan-guide-direct" class="floorplan-guide-direct" visibility="hidden"></line>' +
          '<text id="floorplan-guide-label" class="floorplan-guide-label" visibility="hidden"></text></g>';
        const snapIndicator = '<g id="floorplan-snap-indicator" class="floorplan-snap-indicator" visibility="hidden" aria-hidden="true">' +
          '<circle r="9"></circle><path d="M-13 0H13M0-13V13"></path><text x="13" y="-13"></text></g>';
        return backgroundImage + floorPlanMetricGridMarkup(transform) + roomMarkup + draftRoom +
          floorPlanQuickMeasurementMarkup(transform) + snapGuides + snapIndicator;
      }

      function floorPlanWorldPoint(svg, event, transform) {
        const localPoint = floorPlanLocalPoint(svg, event.clientX, event.clientY);
        if (!localPoint) return null;
        return {
          x: transform.centerX + (localPoint.x - 400 - (transform.panX || 0)) / transform.scale,
          y: transform.centerY - (localPoint.y - 250 - (transform.panY || 0)) / transform.scale
        };
      }

      function roundFloorPlanPoint(point) {
        return {
          x: Number(point.x.toFixed(FLOORPLAN_COORDINATE_DECIMALS)),
          y: Number(point.y.toFixed(FLOORPLAN_COORDINATE_DECIMALS))
        };
      }

      function normalizeFloorPlanPoints(points) {
        const normalized = [];
        points.forEach((point) => {
          const current = roundFloorPlanPoint(point);
          const duplicate = normalized.some((existing) =>
            Math.hypot(current.x - existing.x, current.y - existing.y) <= FLOORPLAN_POINT_MERGE_TOLERANCE);
          if (!duplicate) {
            normalized.push(current);
          }
        });
        return normalized;
      }

      function repairFloorPlanPoints(points) {
        const normalized = normalizeFloorPlanPoints(points);
        let changed = true;
        while (changed && normalized.length > 3) {
          changed = false;
          for (let index = 0; index < normalized.length; index += 1) {
            const nextIndex = (index + 1) % normalized.length;
            if (Math.hypot(
              normalized[nextIndex].x - normalized[index].x,
              normalized[nextIndex].y - normalized[index].y
            ) >= 0.01) continue;
            normalized.splice(nextIndex, 1);
            changed = true;
            break;
          }
        }
        return normalized;
      }

      function floorPlanObjectSnapGeometry(item, collection) {
        const definition = collection === "planFeatures" ? PLAN_FEATURE_TYPES[item.type]
          : collection === "electricalItems" ? ELECTRICAL_TYPES[item.type]
            : PLUMBING_TYPES[item.type];
        const width = Number(item.width) || definition && definition.width || 0.1;
        const height = Number(item.height) || definition && definition.height || 0.1;
        const angle = -Number(item.rotation || 0) * Math.PI / 180;
        const cosine = Math.cos(angle);
        const sine = Math.sin(angle);
        const transform = (x, y) => ({
          x: item.x + x * cosine - y * sine,
          y: item.y + x * sine + y * cosine
        });
        const corners = [
          transform(-width / 2, -height / 2), transform(width / 2, -height / 2),
          transform(width / 2, height / 2), transform(-width / 2, height / 2)
        ];
        return {
          center: { x: item.x, y: item.y },
          corners,
          edges: corners.map((start, index) => ({
            start, end: corners[(index + 1) % corners.length]
          }))
        };
      }

      function floorPlanSnapPoint(point, planId, options) {
        const normalizedPoint = roundFloorPlanPoint(point);
        const config = options || {};
        const scale = floorPlanTransform && floorPlanTransform.scale;
        if (!Number.isFinite(scale) || scale <= 0) return { point: normalizedPoint, target: null, guides: null };
        const radius = FLOORPLAN_SNAP_RADII[floorPlanSnapSensitivity];
        const candidates = [];
        const alignmentAnchors = [];
        const addCandidate = (candidate, kind, label, priority, guides) => {
          const normalizedCandidate = roundFloorPlanPoint(candidate);
          const distance = Math.hypot(
            (normalizedCandidate.x - normalizedPoint.x) * scale,
            (normalizedCandidate.y - normalizedPoint.y) * scale
          );
          if (distance <= radius) {
            candidates.push({ point: normalizedCandidate, kind, label, priority, distance, guides });
          }
        };
        const addAnchor = (anchor) => alignmentAnchors.push(roundFloorPlanPoint(anchor));
        const rooms = data.rooms.filter((room) => room.floorPlanId === planId &&
          Array.isArray(room.planPoints) && room.planPoints.length >= 3);
        rooms.forEach((room) => {
          const skipRoomGeometry = config.excludeRoomGeometry && room.id === config.excludeRoomId;
          if (!skipRoomGeometry) {
            room.planPoints.forEach((corner, index) => {
              if (room.id === config.excludeRoomId && index === config.excludePointIndex) return;
              const isAdjacentPoint = room.id === config.excludeRoomId &&
                config.excludePointIndex !== undefined &&
                (index === (config.excludePointIndex - 1 + room.planPoints.length) % room.planPoints.length ||
                  index === (config.excludePointIndex + 1) % room.planPoints.length);
              addCandidate(corner, isAdjacentPoint ? "merge-point" : "corner",
                isAdjacentPoint ? "Fusionner les sommets" : "Coin de pièce", 0, {
                vertical: corner.x, horizontal: corner.y
              });
              addAnchor(corner);
            });
            room.planPoints.forEach((start, index) => {
              const end = room.planPoints[(index + 1) % room.planPoints.length];
              if (room.id === config.excludeRoomId && config.excludePointIndex !== undefined &&
                (index === config.excludePointIndex ||
                  (index + 1) % room.planPoints.length === config.excludePointIndex)) return;
              const dx = end.x - start.x;
              const dy = end.y - start.y;
              const lengthSquared = dx * dx + dy * dy;
              if (lengthSquared <= 0) return;
              const midpoint = { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 };
              const wallGuide = { line: { start, end } };
              addCandidate(midpoint, "wall-midpoint", "Milieu du mur", 1, wallGuide);
              const ratio = Math.max(0, Math.min(1,
                ((normalizedPoint.x - start.x) * dx + (normalizedPoint.y - start.y) * dy) / lengthSquared));
              addCandidate({ x: start.x + ratio * dx, y: start.y + ratio * dy },
                "wall", "Alignement sur le mur", 1, wallGuide);
              addAnchor(midpoint);
            });
          }
          if (config.includeObjects !== false && !skipRoomGeometry) {
            ["planFeatures", "electricalItems", "plumbingItems"].forEach((collection) => {
              (room[collection] || []).forEach((item) => {
                if (item.id === config.excludeItemId) return;
                const geometry = floorPlanObjectSnapGeometry(item, collection);
                const featureType = collection === "planFeatures" && ["door", "window"].includes(item.type)
                  ? item.type : "";
                const noun = featureType === "door" ? "porte" : featureType === "window" ? "fenêtre" : "objet";
                addCandidate(geometry.center, "center", "Centre de l’objet", 2, {
                  vertical: geometry.center.x, horizontal: geometry.center.y
                });
                addAnchor(geometry.center);
                geometry.corners.forEach((corner) => {
                  addCandidate(corner, "object-corner", "Coin " + noun, 2, {
                    vertical: corner.x, horizontal: corner.y
                  });
                  addAnchor(corner);
                });
                geometry.edges.forEach(({ start, end }) => {
                  const midpoint = { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 };
                  const guide = { line: { start, end } };
                  addCandidate(midpoint, "object-edge-midpoint", "Bord " + noun, 3, guide);
                  const edgeX = end.x - start.x;
                  const edgeY = end.y - start.y;
                  const edgeLengthSquared = edgeX * edgeX + edgeY * edgeY;
                  const ratio = edgeLengthSquared
                    ? Math.max(0, Math.min(1,
                      ((normalizedPoint.x - start.x) * edgeX + (normalizedPoint.y - start.y) * edgeY) /
                      edgeLengthSquared))
                    : 0;
                  addCandidate({ x: start.x + ratio * edgeX, y: start.y + ratio * edgeY },
                    "object-edge", "Bord " + noun, 3, guide);
                  addAnchor(midpoint);
                });
              });
            });
          }
        });
        if (Array.isArray(config.draftPoints) && config.draftPoints.length >= 3) {
          const firstPoint = config.draftPoints[0];
          addCandidate(firstPoint, "draft-close", "Fermer le contour", -1, {
            vertical: firstPoint.x, horizontal: firstPoint.y
          });
        }
        const nearestDirect = candidates.reduce((best, candidate) =>
          !best || candidate.distance < best.distance - 0.5 ||
            (Math.abs(candidate.distance - best.distance) <= 0.5 && candidate.priority < best.priority)
            ? candidate : best, null);
        if (!nearestDirect || nearestDirect.distance > Math.max(3, radius * 0.35)) {
          alignmentAnchors.forEach((anchor) => {
            const dx = Math.abs(anchor.x - normalizedPoint.x) * scale;
            const dy = Math.abs(anchor.y - normalizedPoint.y) * scale;
            if (dx <= radius) {
              addCandidate({ x: anchor.x, y: normalizedPoint.y }, "align-vertical",
                "Alignement vertical", 4, { vertical: anchor.x });
            }
            if (dy <= radius) {
              addCandidate({ x: normalizedPoint.x, y: anchor.y }, "align-horizontal",
                "Alignement horizontal", 4, { horizontal: anchor.y });
            }
          });
        }
        const nearest = candidates.reduce((best, candidate) =>
          !best || candidate.distance < best.distance - 0.5 ||
            (Math.abs(candidate.distance - best.distance) <= 0.5 && candidate.priority < best.priority)
            ? candidate : best, null);
        return nearest
          ? { point: nearest.point, target: nearest, guides: nearest.guides || null }
          : { point: normalizedPoint, target: null, guides: null };
      }

      function floorPlanAngleSnapPoint(points, point) {
        if (!Array.isArray(points) || points.length < 2) {
          return { point, corrected: false, currentAngle: null };
        }
        const previous = points[points.length - 2];
        const pivot = points[points.length - 1];
        const incomingLength = Math.hypot(pivot.x - previous.x, pivot.y - previous.y);
        const outgoingX = point.x - pivot.x;
        const outgoingY = point.y - pivot.y;
        const outgoingLength = Math.hypot(outgoingX, outgoingY);
        if (incomingLength < 0.01 || outgoingLength < 0.01) {
          return { point, corrected: false, currentAngle: null };
        }
        const backwardAngle = Math.atan2(previous.y - pivot.y, previous.x - pivot.x);
        const outgoingAngle = Math.atan2(outgoingY, outgoingX);
        const relativeAngle = Math.atan2(
          Math.sin(outgoingAngle - backwardAngle), Math.cos(outgoingAngle - backwardAngle)
        );
        const currentAngle = Math.abs(relativeAngle) * 180 / Math.PI;
        const allowedAngles = [45, 90, 135, 180];
        const targetAngle = allowedAngles.reduce((nearest, angle) =>
          Math.abs(angle - currentAngle) < Math.abs(nearest - currentAngle) ? angle : nearest, allowedAngles[0]);
        if (Math.abs(targetAngle - currentAngle) > FLOORPLAN_ANGLE_SNAP_TOLERANCE) {
          return { point, corrected: false, currentAngle };
        }
        const direction = relativeAngle < 0 ? -1 : 1;
        const snappedAngle = backwardAngle + direction * targetAngle * Math.PI / 180;
        const snappedPoint = roundFloorPlanPoint({
          x: pivot.x + outgoingLength * Math.cos(snappedAngle),
          y: pivot.y + outgoingLength * Math.sin(snappedAngle)
        });
        return {
          point: snappedPoint,
          corrected: Math.hypot(snappedPoint.x - point.x, snappedPoint.y - point.y) > 0.00001,
          angle: targetAngle,
          currentAngle,
          guides: { line: { start: pivot, end: snappedPoint } }
        };
      }

      function finishFloorPlanRoomDraft() {
        const draft = floorPlanRoomDraft;
        const name = (document.getElementById("floorplan-drawn-room-name") &&
          document.getElementById("floorplan-drawn-room-name").value || "").trim();
        const plan = draft && data.floorPlans.find((item) => item.id === draft.planId);
        const points = draft ? repairFloorPlanPoints(draft.points) : [];
        if (!plan || !name || name.length > 40 || !validFloorPlanPolygon(points)) {
          showToast("Saisissez un nom valide et placez au moins trois angles qui forment une pièce sans croisement.");
          return false;
        }
        if (data.rooms.some((room) => room.name.localeCompare(name, "fr", { sensitivity: "base" }) === 0)) {
          showToast("Une pièce porte déjà ce nom. Choisissez un nom différent.");
          return false;
        }
        const normalizedPoints = normalizeFloorPlanPoints(points);
        const measurements = floorPlanMeasurements(normalizedPoints);
        const room = {
          id: id(), name, floorPlanId: plan.id, planPoints: normalizedPoints,
          length: Number(measurements.length.toFixed(2)),
          width: Number(measurements.width.toFixed(2)),
          height: null,
          surface: Number(measurements.area.toFixed(2)),
          description: "", beforePhoto: "", afterPhoto: "", electricalItems: [], plumbingItems: [], planFeatures: [],
          electricalRoutes: [], openingsArea: 0
        };
        const previousData = data;
        const previousRoomId = selectedPlanRoomId;
        const previousPointIndex = selectedPlanPointIndex;
        data = { ...data, rooms: [...data.rooms, room] };
        selectedPlanRoomId = room.id;
        selectedPlanPointIndex = 0;
        if (!saveData()) {
          data = previousData;
          selectedPlanRoomId = previousRoomId;
          selectedPlanPointIndex = previousPointIndex;
          return false;
        }
        const mergedCount = Math.max(0, draft.points.length - normalizedPoints.length);
        floorPlanRoomDraft = null;
        floorPlanActiveTool = "select";
        render();
        showToast(mergedCount
          ? "La pièce « " + name + " » a été fermée; " + mergedCount + " point(s) parasite(s) fusionné(s)."
          : "La pièce « " + name + " » a été dessinée et enregistrée.");
        return true;
      }

      function updateFloorPlanSnapIndicator(svg, snap) {
        const indicator = svg && svg.querySelector("#floorplan-snap-indicator");
        const guides = svg && svg.querySelector("#floorplan-snap-guides");
        const snapped = Boolean(snap && (snap.target || snap.guides) && floorPlanTransform);
        const hasFeedback = Boolean(snap && (snapped || snap.measurement) && floorPlanTransform);
        const status = document.querySelector("[data-floorplan-snap-status]");
        if (svg) svg.classList.toggle("snap-active", snapped);
        if (status) {
          status.classList.toggle("active", snapped);
          status.textContent = snapped
            ? "Aimant actif · " + (snap.target ? snap.target.label : "alignement")
            : snap && snap.measurement ? snap.measurement : "Accrochage magnétique prêt";
        }
        if (guides) {
          const horizontal = guides.querySelector("#floorplan-guide-horizontal");
          const vertical = guides.querySelector("#floorplan-guide-vertical");
          const directLine = guides.querySelector("#floorplan-guide-direct");
          const label = guides.querySelector("#floorplan-guide-label");
          const guideData = snap && snap.guides;
          if (!hasFeedback) {
            guides.setAttribute("visibility", "hidden");
          } else {
            if (guideData && Number.isFinite(guideData.horizontal)) {
              const y = floorPlanScreenPoint({ x: floorPlanTransform.centerX, y: guideData.horizontal },
                floorPlanTransform).y;
              horizontal.setAttribute("x1", "0");
              horizontal.setAttribute("x2", "800");
              horizontal.setAttribute("y1", y.toFixed(2));
              horizontal.setAttribute("y2", y.toFixed(2));
              horizontal.setAttribute("visibility", "visible");
            } else horizontal.setAttribute("visibility", "hidden");
            if (guideData && Number.isFinite(guideData.vertical)) {
              const x = floorPlanScreenPoint({ x: guideData.vertical, y: floorPlanTransform.centerY },
                floorPlanTransform).x;
              vertical.setAttribute("x1", x.toFixed(2));
              vertical.setAttribute("x2", x.toFixed(2));
              vertical.setAttribute("y1", "0");
              vertical.setAttribute("y2", "500");
              vertical.setAttribute("visibility", "visible");
            } else vertical.setAttribute("visibility", "hidden");
            if (guideData && guideData.line) {
              const start = floorPlanScreenPoint(guideData.line.start, floorPlanTransform);
              const end = floorPlanScreenPoint(guideData.line.end, floorPlanTransform);
              directLine.setAttribute("x1", start.x.toFixed(2));
              directLine.setAttribute("y1", start.y.toFixed(2));
              directLine.setAttribute("x2", end.x.toFixed(2));
              directLine.setAttribute("y2", end.y.toFixed(2));
              directLine.setAttribute("visibility", "visible");
            } else directLine.setAttribute("visibility", "hidden");
            guides.setAttribute("visibility", "visible");
          }
          if (hasFeedback && snap.measurement) {
            const position = floorPlanScreenPoint(snap.point, floorPlanTransform);
            label.setAttribute("x", (position.x + 14).toFixed(2));
            label.setAttribute("y", (position.y + 24).toFixed(2));
            label.textContent = snap.measurement;
            label.setAttribute("visibility", "visible");
          } else label.setAttribute("visibility", "hidden");
        }
        if (!indicator) return;
        if (!hasFeedback) {
          indicator.setAttribute("visibility", "hidden");
          return;
        }
        const position = floorPlanScreenPoint(snap.point, floorPlanTransform);
        indicator.setAttribute("transform", "translate(" + position.x.toFixed(2) + " " + position.y.toFixed(2) + ")");
        indicator.classList.toggle("unsnapped", !snapped);
        indicator.querySelector("text").textContent = snap.target ? snap.target.label : "";
        indicator.setAttribute("visibility", snapped ? "visible" : "hidden");
      }

      function floorPlanCurrentTool() {
        if (floorPlanPanMode) return "pan";
        if (floorPlanRoomDraft || floorPlanRouteDraft || floorPlanCalibrationMode ||
          selectedElectricalType || selectedPlumbingType || selectedPlanFeatureType || activeElectricalRouteType) {
          return "draw";
        }
        return floorPlanActiveTool;
      }

      function activateFloorPlanDrawingTool() {
        floorPlanActiveTool = "draw";
        floorPlanPanMode = false;
        floorPlanPanDrag = null;
        floorPlanMeasurePoints = [];
      }

      function selectedFloorPlanObject() {
        const room = data.rooms.find((item) => item.id === selectedPlanRoomId);
        if (!room) return null;
        const selections = [
          ["planFeatures", selectedPlanFeatureId],
          ["electricalItems", selectedElectricalItemId],
          ["plumbingItems", selectedPlumbingItemId]
        ];
        for (const [collection, selectedId] of selections) {
          const item = selectedId && (room[collection] || []).find((entry) => entry.id === selectedId);
          if (item) return { room, collection, item };
        }
        return null;
      }

      function floorPlanObjectPropertiesMarkup() {
        const selection = selectedFloorPlanObject();
        if (!selection) return "";
        const { room, collection, item } = selection;
        const type = collection === "planFeatures" ? PLAN_FEATURE_TYPES[item.type]
          : collection === "electricalItems" ? ELECTRICAL_TYPES[item.type]
            : PLUMBING_TYPES[item.type];
        if (!type) return "";
        return '<section class="floorplan-object-properties" aria-label="Propriétés de l’objet sélectionné">' +
          '<div class="floorplan-object-properties-header"><div><h2>Objet sélectionné</h2><p>' +
          escapeHtml(type.label + " · " + room.name) + '</p></div><div class="floorplan-object-actions">' +
          '<button class="button secondary small" type="button" data-floorplan-duplicate>Dupliquer</button>' +
          '<button class="text-button danger" type="button" data-floorplan-object-delete>Supprimer</button></div></div>' +
          '<div class="floorplan-object-property-fields">' +
          '<label class="field">Largeur (m)<input type="number" min="0.05" max="20" step="0.01" required ' +
          'data-plan-feature-input="width" value="' + escapeHtml(String(item.width)) + '"></label>' +
          '<label class="field">Profondeur (m)<input type="number" min="0.05" max="20" step="0.01" required ' +
          'data-plan-feature-input="height" value="' + escapeHtml(String(item.height)) + '"></label>' +
          '<label class="field">Orientation (°)<input type="number" min="-180" max="180" step="0.1" required ' +
          'data-plan-feature-input="rotation" value="' + escapeHtml(String(item.rotation || 0)) + '"></label>' +
          '<label class="field">Couleur<input type="color" data-floorplan-object-color value="' +
          safeColor(item.color, type.color) + '"></label></div></section>';
      }

      function floorPlanQuickToolbarMarkup() {
        const activeTool = floorPlanCurrentTool();
        const selectedObject = selectedFloorPlanObject();
        const tools = [
          ["select", "Sélection", '<path d="m5 3 14 11-7 1-3 6z"/>'],
          ["draw", "Dessin", '<path d="M4 20h4l10-10-4-4L4 16zM12.5 7.5l4 4"/>'],
          ["pan", "Déplacer", '<path d="M8 11V5a2 2 0 0 1 4 0v5-2a2 2 0 0 1 4 0v2-1a2 2 0 0 1 4 0v6c0 4-2 6-6 6h-2c-2 0-3-1-4-2l-4-5a2 2 0 0 1 3-3l3 3"/>'],
          ["rotate", "Rotation", '<path d="M20 7v5h-5M4 17v-5h5M5 9a7 7 0 0 1 12-3l3 3M4 15l3 3a7 7 0 0 0 12-3"/>'],
          ["measure", "Mesurer", '<path d="M3 16 16 3l5 5L8 21zM12 7l2 2M9 10l2 2M6 13l2 2"/>']
        ];
        const buttons = tools.map(([tool, label, iconPath]) =>
          '<button class="floorplan-quick-tool' + (activeTool === tool ? " active" : "") +
          '" type="button" data-floorplan-tool="' + tool + '" aria-pressed="' + (activeTool === tool) +
          '" title="' + label + '" aria-label="' + label + '">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
          iconPath + '</svg><span>' + label + "</span></button>"
        ).join("");
        return '<div class="floorplan-quick-toolbar" role="toolbar" aria-label="Outils rapides du plan">' +
          buttons + '<button class="floorplan-quick-tool' + (selectedObject ? "" : " unavailable") +
          '" type="button" data-floorplan-duplicate' + (selectedObject ? "" : " disabled") +
          ' title="Dupliquer l’objet sélectionné" aria-label="Dupliquer l’objet sélectionné">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
          '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>' +
          "<span>Dupliquer</span></button>" +
          '<label class="floorplan-snap-sensitivity">Aimant ' +
          '<select data-floorplan-snap-sensitivity aria-label="Sensibilité de l’accrochage magnétique">' +
          '<option value="low"' + (floorPlanSnapSensitivity === "low" ? " selected" : "") + '>Faible</option>' +
          '<option value="medium"' + (floorPlanSnapSensitivity === "medium" ? " selected" : "") + '>Moyenne</option>' +
          '<option value="high"' + (floorPlanSnapSensitivity === "high" ? " selected" : "") + '>Forte</option>' +
          '<option value="veryHigh"' + (floorPlanSnapSensitivity === "veryHigh" ? " selected" : "") + '>Très forte</option>' +
          '</select></label>' +
          '<span class="floorplan-snap-status" data-floorplan-snap-status aria-live="polite">Accrochage magnétique prêt</span></div>';
      }

      function activateFloorPlanQuickTool(tool) {
        if (!["select", "draw", "pan", "rotate", "measure"].includes(tool)) return;
        if ((floorPlanRouteDraft || activeElectricalRouteType || floorPlanCalibrationMode) ||
          (floorPlanRoomDraft && tool !== "draw")) {
          showToast("Terminez ou annulez le tracé en cours avant de changer d’outil.");
          return;
        }
        if (tool === "draw") {
          if (!selectedFloorPlanId) {
            showToast("Créez ou sélectionnez un plan avant de dessiner.");
            return;
          }
          activateFloorPlanDrawingTool();
          selectedElectricalType = "";
          selectedPlumbingType = "";
          selectedPlanFeatureType = "";
          setPlanLibraryContext(data.rooms.find((room) => room.id === selectedPlanRoomId));
          selectedPlanLibraryCategory = "Murs";
          floorPlanLibraryOpen = true;
          if (!floorPlanRoomDraft) {
            floorPlanRoomDraft = { planId: selectedFloorPlanId, points: [], name: "" };
          }
          render();
          showToast("Cliquez sur les angles de la pièce, puis terminez le contour dans le panneau Murs.");
          return;
        }
        floorPlanActiveTool = tool;
        floorPlanPanMode = tool === "pan";
        floorPlanPanDrag = null;
        floorPlanMeasurePoints = [];
        selectedElectricalType = "";
        selectedPlumbingType = "";
        selectedPlanFeatureType = "";
        render();
      }

      function duplicateSelectedFloorPlanItem() {
        const selection = selectedFloorPlanObject();
        if (!selection) {
          showToast("Sélectionnez un objet du plan avant de le dupliquer.");
          return;
        }
        const { room, collection, item } = selection;
        const offsets = [[0.3, 0.3], [0.3, -0.3], [-0.3, 0.3], [-0.3, -0.3], [0.5, 0], [0, -0.5]];
        const offset = offsets.find(([x, y]) =>
          floorPlanContainsPoint({ x: item.x + x, y: item.y + y }, room.planPoints));
        if (!offset) {
          showToast("Aucun espace libre à proximité ne permet de dupliquer cet objet.");
          return;
        }
        const duplicate = {
          ...item,
          id: id(),
          x: Number((item.x + offset[0]).toFixed(FLOORPLAN_COORDINATE_DECIMALS)),
          y: Number((item.y + offset[1]).toFixed(FLOORPLAN_COORDINATE_DECIMALS))
        };
        const previousItems = room[collection] || [];
        room[collection] = [...previousItems, duplicate];
        if (!saveData()) {
          room[collection] = previousItems;
          return;
        }
        selectedPlanRoomId = room.id;
        if (collection === "planFeatures") selectedPlanFeatureId = duplicate.id;
        else if (collection === "electricalItems") selectedElectricalItemId = duplicate.id;
        else selectedPlumbingItemId = duplicate.id;
        render();
        showToast("L’objet a été dupliqué dans " + room.name + ".");
      }

      function floorPlanQuickMeasurementMarkup(transform) {
        if (floorPlanCurrentTool() !== "measure" || !floorPlanMeasurePoints.length) return "";
        const points = floorPlanMeasurePoints.map((point) => floorPlanScreenPoint(point, transform));
        if (points.length === 1) {
          return '<circle class="floorplan-quick-measure-point" cx="' + points[0].x.toFixed(2) +
            '" cy="' + points[0].y.toFixed(2) + '" r="6"></circle>';
        }
        const distance = Math.hypot(
          floorPlanMeasurePoints[1].x - floorPlanMeasurePoints[0].x,
          floorPlanMeasurePoints[1].y - floorPlanMeasurePoints[0].y
        );
        const middleX = (points[0].x + points[1].x) / 2;
        const middleY = (points[0].y + points[1].y) / 2;
        return '<line class="floorplan-quick-measure-line" x1="' + points[0].x.toFixed(2) +
          '" y1="' + points[0].y.toFixed(2) + '" x2="' + points[1].x.toFixed(2) +
          '" y2="' + points[1].y.toFixed(2) + '"></line><text class="floorplan-quick-measure-label" x="' +
          middleX.toFixed(2) + '" y="' + (middleY - 9).toFixed(2) + '">' + escapeHtml(formatQuantity(distance)) +
          " m</text>";
      }

      function floorPlanLocalPoint(svg, clientX, clientY) {
        const matrix = svg.getScreenCTM();
        if (!matrix) return null;
        const screenPoint = svg.createSVGPoint();
        screenPoint.x = clientX;
        screenPoint.y = clientY;
        return screenPoint.matrixTransform(matrix.inverse());
      }

      function renderFloorPlanSvg(rooms, selectedRoomId, plan, includeDraft, interactive) {
        const allPoints = rooms.flatMap((room) => room.planPoints);
        const preserveCamera = activeView === "floorplan";
        if (preserveCamera) restoreFloorPlanCamera(plan && plan.id);
        floorPlanTransform = floorPlanTransformFor(allPoints, plan, preserveCamera);
        const accessiblePlanLabel = activeView === "roomDetail"
          ? "Plan de " + ((data.rooms.find((room) => room.id === selectedRoomDetailId) || {}).name || "la pièce")
          : "Plan complet de la maison";
        return '<svg id="floorplan-canvas" class="floorplan-canvas' +
          " tool-" + floorPlanCurrentTool() +
          (selectedElectricalType || selectedPlumbingType ? " placing-electrical" : "") +
          (activeElectricalRouteType ? " placing-route" : "") +
          (floorPlanRoomDraft ? " drawing-room" : "") +
          (floorPlanCalibrationMode ? " calibrating" : "") +
          '" viewBox="0 0 800 500" preserveAspectRatio="none" role="group" aria-label="' + escapeHtml(accessiblePlanLabel) + '">' +
          floorPlanSvgContent(rooms, selectedRoomId, floorPlanTransform, plan, includeDraft, interactive) +
          floorPlanCalibrationMarkup(floorPlanTransform) + '</svg>';
      }

      function floorPlanCalibrationMarkup(transform) {
        const calibrationMarks = floorPlanCalibrationPoints.map((point, index) => {
          const screenPoint = floorPlanScreenPoint(point, transform);
          return '<circle class="floorplan-calibration-point" cx="' + screenPoint.x.toFixed(2) + '" cy="' +
            screenPoint.y.toFixed(2) + '" r="9"><title>Point de mesure ' + (index + 1) + '</title></circle>';
        }).join("");
        const calibrationLine = floorPlanCalibrationPoints.length === 2
          ? (() => {
            const first = floorPlanScreenPoint(floorPlanCalibrationPoints[0], transform);
            const second = floorPlanScreenPoint(floorPlanCalibrationPoints[1], transform);
            return '<line class="floorplan-calibration-line" x1="' + first.x.toFixed(2) + '" y1="' +
              first.y.toFixed(2) + '" x2="' + second.x.toFixed(2) + '" y2="' + second.y.toFixed(2) + '"></line>';
          })()
          : "";
        return calibrationLine + calibrationMarks;
      }

      function floorPlanMiniMapTransformFor(rooms, plan) {
        const points = [...rooms.flatMap((room) => room.planPoints), ...floorPlanBackgroundPoints(plan)];
        const visiblePoints = points.length ? points : [{ x: 0, y: 0 }, { x: 16, y: 10 }];
        const bounds = visiblePoints.reduce((result, point) => ({
          minX: Math.min(result.minX, point.x),
          maxX: Math.max(result.maxX, point.x),
          minY: Math.min(result.minY, point.y),
          maxY: Math.max(result.maxY, point.y)
        }), { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity });
        const spanX = Math.max(bounds.maxX - bounds.minX, 0.1);
        const spanY = Math.max(bounds.maxY - bounds.minY, 0.1);
        return {
          centerX: (bounds.minX + bounds.maxX) / 2,
          centerY: (bounds.minY + bounds.maxY) / 2,
          scale: Math.min(700 / spanX, 420 / spanY),
          panX: 0,
          panY: 0
        };
      }

      function floorPlanMiniMapViewportMarkup() {
        if (!floorPlanTransform || !floorPlanMiniMapTransform || !floorPlanTransform.scale) return "";
        const panX = floorPlanTransform.panX || 0;
        const panY = floorPlanTransform.panY || 0;
        const worldCorners = [
          {
            x: floorPlanTransform.centerX + (-400 - panX) / floorPlanTransform.scale,
            y: floorPlanTransform.centerY - (-250 - panY) / floorPlanTransform.scale
          },
          {
            x: floorPlanTransform.centerX + (400 - panX) / floorPlanTransform.scale,
            y: floorPlanTransform.centerY - (250 - panY) / floorPlanTransform.scale
          }
        ].map((point) => floorPlanScreenPoint(point, floorPlanMiniMapTransform));
        const left = Math.max(0, Math.min(800, Math.min(worldCorners[0].x, worldCorners[1].x)));
        const top = Math.max(0, Math.min(500, Math.min(worldCorners[0].y, worldCorners[1].y)));
        const right = Math.max(left, Math.min(800, Math.max(worldCorners[0].x, worldCorners[1].x)));
        const bottom = Math.max(top, Math.min(500, Math.max(worldCorners[0].y, worldCorners[1].y)));
        return '<rect class="floorplan-minimap-viewport" x="' + left.toFixed(2) + '" y="' + top.toFixed(2) +
          '" width="' + Math.max(4, right - left).toFixed(2) + '" height="' + Math.max(4, bottom - top).toFixed(2) +
          '" rx="3"></rect>';
      }

      function floorPlanMiniMapBackgroundMarkup(plan, transform) {
        const rect = floorPlanBackgroundScreenRect(plan, transform);
        if (!rect) return "";
        const coordinates = ' x="' + rect.x.toFixed(2) + '" y="' + rect.y.toFixed(2) +
          '" width="' + rect.width.toFixed(2) + '" height="' + rect.height.toFixed(2) + '"';
        if (plan.backgroundType === "image" && plan.backgroundImage) {
          return '<image class="floorplan-minimap-background" href="' + escapeHtml(plan.backgroundImage) +
            '"' + coordinates + ' preserveAspectRatio="none"></image>';
        }
        return '<rect class="floorplan-minimap-pdf-background"' + coordinates + '></rect>';
      }

      function floorPlanMiniMapContent(rooms, plan, transform) {
        const shapes = rooms.map((room) => {
          const points = room.planPoints.map((point) => floorPlanScreenPoint(point, transform));
          const polygon = points.map((point) => point.x.toFixed(2) + "," + point.y.toFixed(2)).join(" ");
          const center = points.reduce((result, point) => ({
            x: result.x + point.x / points.length,
            y: result.y + point.y / points.length
          }), { x: 0, y: 0 });
          return '<polygon class="floorplan-minimap-room' + (room.id === selectedPlanRoomId ? " selected" : "") +
            '" points="' + polygon + '"><title>' + escapeHtml(room.name) + '</title></polygon>' +
            '<text class="floorplan-minimap-room-label" x="' + center.x.toFixed(2) + '" y="' +
            center.y.toFixed(2) + '">' + escapeHtml(room.name) + '</text>';
        }).join("");
        const background = floorPlanMiniMapBackgroundMarkup(plan, transform);
        const empty = shapes || (background
          ? ""
          : '<text class="floorplan-minimap-empty" x="400" y="250">Aucune pièce dessinée</text>');
        return background + empty +
          floorPlanMiniMapViewportMarkup();
      }

      function floorPlanMiniMapMarkup(plan, rooms) {
        floorPlanMiniMapTransform = floorPlanMiniMapTransformFor(rooms, plan);
        const levelButtons = FLOOR_LEVELS.map((level) => {
          const levelPlans = data.floorPlans.filter((item) => item.floorLevel === level.id);
          if (!levelPlans.length) {
            return '<button class="floorplan-minimap-level" type="button" data-floorplan-minimap-level="' +
              level.id + '" title="Créer le plan : ' + escapeHtml(level.label) + '">' +
              escapeHtml(level.label) + '<small>Créer</small></button>';
          }
          return levelPlans.map((item) =>
            '<button class="floorplan-minimap-level' + (item.id === selectedFloorPlanId ? " active" : "") +
            '" type="button" data-floorplan-minimap-open="' + escapeHtml(item.id) + '"' +
            (item.id === selectedFloorPlanId ? ' aria-current="true"' : "") + ' title="' +
            escapeHtml(level.label + " · " + item.name) + '">' + escapeHtml(level.label) +
            (levelPlans.length > 1 ? '<small>' + escapeHtml(item.name) + '</small>' : "") + '</button>'
          ).join("");
        }).join("");
        return '<section class="floorplan-minimap" aria-label="Mini-plan de navigation">' +
          '<div class="floorplan-minimap-heading"><strong>Navigation maison</strong><span>' +
          escapeHtml(floorLevelName(selectedFloorLevel)) + '</span></div>' +
          '<svg id="floorplan-minimap" class="floorplan-minimap-svg" viewBox="0 0 800 500" preserveAspectRatio="none" ' +
          'role="button" tabindex="0" aria-label="Mini-plan : cliquer pour déplacer la vue">' +
          floorPlanMiniMapContent(rooms, plan, floorPlanMiniMapTransform) + '</svg>' +
          '<div class="floorplan-minimap-levels" aria-label="Choisir un étage ou un plan">' + levelButtons + '</div></section>';
      }

      function updateFloorPlanMiniMap() {
        const svg = document.getElementById("floorplan-minimap");
        if (!svg || activeView !== "floorplan" || floorPlanViewMode !== "2d") return;
        const plan = data.floorPlans.find((item) => item.id === selectedFloorPlanId);
        const rooms = data.rooms.filter((room) => room.floorPlanId === selectedFloorPlanId &&
          Array.isArray(room.planPoints) && room.planPoints.length >= 3);
        floorPlanMiniMapTransform = floorPlanMiniMapTransformFor(rooms, plan);
        svg.innerHTML = floorPlanMiniMapContent(rooms, plan, floorPlanMiniMapTransform);
      }

      function navigateFloorPlanMiniMap(svg, clientX, clientY) {
        if (!svg || !floorPlanMiniMapTransform || !floorPlanTransform ||
          !floorPlanTransform.scale || !selectedFloorPlanId) return;
        const point = floorPlanLocalPoint(svg, clientX, clientY);
        if (!point) return;
        floorPlanView.centerX = floorPlanMiniMapTransform.centerX +
          (point.x - 400 - floorPlanMiniMapTransform.panX) / floorPlanMiniMapTransform.scale;
        floorPlanView.centerY = floorPlanMiniMapTransform.centerY -
          (point.y - 250 - floorPlanMiniMapTransform.panY) / floorPlanMiniMapTransform.scale;
        floorPlanView.scale = floorPlanTransform.scale;
        floorPlanView.panX = 0;
        floorPlanView.panY = 0;
        floorPlanView.cameraPlanId = selectedFloorPlanId;
        persistFloorPlanCamera(selectedFloorPlanId);
        updateFloorPlanCanvasView();
      }

      function renderFloorPlanCanvas(plan, rooms, selectedRoomId, includeDraft) {
        const is3D = activeView === "floorplan" && floorPlanViewMode === "3d";
        const svg = is3D ? "" : renderFloorPlanSvg(rooms, selectedRoomId, plan, includeDraft);
        const backgroundRect = is3D ? null : floorPlanBackgroundScreenRect(plan, floorPlanTransform);
        const pdfDocument = !is3D && plan && plan.backgroundType === "pdf"
          ? (data.planDocuments || []).find((document) => document.id === plan.documentId)
          : null;
        const pdfBackground = pdfDocument && backgroundRect
          ? '<iframe class="floorplan-pdf-background" title="Page ' + plan.pageNumber + ' du plan importé" aria-hidden="true" tabindex="-1" src="' +
            escapeHtml(pdfDocument.dataUrl + "#page=" + plan.pageNumber + "&toolbar=0&navpanes=0&scrollbar=0&view=Fit") +
            '" style="left:' + (backgroundRect.x / 8).toFixed(3) + '%;top:' + (backgroundRect.y / 5).toFixed(3) +
            '%;width:' + (backgroundRect.width / 8).toFixed(3) + '%;height:' + (backgroundRect.height / 5).toFixed(3) + '%"></iframe>'
          : "";
        const selectedRoom = rooms.find((room) =>
          room.id === (activeView === "roomDetail" ? selectedRoomDetailId : selectedRoomId));
        const showLibrary = (activeView === "floorplan" || activeView === "roomDetail") && !is3D;
        const library = showLibrary ? renderPlanObjectLibrary(selectedRoom, plan) : "";
        const quickToolbar = activeView === "floorplan" && !is3D ? floorPlanQuickToolbarMarkup() : "";
        const canvas = is3D
          ? '<div id="floorplan-3d-canvas" class="floorplan-3d-canvas" role="application" aria-label="Vue 3D interactive du plan"></div>' +
            '<p class="floorplan-3d-hint">Glissez pour tourner · molette pour zoomer · activez « Déplacer la caméra » pour déplacer la vue.</p>'
          : pdfBackground + svg;
        const miniMap = activeView === "floorplan" && !is3D
          ? floorPlanMiniMapMarkup(plan, rooms)
          : "";
        return '<div class="floorplan-canvas-area' +
          (showLibrary && floorPlanLibraryOpen ? " floorplan-canvas-area-library-open" : "") + '">' +
          library +
          '<div class="floorplan-canvas-main">' + quickToolbar + '<div class="floorplan-canvas-wrap' +
          (is3D ? " floorplan-3d-active" : "") + '">' + canvas + miniMap + '</div></div></div>';
      }

      function floorPlanWallPropertiesMarkup(room, omitHeading) {
        if (!room) return "";
        const selectedWall = selectedFloorPlanWall && selectedFloorPlanWall.roomId === room.id
          ? selectedFloorPlanWall.edgeIndex
          : -1;
        if (!room || selectedWall < 0 || !Array.isArray(room.planPoints) ||
          selectedWall >= room.planPoints.length) {
          return '<section class="floorplan-wall-properties">' + (omitHeading ? "" : "<h2>Propriétés du mur</h2>") +
            '<p class="field-note">Sélectionnez un mur sur le plan pour afficher et modifier ses propriétés.</p></section>';
        }
        const start = room.planPoints[selectedWall];
        const end = room.planPoints[(selectedWall + 1) % room.planPoints.length];
        const length = Math.hypot(end.x - start.x, end.y - start.y);
        const direction = Math.atan2(end.y - start.y, end.x - start.x) * 180 / Math.PI;
        const config = roomInsulationWallSettings(room, selectedWall);
        const height = config.wallHeight == null
          ? Number(room.height == null ? renovationInputs.defaultHeight : room.height) || 2.5
          : config.wallHeight;
        const materialOptions = Object.keys(WALL_MATERIALS).map((material) =>
          '<option value="' + material + '"' + (config.wallMaterial === material ? " selected" : "") + ">" +
          WALL_MATERIALS[material] + "</option>"
        ).join("");
        const wallTypeOptions = [
          ["interior", "Mur intérieur"],
          ["exterior", "Mur extérieur"]
        ].map(([value, label]) => '<option value="' + value + '"' +
          (config.wallType === value ? " selected" : "") + ">" + label + "</option>").join("");
        const thicknessOptions = WALL_THICKNESS_PRESETS.map((thickness) =>
          '<option value="' + thickness + '" label="' + thickness + ' mm"></option>'
        ).join("");
        return '<section class="floorplan-wall-properties">' +
          (omitHeading ? "" : '<h2>Propriétés du mur ' + (selectedWall + 1) + '</h2>') +
          '<form class="floorplan-wall-dimensions" data-floorplan-wall-length-form>' +
          '<div class="floorplan-wall-fields"><label class="field">Longueur (m)<input id="floorplan-wall-length" type="number" min="0.01" max="1000" step="0.001" required value="' +
          length.toFixed(2) + '"></label><label class="field">Angle / direction (°)<input id="floorplan-wall-direction" type="number" min="-180" max="180" step="0.1" required value="' +
          direction.toFixed(1) + '"></label></div>' +
          '<button class="button secondary small floorplan-wide-button" type="submit">Appliquer longueur et angle</button>' +
          '<p class="field-note">La pièce est redimensionnée proportionnellement; ses angles sont conservés.</p></form>' +
          '<div class="floorplan-wall-fields"><label class="field">Hauteur (m)<input type="number" min="0.1" max="10" step="0.01" required data-floorplan-wall-field="wallHeight" value="' +
          height.toFixed(2) + '"></label><label class="field">Épaisseur (mm)<input type="number" min="10" max="1000" step="1" list="floorplan-wall-thickness-presets" required data-floorplan-wall-field="wallThickness" value="' +
          config.wallThickness + '"><datalist id="floorplan-wall-thickness-presets">' + thicknessOptions +
          '</datalist></label><label class="field">Type de mur<select data-floorplan-wall-field="wallType">' +
          wallTypeOptions + '</select></label><label class="field">Matériau<select data-floorplan-wall-field="wallMaterial">' +
          materialOptions + '</select></label><label class="insulation-check floorplan-wall-insulated"><input type="checkbox" data-floorplan-wall-field="insulated"' +
          (config.insulated ? " checked" : "") + '>Mur isolé</label></div>' +
          '<div class="floorplan-wall-areas"><div>Surface du mur<strong>' + formatQuantity(length * height) +
          ' m²</strong></div><div>Surface au sol<strong>' + formatQuantity(room.surface) +
          ' m²</strong></div></div>' +
          '<p class="field-note">La surface murale est recalculée selon la longueur et la hauteur. La surface au sol de la pièce se met à jour après modification de la géométrie.</p></section>';
      }

      function openFloorPlanWallMeasurementEditor(roomId, edgeIndex) {
        const room = data.rooms.find((item) => item.id === roomId);
        if (!room || !Array.isArray(room.planPoints) || !Number.isInteger(edgeIndex) ||
          edgeIndex < 0 || edgeIndex >= room.planPoints.length) return;
        selectedFloorPlanWall = { roomId, edgeIndex };
        selectedPlanRoomId = room.id;
        selectedPlanPointIndex = edgeIndex;
        selectedElectricalItemId = "";
        selectedPlumbingItemId = "";
        selectedPlanFeatureId = "";
        selectedElectricalType = "";
        selectedPlumbingType = "";
        selectedPlanFeatureType = "";
        if (!floorPlanRoomDraft && !floorPlanRouteDraft && !floorPlanCalibrationMode) {
          floorPlanActiveTool = "select";
          floorPlanPanMode = false;
        }
        if (!floorPlanToolsOpen) setFloorPlanToolsOpen(true);
        render();
      }

      function setFloorPlanToolsOpen(open) {
        floorPlanToolsOpen = Boolean(open);
        try {
          localStorage.setItem(FLOORPLAN_TOOLS_STORAGE_KEY, String(floorPlanToolsOpen));
        } catch (error) {
          console.error("Impossible de mémoriser l’état du panneau du plan.", error);
          showToast("L’état du panneau ne peut pas être mémorisé sur cet appareil.");
        }
      }

      function applyFloorPlanWallMeasurement(length, direction) {
        const edit = selectedFloorPlanWall;
        const room = edit && data.rooms.find((item) => item.id === edit.roomId);
        if (!room || !Array.isArray(room.planPoints) || edit.edgeIndex >= room.planPoints.length) {
          showToast("Le mur sélectionné n’existe plus.");
          return false;
        }
        if (!Number.isFinite(length) || length < 0.01 || length > 1000) {
          showToast("Saisissez une longueur comprise entre 0,01 et 1 000 m.");
          return false;
        }
        const start = room.planPoints[edit.edgeIndex];
        const end = room.planPoints[(edit.edgeIndex + 1) % room.planPoints.length];
        const currentLength = Math.hypot(end.x - start.x, end.y - start.y);
        if (!Number.isFinite(currentLength) || currentLength < 0.01) {
          showToast("La longueur actuelle du mur ne permet pas de le redimensionner.");
          return false;
        }
        const factor = length / currentLength;
        const currentDirection = Math.atan2(end.y - start.y, end.x - start.x) * 180 / Math.PI;
        const requestedDirection = direction == null ? currentDirection : direction;
        if (!Number.isFinite(requestedDirection) || requestedDirection < -180 || requestedDirection > 180) {
          showToast("Saisissez une direction comprise entre -180° et 180°.");
          return false;
        }
        const rotationRadians = (requestedDirection - currentDirection) * Math.PI / 180;
        const rotationDegrees = rotationRadians * 180 / Math.PI;
        const rotateScalePoint = (point) => {
          const relativeX = point.x - start.x;
          const relativeY = point.y - start.y;
          return roundFloorPlanPoint({
            x: start.x + factor * (relativeX * Math.cos(rotationRadians) - relativeY * Math.sin(rotationRadians)),
            y: start.y + factor * (relativeX * Math.sin(rotationRadians) + relativeY * Math.cos(rotationRadians))
          });
        };
        const rotateItem = (item) => {
          const scaledItem = { ...item, ...rotateScalePoint(item) };
          if (item.rotation != null || rotationDegrees) {
            scaledItem.rotation = ((Number(item.rotation || 0) + rotationDegrees + 180) % 360 + 360) % 360 - 180;
          }
          return scaledItem;
        };
        const planPoints = room.planPoints.map(rotateScalePoint);
        const electricalItems = (room.electricalItems || []).map(rotateItem);
        const plumbingItems = (room.plumbingItems || []).map(rotateItem);
        const planFeatures = (room.planFeatures || []).map((item) => ({
          ...rotateItem(item),
          width: Number((item.width * factor).toFixed(FLOORPLAN_COORDINATE_DECIMALS)),
          height: Number((item.height * factor).toFixed(FLOORPLAN_COORDINATE_DECIMALS))
        }));
        const electricalRoutes = (room.electricalRoutes || []).map((route) => ({
          ...route,
          points: route.points.map(rotateScalePoint)
        }));
        if (!validFloorPlanPolygon(planPoints) ||
          electricalItems.some((item) => !floorPlanContainsPoint(item, planPoints)) ||
          plumbingItems.some((item) => !floorPlanContainsPoint(item, planPoints)) ||
          planFeatures.some((item) => item.width < 0.05 || item.width > 20 ||
            item.height < 0.05 || item.height > 20 || !floorPlanContainsPoint(item, planPoints)) ||
          electricalRoutes.some((route) => !validElectricalRoute(route, planPoints))) {
          showToast("Cette dimension dépasserait les limites du plan ou rendrait la pièce ou ses objets invalides.");
          return false;
        }

        const previousRoom = {
          ...room,
          planPoints: room.planPoints.map((point) => ({ ...point })),
          electricalItems: (room.electricalItems || []).map((item) => ({ ...item })),
          plumbingItems: (room.plumbingItems || []).map((item) => ({ ...item })),
          planFeatures: (room.planFeatures || []).map((item) => ({ ...item })),
          electricalRoutes: (room.electricalRoutes || []).map((route) => ({
            ...route, points: route.points.map((point) => ({ ...point }))
          }))
        };
        room.planPoints = planPoints;
        room.electricalItems = electricalItems;
        room.plumbingItems = plumbingItems;
        room.planFeatures = planFeatures;
        room.electricalRoutes = electricalRoutes;
        setFloorPlanRoomGeometry(room, planPoints);
        if (!saveData()) {
          Object.assign(room, previousRoom);
          return false;
        }
        render();
        showToast("La pièce a été redimensionnée; ses angles et ses surfaces ont été recalculés.");
        return true;
      }

      function mountFloorPlan3D() {
        const canvas = document.getElementById("floorplan-3d-canvas");
        if (!canvas) return;
        if (!window.FloorPlan3D) {
          console.error("La vue 3D n'a pas été chargée. Vérifiez les fichiers locaux Three.js.");
          canvas.textContent = "La vue 3D n’a pas pu être chargée. Vérifiez que les fichiers Three.js sont présents.";
          return;
        }
        const rooms = data.rooms.filter((room) => room.floorPlanId === selectedFloorPlanId &&
          Array.isArray(room.planPoints) && room.planPoints.length >= 3);
        window.FloorPlan3D.mount(canvas, {
          planId: selectedFloorPlanId,
          rooms,
          defaultHeight: Number(renovationInputs.defaultHeight) || 2.5
        });
      }

      function updateFloorPlanViewControls() {
        const zoomLabel = document.getElementById("floorplan-zoom-level");
        const gridLabel = document.getElementById("floorplan-grid-step");
        const panButton = document.querySelector("[data-floorplan-pan-toggle]");
        const fullscreenButton = document.querySelector("[data-floorplan-fullscreen]");
        document.querySelectorAll("[data-floorplan-view-mode]").forEach((button) => {
          const selected = button.dataset.floorplanViewMode === floorPlanViewMode;
          button.classList.toggle("active", selected);
          button.setAttribute("aria-pressed", String(selected));
        });
        if (zoomLabel) {
          zoomLabel.textContent = floorPlanViewMode === "3d" && window.FloorPlan3D
            ? window.FloorPlan3D.getZoomPercent() + "%"
            : Math.round(floorPlanView.zoom * 100) + "%";
        }
        if (panButton) {
          const panActive = floorPlanViewMode === "3d" ? floorPlan3DPanMode : floorPlanPanMode;
          panButton.classList.toggle("active", panActive);
          panButton.setAttribute("aria-pressed", String(panActive));
          panButton.textContent = floorPlanViewMode === "3d"
            ? panActive ? "Déplacement caméra activé" : "Déplacer la caméra"
            : panActive ? "Déplacement activé" : "Déplacer le plan";
        }
        if (fullscreenButton) {
          const layout = document.getElementById("floorplan-layout");
          const isFullscreen = layout && (document.fullscreenElement === layout || layout.classList.contains("floorplan-fullscreen"));
          fullscreenButton.textContent = isFullscreen ? "Quitter le plein écran" : "Mode plein écran";
        }
        const wrap = document.querySelector(".floorplan-canvas-wrap");
        if (wrap) {
          wrap.classList.toggle("panning", floorPlanViewMode === "2d" && floorPlanPanMode);
          wrap.classList.toggle("pan-dragging", floorPlanViewMode === "2d" && Boolean(floorPlanPanDrag));
        }
        if (gridLabel && floorPlanTransform) {
          const width = 800 / floorPlanTransform.scale;
          const height = 500 / floorPlanTransform.scale;
          gridLabel.textContent = "Grille " + formatQuantity(floorPlanGridStep(floorPlanTransform.scale, width, height)) + " m";
        }
      }

      function updateFloorPlanCanvasView() {
        if (activeView !== "floorplan") return;
        const plan = data.floorPlans.find((item) => item.id === selectedFloorPlanId);
        const rooms = data.rooms.filter((room) => room.floorPlanId === selectedFloorPlanId &&
          Array.isArray(room.planPoints) && room.planPoints.length >= 3);
        const svg = document.getElementById("floorplan-canvas");
        if (!svg) return;
        restoreFloorPlanCamera(plan && plan.id);
        floorPlanTransform = floorPlanTransformFor(rooms.flatMap((room) => room.planPoints), plan, true);
        svg.innerHTML = floorPlanSvgContent(rooms, selectedPlanRoomId, floorPlanTransform, plan, true) +
          floorPlanCalibrationMarkup(floorPlanTransform);
        const backgroundRect = floorPlanBackgroundScreenRect(plan, floorPlanTransform);
        const pdfBackground = document.querySelector(".floorplan-pdf-background");
        if (pdfBackground) {
          if (backgroundRect) {
            pdfBackground.style.left = (backgroundRect.x / 8).toFixed(3) + "%";
            pdfBackground.style.top = (backgroundRect.y / 5).toFixed(3) + "%";
            pdfBackground.style.width = (backgroundRect.width / 8).toFixed(3) + "%";
            pdfBackground.style.height = (backgroundRect.height / 5).toFixed(3) + "%";
          } else {
            pdfBackground.remove();
          }
        }
        updateFloorPlanViewControls();
        updateFloorPlanMiniMap();
      }

      function resetFloorPlanView() {
        delete floorPlanCameras[selectedFloorPlanId];
        try {
          localStorage.setItem(FLOORPLAN_CAMERA_STORAGE_KEY, JSON.stringify(floorPlanCameras));
        } catch (error) {
          console.warn("La caméra précédente ne peut pas être effacée.", error);
          showToast("La vue a été recentrée, mais ce choix ne peut pas être mémorisé.");
        }
        floorPlanView.zoom = 1;
        floorPlanView.panX = 0;
        floorPlanView.panY = 0;
        floorPlanView.cameraPlanId = selectedFloorPlanId;
        floorPlanView.centerX = null;
        floorPlanView.centerY = null;
        floorPlanView.scale = null;
        floorPlanPanMode = false;
        floorPlanPanDrag = null;
        floorPlanPanSuppressClick = false;
        floorPlanActiveTool = "select";
        updateFloorPlanCanvasView();
        persistFloorPlanCamera(selectedFloorPlanId);
      }

      function zoomFloorPlanView(nextZoom, anchor) {
        const zoom = Math.max(0.25, Math.min(4, nextZoom));
        if (floorPlanTransform && anchor) {
          const worldAnchor = {
            x: floorPlanTransform.centerX +
              (anchor.x - 400 - (floorPlanTransform.panX || 0)) / floorPlanTransform.scale,
            y: floorPlanTransform.centerY -
              (anchor.y - 250 - (floorPlanTransform.panY || 0)) / floorPlanTransform.scale
          };
          const nextScale = floorPlanTransform.scale * zoom / floorPlanView.zoom;
          floorPlanView.panX = anchor.x - 400 - (worldAnchor.x - floorPlanTransform.centerX) * nextScale;
          floorPlanView.panY = anchor.y - 250 + (worldAnchor.y - floorPlanTransform.centerY) * nextScale;
          floorPlanView.scale = nextScale;
        }
        floorPlanView.zoom = zoom;
        updateFloorPlanCanvasView();
        persistFloorPlanCamera(selectedFloorPlanId);
      }

      function toggleFloorPlanFullscreen() {
        const layout = document.getElementById("floorplan-layout");
        if (!layout) return;
        if (document.fullscreenElement === layout) {
          document.exitFullscreen().catch((error) => {
            console.error("Impossible de quitter le plein écran du plan :", error);
            showToast("Impossible de quitter le plein écran.");
          });
          return;
        }
        if (!document.fullscreenElement && typeof layout.requestFullscreen === "function") {
          layout.requestFullscreen().catch((error) => {
            console.error("Impossible d’ouvrir le plein écran du plan :", error);
            showToast("Le plein écran n’a pas pu être activé dans ce navigateur.");
          });
          return;
        }
        layout.classList.toggle("floorplan-fullscreen");
        updateFloorPlanViewControls();
      }

      function electricalRouteLength(route) {
        return route.points.slice(1).reduce((total, point, index) =>
          total + Math.hypot(point.x - route.points[index].x, point.y - route.points[index].y), 0);
      }

      function electricalRoomMetrics(room, method) {
        const counts = { outlet: 0, switch: 0, light: 0, rj45: 0, junction: 0 };
        (room.electricalItems || []).forEach((item) => {
          if (Object.prototype.hasOwnProperty.call(counts, item.type)) counts[item.type] += 1;
        });
        const deviceCount = Object.values(counts).reduce((total, count) => total + count, 0);
        const perimeter = room.planPoints ? floorPlanMeasurements(room.planPoints).perimeter : 0;
        const equipmentLength = counts.outlet * 2 + counts.switch * 2 + counts.light * 4 + counts.rj45 * 3;
        const roomLength = deviceCount ? perimeter * 0.25 : 0;
        const cableRouteLength = (room.electricalRoutes || []).filter((route) => route.type === "cable")
          .reduce((total, route) => total + electricalRouteLength(route), 0);
        const conduitRouteLength = (room.electricalRoutes || []).filter((route) => route.type === "conduit")
          .reduce((total, route) => total + electricalRouteLength(route), 0);
        const cableBaseLength = method === "equipment"
          ? equipmentLength
          : method === "room" ? roomLength : cableRouteLength;
        const conduitBaseLength = method === "equipment"
          ? equipmentLength
          : method === "room" ? roomLength : conduitRouteLength;
        return {
          counts,
          enclosureBoxes: counts.outlet + counts.switch + counts.rj45,
          dclBoxes: counts.light,
          junctionBoxes: counts.junction,
          cableRouteLength,
          conduitRouteLength,
          cableLength: Number((cableBaseLength * 1.15).toFixed(1)),
          conduitLength: Number((conduitBaseLength * 1.1).toFixed(1))
        };
      }

      function renderFloorPlanElectricity(room, planRooms, plan) {
        const method = plan && ["trace", "equipment", "room"].includes(plan.electricalMethod)
          ? plan.electricalMethod
          : "trace";
        const items = room && Array.isArray(room.electricalItems) ? room.electricalItems : [];
        const totals = {
          outlet: 0, switch: 0, light: 0, rj45: 0, junction: 0,
          enclosureBoxes: 0, dclBoxes: 0, junctionBoxes: 0, cableLength: 0, conduitLength: 0
        };
        planRooms.forEach((planRoom) => {
          const metrics = electricalRoomMetrics(planRoom, method);
          Object.keys(metrics.counts).forEach((type) => { totals[type] += metrics.counts[type]; });
          totals.enclosureBoxes += metrics.enclosureBoxes;
          totals.dclBoxes += metrics.dclBoxes;
          totals.junctionBoxes += metrics.junctionBoxes;
          totals.cableLength += metrics.cableLength;
          totals.conduitLength += metrics.conduitLength;
        });
        const typeOptions = Object.keys(ELECTRICAL_TYPES).map((type) => {
          const definition = ELECTRICAL_TYPES[type];
          return '<button class="electrical-type-option' + (selectedElectricalType === type ? " active" : "") +
            '" type="button" data-select-electrical-type="' + type + '" aria-pressed="' + (selectedElectricalType === type) +
            '"><span class="electrical-type-icon electrical-' + type + '" aria-hidden="true">' + definition.short +
            '</span><span>' + definition.label + '</span></button>';
        }).join("");
        const itemRows = items.map((item, index) => {
          const definition = ELECTRICAL_TYPES[item.type];
          return '<div class="electrical-item-row"><button class="electrical-item-select' +
            (selectedElectricalItemId === item.id ? " active" : "") + '" type="button" data-select-electrical-item="' +
            escapeHtml(item.id) + '"><span class="electrical-type-icon electrical-' + item.type +
            '" aria-hidden="true">' + definition.short + '</span><span>' + definition.label +
            '</span><span class="electrical-item-number">#' + (index + 1) + '</span></button><button class="text-button danger" type="button" data-delete-electrical-item="' +
            escapeHtml(item.id) + '" aria-label="Supprimer ' + definition.label + ' ' + (index + 1) + '">Retirer</button></div>';
        }).join("");
        const summaryCards = [
          ["outlet", "Prises", totals.outlet],
          ["switch", "Interrupteurs", totals.switch],
          ["light", "Points lumineux", totals.light],
          ["rj45", "Prises RJ45", totals.rj45],
          ["junction", "Boîtes de dérivation", totals.junctionBoxes],
          ["box", "Boîtes d’encastrement", totals.enclosureBoxes],
          ["dcl", "Boîtes DCL", totals.dclBoxes],
          ["cable", "Câble estimé", formatQuantity(totals.cableLength) + " m"],
          ["conduit", "Gaine estimée", formatQuantity(totals.conduitLength) + " m"]
        ].map(([type, label, value]) => '<div class="electrical-summary-card"><span class="electrical-summary-icon ' +
          (ELECTRICAL_TYPES[type] ? "electrical-" + type : type) + '" aria-hidden="true">' +
          (ELECTRICAL_TYPES[type] ? ELECTRICAL_TYPES[type].short : type === "cable" ? "C" : type === "conduit" ? "G" : "B") +
          '</span><span>' + label + '</span><strong>' + value + '</strong></div>').join("");
        const hasEquipment = planRooms.some((planRoom) => (planRoom.electricalItems || []).length);
        const routes = room && Array.isArray(room.electricalRoutes) ? room.electricalRoutes : [];
        const routeRows = routes.map((route, index) =>
          '<div class="electrical-route-row"><span class="electrical-route-swatch electrical-route-swatch-' + route.type +
          '" aria-hidden="true"></span><span>' + (route.type === "cable" ? "Câble" : "Gaine") + ' · ' +
          formatQuantity(electricalRouteLength(route)) + ' m</span><button class="text-button danger" type="button" data-delete-electrical-route="' +
          escapeHtml(route.id) + '" aria-label="Supprimer le cheminement ' + (index + 1) + '">Retirer</button></div>'
        ).join("");
        const methodDescription = method === "trace"
          ? "Par tracé manuel : longueurs dessinées + 15 % câble et 10 % gaine."
          : method === "equipment"
            ? "Par équipement : prises/interrupteurs 2 m, points lumineux 4 m, RJ45 3 m; marges incluses."
            : "Par pièce : 25 % du périmètre des pièces équipées; marges incluses.";
        const placementHint = !room
          ? "Créez ou sélectionnez une pièce pour placer des repères."
          : activeElectricalRouteType
            ? "Tracé en cours : cliquez dans " + room.name + " pour ajouter les points du cheminement."
            : selectedElectricalType
            ? "Mode placement : cliquez à l’intérieur d’une pièce sur le plan."
            : "Choisissez un équipement, puis cliquez dans une pièce.";
        return '<section class="floorplan-electricity"><div class="electrical-section-heading"><h2>Électricité</h2>' +
          '<button class="button secondary small" type="button" data-export-electrical-list' +
          (hasEquipment || planRooms.some((planRoom) => (planRoom.electricalRoutes || []).length) ? "" : " disabled") +
          '>Exporter la liste CSV</button></div>' +
          '<div class="electrical-summary">' + summaryCards + '</div>' +
          '<div class="electrical-method field"><label for="electrical-estimation-method">Méthode de calcul des longueurs</label>' +
          '<select id="electrical-estimation-method"><option value="trace"' + (method === "trace" ? " selected" : '') +
          '>Tracé manuel sur le plan (par défaut)</option><option value="equipment"' + (method === "equipment" ? " selected" : '') +
          '>Estimation par équipement</option><option value="room"' + (method === "room" ? " selected" : '') +
          '>Estimation par pièce / périmètre</option></select><p class="field-note">' + methodDescription + '</p></div>' +
          '<div class="electrical-type-grid">' + typeOptions + '</div>' +
          '<p class="field-note electrical-placement-hint" aria-live="polite">' + placementHint +
          ' Glissez un repère existant pour le déplacer.</p>' +
          '<div class="electrical-route-controls"><button class="button secondary small' +
          (activeElectricalRouteType === "cable" ? " active" : "") + '" type="button" data-start-electrical-route="cable"' +
          (!room ? " disabled" : "") + '>Tracer un câble</button><button class="button secondary small' +
          (activeElectricalRouteType === "conduit" ? " active" : "") + '" type="button" data-start-electrical-route="conduit"' +
          (!room ? " disabled" : "") + '>Tracer une gaine</button></div>' +
          (activeElectricalRouteType
            ? '<div class="electrical-route-draft-controls"><span>' + floorPlanRouteDraft.points.length +
              ' point(s) · ' + formatQuantity(electricalRouteLength({ points: floorPlanRouteDraft.points })) + ' m</span>' +
              '<div><button class="text-button" type="button" data-undo-electrical-route-point' +
              (!floorPlanRouteDraft.points.length ? " disabled" : "") + '>Annuler le dernier point</button>' +
              '<button class="text-button" type="button" data-cancel-electrical-route>Annuler le tracé</button>' +
              '<button class="button small" type="button" data-finish-electrical-route' +
              (floorPlanRouteDraft.points.length < 2 ? " disabled" : "") + '>Terminer</button></div></div>'
            : "") +
          '<p class="electrical-room-heading">Cheminements de ' + (room ? escapeHtml(room.name) : "la pièce") +
          ' · ' + routes.length + '</p>' +
          (routeRows ? '<div class="electrical-route-list">' + routeRows + '</div>' :
            '<p class="field-note">Aucun câble ou gaine tracé dans cette pièce.</p>') +
          '<p class="electrical-room-heading">' + (room ? "Repères dans " + escapeHtml(room.name) : "Repères de la pièce") +
          ' · ' + items.length + '</p>' +
          (itemRows ? '<div class="electrical-item-list">' + itemRows + '</div>' :
            '<p class="field-note">Aucun équipement placé dans cette pièce.</p>') +
          '<p class="field-note electrical-estimate-note">Boîtes d’encastrement : 1 par prise, interrupteur et RJ45. Boîtes DCL : 1 par point lumineux. Les boîtes de dérivation sont ajoutées comme repères dédiés.</p>' +
          '<p class="field-note electrical-safety-note">Schéma indicatif de repérage, pas un plan d’exécution. Faites valider l’installation par un électricien qualifié.</p></section>';
      }

      function renderFloorPlanPlumbing(room) {
        const items = room && Array.isArray(room.plumbingItems) ? room.plumbingItems : [];
        const typeOptions = Object.keys(PLUMBING_TYPES).map((type) => {
          const definition = PLUMBING_TYPES[type];
          return '<button class="electrical-type-option plumbing-type-option' +
            (selectedPlumbingType === type ? " active" : "") + '" type="button" data-select-plumbing-type="' + type +
            '" aria-pressed="' + (selectedPlumbingType === type) + '"><span class="electrical-type-icon plumbing-type-icon" aria-hidden="true">' +
            definition.short + '</span><span>' + definition.label + '</span></button>';
        }).join("");
        const itemRows = items.map((item, index) => {
          const definition = PLUMBING_TYPES[item.type];
          return '<div class="electrical-item-row"><button class="electrical-item-select' +
            (selectedPlumbingItemId === item.id ? " active" : "") + '" type="button" data-select-plumbing-item="' +
            escapeHtml(item.id) + '"><span class="electrical-type-icon plumbing-type-icon" aria-hidden="true">' +
            definition.short + '</span><span>' + definition.label + '</span><span class="electrical-item-number">#' +
            (index + 1) + '</span></button><button class="text-button danger" type="button" data-delete-plumbing-item="' +
            escapeHtml(item.id) + '" aria-label="Supprimer ' + definition.label + ' ' + (index + 1) + '">Retirer</button></div>';
        }).join("");
        const placementHint = !room
          ? "Créez ou sélectionnez une pièce pour placer les appareils."
          : selectedPlumbingType
            ? "Mode placement : cliquez à l’intérieur d’une pièce sur le plan."
            : "Choisissez un appareil, puis cliquez dans une pièce.";
        return '<section class="floorplan-electricity"><h2>Plomberie</h2><p class="field-note">Ajoutez les appareils au plan pour les inclure au quantitatif.</p>' +
          '<div class="electrical-type-grid plumbing-type-grid">' + typeOptions + '</div>' +
          '<p class="field-note electrical-placement-hint" aria-live="polite">' + placementHint + ' Glissez un repère pour le déplacer.</p>' +
          '<p class="electrical-room-heading">' + (room ? "Appareils dans " + escapeHtml(room.name) : "Appareils de la pièce") +
          ' · ' + items.length + '</p>' +
          (itemRows ? '<div class="electrical-item-list">' + itemRows + '</div>' :
            '<p class="field-note">Aucun appareil placé dans cette pièce.</p>') +
          '<p class="field-note electrical-safety-note">Longueurs de conduites indicatives : vérifiez les diamètres, matériaux et parcours avec un plombier qualifié.</p></section>';
      }

      function planFeatureLibraryCategory(type) {
        return PLAN_LIBRARY_CATEGORIES.find((category) =>
          (PLAN_LIBRARY_FEATURES[category] || []).includes(type)) || "Mobiliers";
      }

      function renderPlanFeaturePreview(type) {
        const definition = PLAN_FEATURE_TYPES[type];
        const scale = 42 / Math.max(definition.width, definition.height);
        const item = { type, width: definition.width, height: definition.height };
        return '<svg class="plan-library-preview" viewBox="-30 -25 60 50" aria-hidden="true" style="color:' +
          safeColor(definition.color, "#829581") + '">' + floorPlanFeatureSymbol(item, scale) + "</svg>";
      }

      function normalizePlanLibrarySearch(value) {
        return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("fr").trim();
      }

      function planLibraryCategoryForRoom(room) {
        const name = normalizePlanLibrarySearch(room && room.name).replace(/['’]/g, " ");
        if (/\b(cuisine|kitchen|buanderie|cellier)\b/.test(name)) return "Cuisine";
        if (/salle de bain|salle d eau|\bsdb\b|\bwc\b|toilette|douche/.test(name)) return "Salle de bains";
        if (/chambre|dressing|bureau|suite/.test(name)) return "Chambre";
        if (/salon|sejour|living|piece de vie/.test(name)) return "Salon";
        if (/entree|hall/.test(name)) return "Entrée";
        if (/exterieur|jardin|terrasse|cour|terrain|piscine|allee/.test(name)) return "Extérieur";
        return "Mobiliers";
      }

      function setPlanLibraryContext(room) {
        const contextKey = (activeView === "roomDetail" ? "roomDetail:" : "floorplan:") + (room ? room.id : "");
        if (contextKey === planLibraryContextKey) return;
        planLibraryContextKey = contextKey;
        selectedPlanLibraryCategory = planLibraryCategoryForRoom(room);
        planLibrarySearch = "";
        selectedElectricalType = "";
        selectedPlumbingType = "";
        selectedPlanFeatureType = "";
        selectedElectricalItemId = "";
        selectedPlumbingItemId = "";
        selectedPlanFeatureId = "";
      }

      function renderPlanObjectLibrary(room, plan) {
        setPlanLibraryContext(room);
        if (!PLAN_LIBRARY_CATEGORIES.includes(selectedPlanLibraryCategory)) {
          selectedPlanLibraryCategory = "Mobiliers";
        }
        const searchTerm = normalizePlanLibrarySearch(planLibrarySearch);
        const searchActive = Boolean(searchTerm);
        const categoryButtons = PLAN_LIBRARY_CATEGORIES.map((category) =>
          '<button type="button" class="plan-library-tab' +
          (selectedPlanLibraryCategory === category ? " active" : "") +
          '" data-plan-library-category="' + escapeHtml(category) + '" aria-pressed="' +
          (selectedPlanLibraryCategory === category) + '">' + escapeHtml(category) + "</button>"
        ).join("");
        const featureEntries = searchActive
          ? Object.keys(PLAN_LIBRARY_FEATURES).reduce((entries, category) =>
            entries.concat((PLAN_LIBRARY_FEATURES[category] || []).map((type) => ({ type, category })), []), [])
          : (PLAN_LIBRARY_FEATURES[selectedPlanLibraryCategory] || []).map((type) => ({
            type,
            category: selectedPlanLibraryCategory
          }));
        const featureCards = featureEntries.filter((entry) =>
          !searchActive || normalizePlanLibrarySearch(
            PLAN_FEATURE_TYPES[entry.type].label + " " + entry.category
          ).includes(searchTerm)
        ).map((entry) => {
          const type = entry.type;
          return '<button type="button" draggable="true" class="plan-library-object' +
            (selectedPlanFeatureType === type ? " active" : "") +
            '" data-select-plan-feature="' + type + '" data-plan-library-kind="feature" data-plan-library-type="' +
            type + '" aria-pressed="' + (selectedPlanFeatureType === type) + '">' + renderPlanFeaturePreview(type) +
            '<span>' + escapeHtml(PLAN_FEATURE_TYPES[type].label) + '</span>' +
            (searchActive ? '<small class="plan-library-object-category">' + escapeHtml(entry.category) + '</small>' : "") +
            "</button>";
        }).join("");
        const electricalTypes = searchActive || selectedPlanLibraryCategory === "Électricité"
          ? Object.keys(ELECTRICAL_TYPES).filter((type) =>
            !searchActive || normalizePlanLibrarySearch(ELECTRICAL_TYPES[type].label + " Électricité").includes(searchTerm))
          : [];
        const electricalCards = electricalTypes.map((type) =>
          '<button type="button" draggable="true" class="plan-library-object plan-library-point-object' +
          (selectedElectricalType === type ? " active" : "") + '" data-select-electrical-type="' + type +
          '" data-plan-library-kind="electrical" data-plan-library-type="' + type + '" aria-pressed="' +
          (selectedElectricalType === type) + '"><span class="electrical-type-icon electrical-' + type +
          '" aria-hidden="true">' + ELECTRICAL_TYPES[type].short + '</span><span>' +
          escapeHtml(ELECTRICAL_TYPES[type].label) + '</span>' +
          (searchActive ? '<small class="plan-library-object-category">Électricité</small>' : "") + "</button>"
        ).join("");
        const plumbingTypes = searchActive || selectedPlanLibraryCategory === "Plomberie"
          ? Object.keys(PLUMBING_TYPES).filter((type) =>
            !searchActive || normalizePlanLibrarySearch(PLUMBING_TYPES[type].label + " Plomberie").includes(searchTerm))
          : [];
        const plumbingCards = plumbingTypes.map((type) =>
          '<button type="button" draggable="true" class="plan-library-object plan-library-point-object' +
          (selectedPlumbingType === type ? " active" : "") + '" data-select-plumbing-type="' + type +
          '" data-plan-library-kind="plumbing" data-plan-library-type="' + type + '" aria-pressed="' +
          (selectedPlumbingType === type) + '"><span class="electrical-type-icon plumbing-type-icon" aria-hidden="true">' +
          PLUMBING_TYPES[type].short + '</span><span>' + escapeHtml(PLUMBING_TYPES[type].label) + '</span>' +
          (searchActive ? '<small class="plan-library-object-category">Plomberie</small>' : "") + "</button>"
        ).join("");
        const activeDrawing = floorPlanRoomDraft && floorPlanRoomDraft.planId === (plan && plan.id);
        const wallContent = selectedPlanLibraryCategory === "Murs"
          ? '<label class="field plan-library-room-name">Nom de la pièce<input id="floorplan-drawn-room-name" maxlength="40" value="' +
            escapeHtml(activeDrawing ? floorPlanRoomDraft.name : "") + '" placeholder="Ex. Salon"></label>' +
            '<button class="button small plan-library-wide-button" type="button" data-start-floorplan-room-drawing>' +
            (activeDrawing ? "Annuler le tracé du mur" : "Tracer les murs de la pièce") + '</button>' +
            (activeDrawing
              ? '<div class="plan-library-draw-actions"><span>' + floorPlanRoomDraft.points.length +
                ' angle(s) placé(s)</span><div><button class="button secondary small" type="button" data-undo-floorplan-room-point' +
                (floorPlanRoomDraft.points.length ? "" : " disabled") + '>Annuler le dernier angle</button>' +
                '<button class="button small" type="button" data-finish-floorplan-room>Terminer la pièce</button></div></div>'
              : '<p class="field-note">Définissez un nom puis placez les sommets du contour directement sur le plan. Les angles proches de 45°, 90°, 135° ou 180° (±5°) sont corrigés; cliquez sur le premier sommet ou terminez la pièce pour fermer le contour.</p>')
          : "";
        const insulationContent = selectedPlanLibraryCategory === "Isolation"
          ? '<div class="plan-library-special-card"><span class="plan-library-special-icon" aria-hidden="true">I</span>' +
            '<p>Choisissez chaque mur et ses matériaux dans la fiche de la pièce.</p>' +
            (room
              ? '<button class="button small" type="button" data-open-room="' + escapeHtml(room.id) +
                '">Ouvrir l’isolation de ' + escapeHtml(room.name) + '</button>'
              : '<p class="field-note">Sélectionnez d’abord une pièce du plan.</p>') + "</div>"
          : "";
        const hasSearchResults = featureCards || electricalCards || plumbingCards;
        const categoryObjects = searchActive
          ? hasSearchResults
            ? '<div class="plan-library-object-grid">' + featureCards + electricalCards + plumbingCards + "</div>"
            : '<p class="field-note plan-library-no-results">Aucun objet ne correspond à cette recherche.</p>'
          : selectedPlanLibraryCategory === "Murs" ? wallContent :
            selectedPlanLibraryCategory === "Isolation" ? insulationContent :
              '<div class="plan-library-object-grid">' + featureCards + electricalCards + plumbingCards + "</div>";
        const selectedFeature = room && (room.planFeatures || []).find((item) => item.id === selectedPlanFeatureId);
        const selectedElectrical = room && (room.electricalItems || []).find((item) => item.id === selectedElectricalItemId);
        const selectedPlumbing = room && (room.plumbingItems || []).find((item) => item.id === selectedPlumbingItemId);
        const selectedItem = selectedFeature || selectedElectrical || selectedPlumbing;
        const widthValue = selectedItem ? selectedItem.width : planFeatureInputs.width;
        const heightValue = selectedItem ? selectedItem.height : planFeatureInputs.height;
        const rotationValue = selectedItem ? selectedItem.rotation || 0 : planFeatureInputs.rotation;
        const dimensionControls = !["Murs", "Isolation"].includes(selectedPlanLibraryCategory)
          ? '<div class="plan-library-dimensions"><label class="field">Largeur (m)<input id="plan-feature-width" data-plan-feature-input="width" type="number" min="0.05" max="20" step="0.01" value="' +
            escapeHtml(String(widthValue)) + '"></label><label class="field">Profondeur (m)<input id="plan-feature-height" data-plan-feature-input="height" type="number" min="0.05" max="20" step="0.01" value="' +
            escapeHtml(String(heightValue)) + '"></label><label class="field">Rotation (°)<input id="plan-feature-rotation" data-plan-feature-input="rotation" type="number" min="-180" max="180" step="1" value="' +
            escapeHtml(String(rotationValue)) + '"></label>' +
            (selectedPlanLibraryCategory === "Portes" || selectedPlanLibraryCategory === "Fenêtres" ||
              ["Mobiliers", "Cuisine", "Salon", "Chambre", "Salle de bains", "Entrée", "Extérieur"].includes(selectedPlanLibraryCategory)
              ? '<label class="field">Couleur<input id="plan-feature-color" data-plan-feature-input="color" type="color" value="' +
                safeColor(selectedFeature ? selectedFeature.color : planFeatureInputs.color, "#829581") + '"></label>'
              : "") + "</div>"
          : "";
        const placedItems = room ? (room.planFeatures || []).map((item, index) =>
          '<div class="plan-library-placed-item"><button type="button" class="plan-library-placed-select' +
          (selectedPlanFeatureId === item.id ? " active" : "") + '" data-select-plan-feature-item="' +
          escapeHtml(item.id) + '"><span>' + escapeHtml(PLAN_FEATURE_TYPES[item.type].label) +
          '</span><small>' + formatQuantity(item.width) + " × " + formatQuantity(item.height) + ' m</small></button>' +
          '<button type="button" class="text-button danger" data-delete-plan-feature="' + escapeHtml(item.id) +
          '" aria-label="Supprimer ' + escapeHtml(PLAN_FEATURE_TYPES[item.type].label) + ' ' + (index + 1) +
          '">×</button></div>'
        ).join("") : "";
        const placementMessage = ["Murs", "Isolation"].includes(selectedPlanLibraryCategory)
          ? ""
          : selectedPlanFeatureType || selectedElectricalType || selectedPlumbingType
            ? "Glissez l’objet sélectionné dans la pièce pour le placer."
            : "Choisissez un objet, réglez ses dimensions, puis glissez-le dans le plan.";
        return '<aside class="plan-object-library" id="plan-object-library" aria-label="Bibliothèque d’objets du plan"' +
          (floorPlanLibraryOpen ? "" : " hidden") + '><header class="plan-library-header"><div><strong>Bibliothèque d’objets</strong>' +
          '<span>' + (room ? escapeHtml(room.name) : "Sélectionnez une pièce") + '</span></div><button class="plan-library-close" type="button" ' +
          'data-plan-library-toggle aria-label="Fermer la bibliothèque" title="Fermer la bibliothèque">×</button></header>' +
          '<div class="plan-library-content"><label class="plan-library-search"><span>Rechercher un objet</span>' +
          '<input id="plan-library-search" type="search" maxlength="60" value="' + escapeHtml(planLibrarySearch) +
          '" placeholder="Ex. armoire, prise, évier" aria-label="Rechercher dans toute la bibliothèque" data-plan-library-search></label>' +
          '<nav class="plan-library-tabs" aria-label="Catégories d’objets">' +
          categoryButtons + '</nav><div class="plan-library-category-content">' + categoryObjects + '</div>' +
          dimensionControls + (placementMessage ? '<p class="plan-library-hint" aria-live="polite">' +
            escapeHtml(placementMessage) + "</p>" : "") +
          (placedItems ? '<div class="plan-library-placed-items"><strong>Objets placés</strong>' + placedItems + "</div>" : "") +
          '</div></aside>';
      }

      function placePlanLibraryItem(room, kind, type, point) {
        const definitions = kind === "feature" ? PLAN_FEATURE_TYPES :
          kind === "electrical" ? ELECTRICAL_TYPES : kind === "plumbing" ? PLUMBING_TYPES : null;
        if (!definitions || !Object.prototype.hasOwnProperty.call(definitions, type)) {
          showToast("Cet objet de la bibliothèque n’est pas reconnu.");
          return;
        }
        if (!room || !point || room.floorPlanId !== selectedFloorPlanId) {
          showToast("Déposez l’objet à l’intérieur d’une pièce du plan sélectionné.");
          return;
        }
        const snap = floorPlanSnapPoint(point, room.floorPlanId, { includeObjects: true });
        point = snap.point;
        updateFloorPlanSnapIndicator(document.getElementById("floorplan-canvas"), snap);
        if (!floorPlanContainsPoint(point, room.planPoints)) {
          showToast("Déposez l’objet à l’intérieur d’une pièce du plan sélectionné.");
          return;
        }
        if (floorPlanRoomDraft) {
          showToast("Terminez ou annulez le tracé de la pièce avant de placer un objet.");
          return;
        }
        const definition = definitions[type];
        const widthInput = document.getElementById("plan-feature-width");
        const heightInput = document.getElementById("plan-feature-height");
        const rotationInput = document.getElementById("plan-feature-rotation");
        const width = Number(widthInput ? widthInput.value : definition.width);
        const height = Number(heightInput ? heightInput.value : definition.height);
        const rotation = Number(rotationInput ? rotationInput.value : 0);
        if (!Number.isFinite(width) || width < 0.05 || width > 20 ||
          !Number.isFinite(height) || height < 0.05 || height > 20 ||
          !Number.isFinite(rotation) || rotation < -180 || rotation > 180) {
          showToast("Saisissez des dimensions entre 0,05 et 20 m et une rotation entre -180° et 180°.");
          return;
        }
        const collection = kind === "feature" ? "planFeatures" :
          kind === "plumbing" ? "plumbingItems" : "electricalItems";
        const item = {
          id: id(), type, x: point.x, y: point.y,
          width, height, rotation
        };
        if (kind === "feature") item.color = safeColor(planFeatureInputs.color, definition.color);
        const previousItems = room[collection] || [];
        room[collection] = [...previousItems, item];
        selectedPlanRoomId = room.id;
        selectedPlanLibraryCategory = kind === "feature" ? planFeatureLibraryCategory(type) :
          kind === "electrical" ? "Électricité" : "Plomberie";
        selectedPlanFeatureType = kind === "feature" ? type : "";
        selectedElectricalType = kind === "electrical" ? type : "";
        selectedPlumbingType = kind === "plumbing" ? type : "";
        selectedPlanFeatureId = kind === "feature" ? item.id : "";
        selectedElectricalItemId = kind === "electrical" ? item.id : "";
        selectedPlumbingItemId = kind === "plumbing" ? item.id : "";
        activateFloorPlanDrawingTool();
        planFeatureInputs.width = String(width);
        planFeatureInputs.height = String(height);
        planFeatureInputs.rotation = String(rotation);
        if (kind === "feature") planFeatureInputs.color = item.color;
        if (!saveData()) {
          room[collection] = previousItems;
          selectedPlanFeatureId = "";
          selectedElectricalItemId = "";
          selectedPlumbingItemId = "";
          return;
        }
        render();
        showToast(definition.label + " ajouté dans " + room.name + ".");
      }

      function exportElectricalList(plan, planRooms) {
        const rows = [["Plan", "Pièce", "Équipement ou fourniture", "Quantité", "Unité", "Note"]];
        const method = ["trace", "equipment", "room"].includes(plan.electricalMethod) ? plan.electricalMethod : "trace";
        const methodLabels = {
          trace: "Longueur tracée sur le plan, marge de 15 % câble / 10 % gaine",
          equipment: "Estimation par équipement, marge incluse",
          room: "Estimation par périmètre des pièces équipées, marge incluse"
        };
        const planTotals = {
          outlet: 0, switch: 0, light: 0, rj45: 0, junction: 0,
          enclosureBoxes: 0, dclBoxes: 0, cableLength: 0, conduitLength: 0
        };
        planRooms.forEach((room) => {
          const metrics = electricalRoomMetrics(room, method);
          Object.keys(metrics.counts).forEach((type) => {
            const count = metrics.counts[type];
            planTotals[type] += count;
            if (count) rows.push([plan.name, room.name, ELECTRICAL_TYPES[type].label, count, "unité", ""]);
          });
          planTotals.enclosureBoxes += metrics.enclosureBoxes;
          planTotals.dclBoxes += metrics.dclBoxes;
          if (metrics.enclosureBoxes) rows.push([plan.name, room.name, "Boîtes d’encastrement", metrics.enclosureBoxes, "unité", "1 par prise, interrupteur ou prise RJ45"]);
          if (metrics.dclBoxes) rows.push([plan.name, room.name, "Boîtes DCL", metrics.dclBoxes, "unité", "1 par point lumineux"]);
          planTotals.cableLength += metrics.cableLength;
          planTotals.conduitLength += metrics.conduitLength;
          if (metrics.cableLength) {
            rows.push([plan.name, room.name, "Câble estimé", metrics.cableLength.toFixed(1), "m", methodLabels[method]]);
          }
          if (metrics.conduitLength) {
            rows.push([plan.name, room.name, "Gaine estimée", metrics.conduitLength.toFixed(1), "m", methodLabels[method]]);
          }
        });
        Object.keys(ELECTRICAL_TYPES).forEach((type) => {
          if (planTotals[type]) rows.push([plan.name, "TOTAL DU PLAN", ELECTRICAL_TYPES[type].label, planTotals[type], "unité", ""]);
        });
        if (planTotals.enclosureBoxes) rows.push([plan.name, "TOTAL DU PLAN", "Boîtes d’encastrement", planTotals.enclosureBoxes, "unité", "1 par prise, interrupteur ou prise RJ45"]);
        if (planTotals.dclBoxes) rows.push([plan.name, "TOTAL DU PLAN", "Boîtes DCL", planTotals.dclBoxes, "unité", "1 par point lumineux"]);
        if (planTotals.cableLength) {
          rows.push([plan.name, "TOTAL DU PLAN", "Câble estimé", planTotals.cableLength.toFixed(1), "m", methodLabels[method]]);
        }
        if (planTotals.conduitLength) {
          rows.push([plan.name, "TOTAL DU PLAN", "Gaine estimée", planTotals.conduitLength.toFixed(1), "m", methodLabels[method]]);
        }
        const csvCell = (value) => {
          const text = String(value);
          const safeText = /^[\s]*[=+\-@]/.test(text) ? "'" + text : text;
          return '"' + safeText.replace(/"/g, '""') + '"';
        };
        const csv = "\uFEFF" + rows.map((row) => row.map(csvCell).join(";")).join("\r\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        const filename = plan.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
          .replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLocaleLowerCase("fr") || "plan";
        link.href = url;
        link.download = "liste-electricite-" + filename + ".csv";
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      }

      function updateFloorPlanSideFields(room) {
        if (!room || !Array.isArray(room.planPoints) || !room.planPoints.length) return;
        selectedPlanPointIndex = Math.max(0, Math.min(selectedPlanPointIndex, room.planPoints.length - 1));
        document.getElementById("floorplan-selected-angle").textContent = "Angle sélectionné · " + (selectedPlanPointIndex + 1);
        document.getElementById("floorplan-interior-angle").value =
          floorPlanInteriorAngle(room.planPoints, selectedPlanPointIndex).toFixed(1);
      }

      function updateFloorPlanCanvas(room, transform) {
        const svg = document.getElementById("floorplan-canvas");
        if (!svg || !room) return;
        const plan = data.floorPlans.find((item) => item.id === selectedFloorPlanId);
        const rooms = data.rooms.filter((item) => item.floorPlanId === selectedFloorPlanId && Array.isArray(item.planPoints));
        const allPoints = rooms.flatMap((item) => item.planPoints);
        floorPlanTransform = transform || floorPlanTransformFor(allPoints, plan);
        svg.innerHTML = floorPlanSvgContent(rooms, room.id, floorPlanTransform, plan);
        const measurements = floorPlanMeasurements(room.planPoints);
        document.getElementById("floorplan-room-area").textContent = formatQuantity(measurements.area) + " m²";
        document.getElementById("floorplan-room-perimeter").textContent = formatQuantity(measurements.perimeter) + " m";
        document.querySelectorAll("[data-plan-room-area]").forEach((element) => {
          if (element.dataset.planRoomArea === room.id) element.textContent = formatQuantity(measurements.area) + " m²";
        });
        updateFloorPlanSideFields(room);
      }

      function orientation(a, b, c) {
        const value = (b.y - a.y) * (c.x - b.x) - (b.x - a.x) * (c.y - b.y);
        return Math.abs(value) < 1e-8 ? 0 : value > 0 ? 1 : 2;
      }

      function pointOnSegment(a, b, point) {
        return point.x <= Math.max(a.x, b.x) + 1e-8 && point.x >= Math.min(a.x, b.x) - 1e-8 &&
          point.y <= Math.max(a.y, b.y) + 1e-8 && point.y >= Math.min(a.y, b.y) - 1e-8;
      }

      function segmentsIntersect(a, b, c, d) {
        const first = orientation(a, b, c);
        const second = orientation(a, b, d);
        const third = orientation(c, d, a);
        const fourth = orientation(c, d, b);
        if (first !== second && third !== fourth) return true;
        return (first === 0 && pointOnSegment(a, b, c)) ||
          (second === 0 && pointOnSegment(a, b, d)) ||
          (third === 0 && pointOnSegment(c, d, a)) ||
          (fourth === 0 && pointOnSegment(c, d, b));
      }

      function validFloorPlanPolygon(points) {
        if (!Array.isArray(points) || points.length < 3 ||
          points.some((point) => !Number.isFinite(point.x) || !Number.isFinite(point.y) || Math.abs(point.x) > 1000 || Math.abs(point.y) > 1000) ||
          points.some((point, index) => Math.hypot(points[(index + 1) % points.length].x - point.x, points[(index + 1) % points.length].y - point.y) < 0.01) ||
          floorPlanMeasurements(points).area < 0.0001) return false;
        for (let first = 0; first < points.length; first += 1) {
          const firstNext = (first + 1) % points.length;
          for (let second = first + 1; second < points.length; second += 1) {
            const secondNext = (second + 1) % points.length;
            if (first === second || firstNext === second || secondNext === first) continue;
            if (segmentsIntersect(points[first], points[firstNext], points[second], points[secondNext])) return false;
          }
        }
        return true;
      }

      function floorPlanContainsPoint(point, points) {
        let inside = false;
        for (let index = 0, previous = points.length - 1; index < points.length; previous = index, index += 1) {
          const currentPoint = points[index];
          const previousPoint = points[previous];
          const cross = (point.y - currentPoint.y) * (previousPoint.x - currentPoint.x) -
            (point.x - currentPoint.x) * (previousPoint.y - currentPoint.y);
          if (Math.abs(cross) < 1e-8 && pointOnSegment(currentPoint, previousPoint, point)) return true;
          const crossesEdge = (currentPoint.y > point.y) !== (previousPoint.y > point.y) &&
            point.x < (previousPoint.x - currentPoint.x) * (point.y - currentPoint.y) /
              (previousPoint.y - currentPoint.y) + currentPoint.x;
          if (crossesEdge) inside = !inside;
        }
        return inside;
      }

      function validElectricalRoute(route, roomPoints) {
        if (!route || !["cable", "conduit"].includes(route.type) ||
          !Array.isArray(route.points) || route.points.length < 2 ||
          route.points.some((point) => !Number.isFinite(point.x) || !Number.isFinite(point.y) ||
            !floorPlanContainsPoint(point, roomPoints)) ||
          route.points.slice(1).reduce((length, point, index) =>
            length + Math.hypot(point.x - route.points[index].x, point.y - route.points[index].y), 0) < 0.01) return false;
        for (let index = 0; index < route.points.length - 1; index += 1) {
          const start = route.points[index];
          const end = route.points[index + 1];
          const steps = Math.min(1000, Math.max(2, Math.ceil(Math.hypot(end.x - start.x, end.y - start.y) / 0.25)));
          for (let step = 1; step < steps; step += 1) {
            const ratio = step / steps;
            if (!floorPlanContainsPoint({
              x: start.x + (end.x - start.x) * ratio,
              y: start.y + (end.y - start.y) * ratio
            }, roomPoints)) return false;
          }
        }
        return true;
      }

      function setFloorPlanRoomGeometry(room, points) {
        const normalizedPoints = normalizeFloorPlanPoints(points);
        const measurements = floorPlanMeasurements(normalizedPoints);
        room.planPoints = normalizedPoints;
        room.surface = Number(measurements.area.toFixed(2));
        room.length = Number(measurements.length.toFixed(2));
        room.width = Number(measurements.width.toFixed(2));
      }

      function roomWallSettingsAfterInsert(room, edgeIndex) {
        return (room.insulationWalls || []).flatMap((wall) => {
          if (wall.wallIndex === edgeIndex) {
            return [{ ...wall }, { ...wall, wallIndex: edgeIndex + 1 }];
          }
          return [{ ...wall, wallIndex: wall.wallIndex > edgeIndex ? wall.wallIndex + 1 : wall.wallIndex }];
        });
      }

      function roomWallSettingsAfterRemove(room, pointIndex) {
        const pointCount = room.planPoints.length;
        return (room.insulationWalls || []).reduce((walls, wall) => {
          if (pointIndex === 0) {
            if (wall.wallIndex === 0) return walls;
            walls.push({
              ...wall,
              wallIndex: wall.wallIndex === pointCount - 1 ? pointCount - 2 : wall.wallIndex - 1
            });
            return walls;
          }
          if (wall.wallIndex === pointIndex) return walls;
          walls.push({ ...wall, wallIndex: wall.wallIndex > pointIndex ? wall.wallIndex - 1 : wall.wallIndex });
          return walls;
        }, []);
      }

      function remapRoomWallSettings(room, points) {
        const walls = room.insulationWalls || [];
        if (points.length === room.planPoints.length) return walls.map((wall) => ({ ...wall }));
        const oldPoints = room.planPoints;
        const oldSettings = new Map(walls.map((wall) => [wall.wallIndex, wall]));
        const oldIndexes = points.map((point) => {
          let closestIndex = -1;
          let closestDistance = Infinity;
          oldPoints.forEach((oldPoint, index) => {
            const distance = Math.hypot(point.x - oldPoint.x, point.y - oldPoint.y);
            if (distance < closestDistance) {
              closestDistance = distance;
              closestIndex = index;
            }
          });
          return closestDistance <= FLOORPLAN_POINT_MERGE_TOLERANCE ? closestIndex : -1;
        });
        return points.reduce((mappedWalls, point, newIndex) => {
          const oldStartIndex = oldIndexes[newIndex];
          const oldEndIndex = oldIndexes[(newIndex + 1) % points.length];
          let candidateIndexes = [];
          if (oldStartIndex >= 0 && oldEndIndex >= 0) {
            let index = oldStartIndex;
            while (index !== oldEndIndex && candidateIndexes.length < oldPoints.length) {
              candidateIndexes.push(index);
              index = (index + 1) % oldPoints.length;
            }
          }
          if (!candidateIndexes.length) candidateIndexes = [newIndex % oldPoints.length];
          const selectedIndex = candidateIndexes.reduce((bestIndex, index) => {
            const point = oldPoints[index];
            const next = oldPoints[(index + 1) % oldPoints.length];
            const bestPoint = oldPoints[bestIndex];
            const bestNext = oldPoints[(bestIndex + 1) % oldPoints.length];
            return Math.hypot(next.x - point.x, next.y - point.y) >
              Math.hypot(bestNext.x - bestPoint.x, bestNext.y - bestPoint.y) ? index : bestIndex;
          }, candidateIndexes[0]);
          const setting = oldSettings.get(selectedIndex);
          if (setting) mappedWalls.push({ ...setting, wallIndex: newIndex });
          return mappedWalls;
        }, []);
      }

      function commitFloorPlanRoomPoints(room, points, successMessage, wallSettings) {
        const normalizedPoints = normalizeFloorPlanPoints(points);
        if (!validFloorPlanPolygon(normalizedPoints)) {
          showToast("Cette modification créerait une pièce invalide ou croisée.");
          return false;
        }
        if ((room.electricalItems || []).some((item) => !floorPlanContainsPoint(item, normalizedPoints)) ||
          (room.plumbingItems || []).some((item) => !floorPlanContainsPoint(item, normalizedPoints)) ||
          (room.planFeatures || []).some((item) => !floorPlanContainsPoint(item, normalizedPoints)) ||
          (room.electricalRoutes || []).some((route) => !validElectricalRoute(route, normalizedPoints))) {
          showToast("Déplacez d’abord les repères et cheminements à l’intérieur de la pièce.");
          return false;
        }
        const previousRoom = {
          ...room,
          planPoints: room.planPoints.map((point) => ({ ...point })),
          insulationWalls: (room.insulationWalls || []).map((wall) => ({ ...wall }))
        };
        if (wallSettings) room.insulationWalls = wallSettings;
        setFloorPlanRoomGeometry(room, normalizedPoints);
        if (!saveData()) {
          Object.assign(room, previousRoom);
          return false;
        }
        render();
        showToast(successMessage);
        return true;
      }

      function repairFloorPlanGeometry(planId) {
        const rooms = data.rooms.filter((room) => room.floorPlanId === planId &&
          Array.isArray(room.planPoints) && room.planPoints.length >= 3);
        if (!rooms.length) {
          showToast("Ce plan ne contient aucune pièce à réparer.");
          return;
        }
        const canonicalPoints = [];
        const repairs = rooms.map((room) => {
          const alignedPoints = repairFloorPlanPoints(room.planPoints).map((point) => {
            const sharedPoint = canonicalPoints.find((candidate) =>
              Math.hypot(candidate.x - point.x, candidate.y - point.y) <= FLOORPLAN_POINT_MERGE_TOLERANCE);
            if (sharedPoint) return { ...sharedPoint };
            canonicalPoints.push(point);
            return { ...point };
          });
          return { room, points: repairFloorPlanPoints(alignedPoints) };
        });
        const invalidRepair = repairs.find(({ room, points }) =>
          !validFloorPlanPolygon(points) ||
          (room.electricalItems || []).some((item) => !floorPlanContainsPoint(item, points)) ||
          (room.plumbingItems || []).some((item) => !floorPlanContainsPoint(item, points)) ||
          (room.planFeatures || []).some((item) => !floorPlanContainsPoint(item, points)) ||
          (room.electricalRoutes || []).some((route) => !validElectricalRoute(route, points)));
        if (invalidRepair) {
          showToast("La réparation créerait une pièce invalide ou déplacerait un repère hors de son contour. Aucun changement n’a été enregistré.");
          return;
        }
        const changedRepairs = repairs.filter(({ room, points }) =>
          points.length !== room.planPoints.length || points.some((point, index) =>
            point.x !== room.planPoints[index].x || point.y !== room.planPoints[index].y));
        if (!changedRepairs.length) {
          showToast("Aucune correction nécessaire. Les murs de chaque pièce ferment déjà le contour.");
          return;
        }
        const removedPoints = changedRepairs.reduce((count, { room, points }) =>
          count + Math.max(0, room.planPoints.length - points.length), 0);
        if (!window.confirm(
          "Nettoyer les " + rooms.length + " pièce(s) de ce plan ? " +
          "Les doublons à moins de 0,01 mm seront fusionnés; " + removedPoints +
          " point(s) redondant(s) ou segment(s) de moins de 1 cm seront supprimés. " +
          "Les contours sont fermés par le mur entre le dernier et le premier point."
        )) return;

        const previousRooms = changedRepairs.map(({ room }) => ({
          room,
          state: {
            ...room,
            planPoints: room.planPoints.map((point) => ({ ...point })),
            insulationWalls: (room.insulationWalls || []).map((wall) => ({ ...wall }))
          }
        }));
        changedRepairs.forEach(({ room, points }) => {
          room.insulationWalls = remapRoomWallSettings(room, points);
          setFloorPlanRoomGeometry(room, points);
        });
        if (!saveData()) {
          previousRooms.forEach(({ room, state }) => Object.assign(room, state));
          return;
        }
        render();
        showToast(removedPoints
          ? removedPoints + " point(s) redondant(s) ou segment(s) parasite(s) supprimé(s); le contour est fermé."
          : "Les micro-décalages ont été fusionnés et le contour est fermé.");
      }

      function renderFloorPlanCalibration(plan) {
        const pointCount = floorPlanCalibrationPoints.length;
        const measuredDistance = pointCount === 2
          ? Math.hypot(
            floorPlanCalibrationPoints[1].x - floorPlanCalibrationPoints[0].x,
            floorPlanCalibrationPoints[1].y - floorPlanCalibrationPoints[0].y
          )
          : 0;
        const calibration = plan.calibration;
        const lastScale = calibration
          ? '<p class="field-note">Dernier étalonnage : ' + formatQuantity(calibration.originalDistance) + ' unité(s) de dessin = ' +
            formatQuantity(calibration.referenceDistance) + ' m (facteur ×' + formatQuantity(calibration.factor) + ').</p>'
          : '<p class="field-note">Aucune échelle réelle définie pour ce plan.</p>';
        const selectionStatus = floorPlanCalibrationMode
          ? "Cliquez dans le plan pour choisir le point " + (pointCount + 1) + " sur 2."
          : pointCount === 1
            ? "Premier point choisi. Activez le mode pour sélectionner le second point."
            : pointCount === 2
              ? "Distance actuelle entre les points : " + formatQuantity(measuredDistance) + " unité(s) de dessin."
              : calibration
                ? "Plan étalonné : les longueurs et surfaces calculées sont exprimées en mètres et m²."
                : "Les longueurs dessinées sont interprétées en mètres jusqu’à l’étalonnage.";
        return '<section class="floorplan-calibration"><h2>Échelle du plan</h2>' +
          '<p class="field-note">Choisissez deux points connus sur ce plan, puis indiquez leur distance réelle. Toutes les pièces et leurs repères seront redimensionnés; les hauteurs saisies séparément restent inchangées.</p>' +
          lastScale +
          '<button class="button secondary small floorplan-wide-button" type="button" data-start-floorplan-calibration>' +
          (floorPlanCalibrationMode ? "Annuler la sélection" : pointCount === 2 ? "Choisir à nouveau les points" : "Sélectionner deux points") +
          '</button>' +
          (pointCount === 2
            ? '<div class="field floorplan-calibration-distance"><label for="floorplan-calibration-distance">Distance réelle entre les points (m)</label>' +
              '<input id="floorplan-calibration-distance" type="number" min="0.01" max="1000" step="0.01" inputmode="decimal" placeholder="Ex. 4,25">' +
              '<p class="field-note">Distance de dessin : ' + formatQuantity(measuredDistance) + ' unité(s).</p></div>' +
              '<button class="button small floorplan-wide-button" type="button" data-apply-floorplan-calibration>Appliquer cette échelle</button>'
            : "") +
          '<p class="field-note floorplan-calibration-status" aria-live="polite">' + selectionStatus + '</p></section>';
      }

      function applyFloorPlanCalibration(plan, referenceDistance) {
        const measuredDistance = floorPlanCalibrationPoints.length === 2
          ? Math.hypot(
            floorPlanCalibrationPoints[1].x - floorPlanCalibrationPoints[0].x,
            floorPlanCalibrationPoints[1].y - floorPlanCalibrationPoints[0].y
          )
          : 0;
        if (!plan || !Number.isFinite(referenceDistance) || referenceDistance < 0.01 || referenceDistance > 1000 ||
          !Number.isFinite(measuredDistance) || measuredDistance < 0.01) {
          showToast("Sélectionnez deux points distincts et saisissez une distance réelle entre 0,01 et 1 000 m.");
          return false;
        }
        const factor = referenceDistance / measuredDistance;
        const planRooms = data.rooms.filter((room) => room.floorPlanId === plan.id && Array.isArray(room.planPoints));
        const scaledRooms = planRooms.map((room) => ({
          room,
          planPoints: room.planPoints.map((point) => ({
            x: Number((point.x * factor).toFixed(4)),
            y: Number((point.y * factor).toFixed(4))
          })),
          electricalItems: (room.electricalItems || []).map((item) => ({
            ...item, x: Number((item.x * factor).toFixed(4)), y: Number((item.y * factor).toFixed(4))
          })),
          plumbingItems: (room.plumbingItems || []).map((item) => ({
            ...item, x: Number((item.x * factor).toFixed(4)), y: Number((item.y * factor).toFixed(4))
          })),
          planFeatures: (room.planFeatures || []).map((item) => ({
            ...item,
            x: Number((item.x * factor).toFixed(4)),
            y: Number((item.y * factor).toFixed(4)),
            width: Number((item.width * factor).toFixed(4)),
            height: Number((item.height * factor).toFixed(4))
          })),
          electricalRoutes: (room.electricalRoutes || []).map((route) => ({
            ...route,
            points: route.points.map((point) => ({
              x: Number((point.x * factor).toFixed(4)),
              y: Number((point.y * factor).toFixed(4))
            }))
          }))
        }));
        const valid = scaledRooms.every(({ planPoints, electricalItems, plumbingItems, planFeatures, electricalRoutes }) =>
          validFloorPlanPolygon(planPoints) &&
          electricalItems.every((item) => floorPlanContainsPoint(item, planPoints)) &&
          plumbingItems.every((item) => floorPlanContainsPoint(item, planPoints)) &&
          planFeatures.every((item) => floorPlanContainsPoint(item, planPoints)) &&
          electricalRoutes.every((route) => validElectricalRoute(route, planPoints)));
        if (!valid) {
          showToast("Cette échelle dépasse les limites du plan ou rend une pièce invalide. Vérifiez vos deux points et la distance saisie.");
          return false;
        }
        const previousRooms = scaledRooms.map(({ room }) => ({
          room,
          planPoints: room.planPoints,
          electricalItems: room.electricalItems,
          plumbingItems: room.plumbingItems,
          planFeatures: room.planFeatures,
          electricalRoutes: room.electricalRoutes,
          surface: room.surface,
          length: room.length,
          width: room.width
        }));
        const previousCalibration = plan.calibration;
        const previousBackgroundSize = { width: plan.backgroundWidth, height: plan.backgroundHeight };
        scaledRooms.forEach(({ room, planPoints, electricalItems, plumbingItems, planFeatures, electricalRoutes }) => {
          room.electricalItems = electricalItems;
          room.plumbingItems = plumbingItems;
          room.planFeatures = planFeatures;
          room.electricalRoutes = electricalRoutes;
          setFloorPlanRoomGeometry(room, planPoints);
        });
        plan.calibration = {
          referenceDistance: Number(referenceDistance.toFixed(2)),
          originalDistance: Number(measuredDistance.toFixed(4)),
          factor: Number(factor.toFixed(6)),
          calibratedAt: new Date().toISOString()
        };
        if (plan.backgroundType) {
          plan.backgroundWidth = Number((plan.backgroundWidth * factor).toFixed(4));
          plan.backgroundHeight = Number((plan.backgroundHeight * factor).toFixed(4));
        }
        if (!saveData()) {
          previousRooms.forEach((previous) => Object.assign(previous.room, {
            planPoints: previous.planPoints,
            electricalItems: previous.electricalItems,
            plumbingItems: previous.plumbingItems,
            planFeatures: previous.planFeatures,
            electricalRoutes: previous.electricalRoutes,
            surface: previous.surface,
            length: previous.length,
            width: previous.width
          }));
          plan.calibration = previousCalibration;
          plan.backgroundWidth = previousBackgroundSize.width;
          plan.backgroundHeight = previousBackgroundSize.height;
          return false;
        }
        floorPlanCalibrationPoints = [];
        showToast("Échelle appliquée : toutes les dimensions et tous les repères du plan ont été recalculés.");
        render();
        return true;
      }

      function floorLevelName(floorLevel) {
        const level = FLOOR_LEVELS.find((item) => item.id === floorLevel);
        return level ? level.label : FLOOR_LEVELS[1].label;
      }

      function resetFloorPlanEditingState() {
        selectedPlanRoomId = "";
        selectedPlanPointIndex = 0;
        selectedFloorPlanWall = null;
        floorPlanActiveTool = "select";
        floorPlanMeasurePoints = [];
        floorPlanPanSuppressClick = false;
        selectedElectricalType = "";
        selectedElectricalItemId = "";
        selectedPlumbingType = "";
        selectedPlumbingItemId = "";
        selectedPlanFeatureType = "";
        selectedPlanFeatureId = "";
        activeElectricalRouteType = "";
        floorPlanRouteDraft = null;
        floorPlanRoomDraft = null;
        floorPlanCalibrationMode = false;
        floorPlanCalibrationPoints = [];
        floorPlanPanMode = false;
        floorPlanPanDrag = null;
        floorPlanView.cameraPlanId = "";
        floorPlanView.centerX = null;
        floorPlanView.centerY = null;
        floorPlanView.scale = null;
      }

      function selectFloorLevel(floorLevel) {
        const level = FLOOR_LEVELS.find((item) => item.id === floorLevel);
        if (!level) {
          showToast("Sélectionnez un étage valide.");
          return;
        }
        const previousData = data;
        const previousLevel = selectedFloorLevel;
        const previousPlanId = selectedFloorPlanId;
        const previousRoomId = selectedPlanRoomId;
        const previousOverviewMode = floorPlanOverviewMode;
        const floorPlans = data.floorPlans.filter((plan) => plan.floorLevel === level.id);
        selectedFloorLevel = level.id;
        selectedFloorPlanId = floorPlans.some((plan) => plan.id === previousPlanId)
          ? previousPlanId
          : floorPlans.length ? floorPlans[0].id : "";
        floorPlanOverviewMode = false;
        if (!floorPlans.length) {
          const plan = {
            id: id(),
            name: uniquePlanName(level.label, data.floorPlans.map((item) => item.name)),
            floorLevel: level.id,
            projectId: "",
            electricalMethod: "trace",
            createdAt: new Date().toISOString()
          };
          data = { ...data, floorPlans: [...data.floorPlans, plan] };
          selectedFloorPlanId = plan.id;
          if (!saveData()) {
            data = previousData;
            selectedFloorLevel = previousLevel;
            selectedFloorPlanId = previousPlanId;
            selectedPlanRoomId = previousRoomId;
            floorPlanOverviewMode = previousOverviewMode;
            render();
            return;
          }
          showToast("Le plan de l’étage « " + level.label + " » a été créé.");
        }
        resetFloorPlanEditingState();
        render();
      }

      function renderFloorPlanOverview() {
        const previousTransform = floorPlanTransform;
        const previousView = { ...floorPlanView };
        floorPlanView.zoom = 1;
        floorPlanView.panX = 0;
        floorPlanView.panY = 0;
        const floorCards = FLOOR_LEVELS.map((level) => {
          const levelPlans = data.floorPlans.filter((plan) => plan.floorLevel === level.id);
          if (!levelPlans.length) {
            return '<article class="floorplan-overview-card"><div class="floorplan-overview-heading"><h3>' +
              escapeHtml(level.label) + '</h3><span>Aucun plan enregistré</span></div>' +
              '<div class="floorplan-overview-empty">Ajoutez le plan de cet étage pour compléter la vue de la maison.</div>' +
              '<button class="button secondary small" type="button" data-floorplan-overview-level="' + level.id +
              '">Créer le plan de cet étage</button></article>';
          }
          return levelPlans.map((plan) => {
            const rooms = data.rooms.filter((room) => room.floorPlanId === plan.id &&
              Array.isArray(room.planPoints) && room.planPoints.length >= 3);
            const svg = renderFloorPlanSvg(rooms, "", plan, false, false)
              .replace('id="floorplan-canvas" class="floorplan-canvas', 'class="floorplan-overview-svg floorplan-canvas');
            const backgroundRect = floorPlanBackgroundScreenRect(plan, floorPlanTransform);
            const pdfDocument = plan.backgroundType === "pdf"
              ? (data.planDocuments || []).find((document) => document.id === plan.documentId)
              : null;
            const pdfBackground = pdfDocument && backgroundRect
              ? '<iframe class="floorplan-overview-pdf" title="' + escapeHtml(plan.name) + '" src="' +
                escapeHtml(pdfDocument.dataUrl + "#page=" + plan.pageNumber + "&toolbar=0&navpanes=0&scrollbar=0&view=Fit") +
                '" style="left:' + (backgroundRect.x / 8).toFixed(3) + '%;top:' + (backgroundRect.y / 5).toFixed(3) +
                '%;width:' + (backgroundRect.width / 8).toFixed(3) + '%;height:' + (backgroundRect.height / 5).toFixed(3) + '%"></iframe>'
              : "";
            return '<article class="floorplan-overview-card"><div class="floorplan-overview-heading"><h3>' +
              escapeHtml(level.label) + '</h3><span>' + rooms.length + (rooms.length > 1 ? " pièces" : " pièce") +
              " · " + escapeHtml(plan.name) + '</span></div><div class="floorplan-overview-canvas">' +
              pdfBackground + svg + '</div><button class="button secondary small" type="button" data-floorplan-overview-open="' +
              escapeHtml(plan.id) + '">Ouvrir le plan de cet étage</button></article>';
          }).join("");
        }).join("");
        floorPlanView.zoom = previousView.zoom;
        floorPlanView.panX = previousView.panX;
        floorPlanView.panY = previousView.panY;
        floorPlanTransform = previousTransform;
        return '<section class="floorplan-overview"><div class="section-heading"><h2>Vue générale de la maison</h2>' +
          '<span class="room-detail-caption">Un plan distinct pour chaque étage</span></div><div class="floorplan-overview-grid">' +
          floorCards + "</div></section>";
      }

      function floorPlanToolsToggleMarkup(panelId) {
        const targetId = panelId || "floorplan-tools";
        return '<button class="button secondary small floorplan-tools-toggle" type="button" data-floorplan-tools-toggle ' +
          'aria-controls="' + targetId + '" aria-expanded="' + floorPlanToolsOpen + '" aria-label="' +
          (floorPlanToolsOpen ? "Fermer le panneau de droite" : "Ouvrir le panneau de droite") + '" title="' +
          (floorPlanToolsOpen ? "Fermer le panneau de droite" : "Ouvrir le panneau de droite") + '">' +
          (floorPlanToolsOpen ? "&gt;" : "&lt;") + "</button>";
      }

      function floorPlanToolsPanelHeaderMarkup(panelId, title) {
        return '<div class="floorplan-tools-header"><h2>' + escapeHtml(title) + "</h2>" +
          floorPlanToolsToggleMarkup(panelId) + "</div>";
      }

      function renderFloorPlanView() {
        const plans = data.floorPlans || [];
        const floorPlans = plans.filter((item) => item.floorLevel === selectedFloorLevel);
        if (!floorPlans.some((item) => item.id === selectedFloorPlanId)) {
          selectedFloorPlanId = floorPlans.length ? floorPlans[0].id : "";
        }
        const plan = floorPlans.find((item) => item.id === selectedFloorPlanId);
        const planRooms = plan
          ? data.rooms.filter((room) => room.floorPlanId === plan.id && Array.isArray(room.planPoints) && room.planPoints.length >= 3)
          : [];
        if (!planRooms.some((room) => room.id === selectedPlanRoomId)) selectedPlanRoomId = planRooms.length ? planRooms[0].id : "";
        if (selectedPlanRoomId && !planRooms.some((room) => room.id === selectedPlanRoomId)) selectedPlanRoomId = "";
        if (selectedFloorPlanWall && selectedFloorPlanWall.roomId !== selectedPlanRoomId) selectedFloorPlanWall = null;
        const room = planRooms.find((item) => item.id === selectedPlanRoomId);
        const planOptions = floorPlans.map((item) => '<option value="' + escapeHtml(item.id) + '"' +
          (item.id === selectedFloorPlanId ? " selected" : "") + ">" + escapeHtml(item.name) + "</option>").join("");
        const floorOptions = FLOOR_LEVELS.map((level) => '<option value="' + level.id + '"' +
          (level.id === selectedFloorLevel ? " selected" : "") + ">" + escapeHtml(level.label) + "</option>").join("");
        const planFloorOptions = FLOOR_LEVELS.map((level) => '<option value="' + level.id + '"' +
          (plan && level.id === plan.floorLevel ? " selected" : "") + ">" + escapeHtml(level.label) + "</option>").join("");
        const floorLevelBar = '<section class="floorplan-levelbar"><div class="field"><label for="floorplan-level-select">Étage affiché</label>' +
          '<select id="floorplan-level-select">' + floorOptions + '</select></div>' +
          '<button class="button secondary small" type="button" data-floorplan-overview-toggle>' +
          (floorPlanOverviewMode ? "Retour au plan de l’étage" : "Vue générale de la maison") + "</button></section>";
        if (floorPlanOverviewMode) return floorLevelBar + renderFloorPlanOverview();
        const projectOptions = '<option value="">Aucun projet associé</option>' + data.projects.map((project) =>
          '<option value="' + escapeHtml(project.id) + '"' +
          (plan && plan.projectId === project.id ? " selected" : "") + ">" + escapeHtml(project.name) + "</option>"
        ).join("");
        const roomButtons = planRooms.map((item) =>
          '<div class="floorplan-room-entry"><button class="floorplan-room-option' + (item.id === selectedPlanRoomId ? " active" : "") + '" type="button" data-select-plan-room="' +
          escapeHtml(item.id) + '"><span>' + escapeHtml(item.name) + '</span><strong data-plan-room-area="' + escapeHtml(item.id) + '">' +
          formatQuantity(item.surface) + ' m²</strong></button><button class="text-button" type="button" data-open-room="' +
          escapeHtml(item.id) + '">Ouvrir la fiche →</button><button class="text-button" type="button" data-edit-room="' +
          escapeHtml(item.id) + '">Renommer</button><button class="text-button danger" type="button" data-delete-room="' +
          escapeHtml(item.id) + '">Supprimer</button></div>'
        ).join("");
        const selectedAngleIndex = room
          ? Math.max(0, Math.min(selectedPlanPointIndex, room.planPoints.length - 1))
          : 0;
        const inspector = room
          ? '<section class="floorplan-inspector"><h3 id="floorplan-selected-angle">Angle sélectionné · ' + (selectedAngleIndex + 1) + '</h3>' +
            '<div class="calculator-field-grid"><div class="field"><label for="floorplan-interior-angle">Angle intérieur au sommet (°)</label><input id="floorplan-interior-angle" type="number" min="1" max="359" step="0.1" value="' +
            floorPlanInteriorAngle(room.planPoints, selectedAngleIndex).toFixed(1) + '"></div></div>' +
            '<p class="field-note">Sélectionnez un mur pour modifier ses dimensions dans le panneau latéral. L’angle intérieur se règle ici.</p>' +
            '<button class="button secondary small floorplan-wide-button" type="button" data-apply-floorplan-interior-angle>Appliquer l’angle intérieur</button>' +
            '<button class="button secondary small floorplan-wide-button" type="button" data-repair-floorplan-geometry>Nettoyer la géométrie du plan</button>' +
            '<div class="floorplan-action-row"><button class="button secondary small" type="button" data-add-floorplan-angle>Ajouter un angle</button>' +
            '<button class="button secondary small" type="button" data-remove-floorplan-angle' + (room.planPoints.length <= 3 ? " disabled" : "") + '>Supprimer l’angle</button></div>' +
            '<button class="text-button danger" type="button" data-delete-plan-room="' + escapeHtml(room.id) + '">Supprimer cette pièce</button></section>'
          : '<div class="empty-state">Ajoutez une pièce au plan pour commencer à tracer ses angles.</div>';
        return floorLevelBar + '<section class="floorplan-planbar">' +
          (plan ? '<div class="field"><label for="floorplan-plan-level">Étage du plan</label><select id="floorplan-plan-level">' +
            planFloorOptions + "</select></div>" : "") +
          (floorPlans.length > 1 ? '<div class="field"><label for="floorplan-plan-select">Plan de cet étage</label><select id="floorplan-plan-select">' + planOptions + '</select></div>' : "") +
          '<div class="field"><label for="floorplan-new-plan-name">' + (plan ? "Créer un autre plan pour cet étage" : "Nom du plan") + '</label><input id="floorplan-new-plan-name" maxlength="60" value="' +
          (plan ? "" : escapeHtml(floorLevelName(selectedFloorLevel))) + '" placeholder="Ex. ' + escapeHtml(floorLevelName(selectedFloorLevel)) + '"></div>' +
          '<button class="button small" type="button" data-create-floorplan>Créer un plan</button>' +
          (plan ? '<div class="field"><label for="floorplan-rename">Renommer le plan actuel</label><input id="floorplan-rename" maxlength="60" value="' + escapeHtml(plan.name) + '"></div>' +
            '<button class="button secondary small" type="button" data-rename-floorplan>Renommer</button><button class="text-button danger" type="button" data-delete-floorplan>Supprimer le plan</button>' : "") +
          '</section>' +
          (!plan
            ? '<div class="empty-state">Créez un plan pour y ajouter autant de pièces que nécessaire. Les plans et leurs surfaces sont enregistrés dans ce navigateur.</div>'
            : '<section class="floorplan-importbar"><div class="field"><label for="floorplan-project-select">Projet associé à ce plan</label><select id="floorplan-project-select">' + projectOptions + '</select></div>' +
              '<div class="floorplan-import-actions"><button class="button secondary small" type="button" data-import-floorplans>Importer JPG, PNG ou PDF</button>' +
              '<button class="button secondary small" type="button" data-export-floorplan-pdf>Exporter ce plan en PDF</button></div>' +
              '<p class="field-note">Chaque image devient un plan; chaque page PDF un plan distinct. Le fond importé reste dans le stockage local et peut être annoté avec les pièces, murs et repères.</p></section>' +
              '<section class="floorplan-layout' + (floorPlanToolsOpen ? "" : " floorplan-tools-collapsed") + '" id="floorplan-layout"><div class="floorplan-workspace">' +
              '<div class="floorplan-viewport-tools"><div class="floorplan-zoom-controls" role="group" aria-label="Commandes de zoom">' +
              (floorPlanViewMode === "2d"
                ? '<button class="button secondary small plan-library-toggle" type="button" data-plan-library-toggle aria-controls="plan-object-library" aria-expanded="' +
                  floorPlanLibraryOpen + '">' + (floorPlanLibraryOpen ? "Fermer la bibliothèque" : "Bibliothèque") + "</button>"
                : "") +
              (floorPlanViewMode === "2d"
                ? '<button class="button secondary small" type="button" data-floorplan-measurements-toggle aria-pressed="' +
                  floorPlanMeasurementsVisible + '">' +
                  (floorPlanMeasurementsVisible ? "Masquer les mesures" : "Afficher les mesures") + "</button>"
                : "") +
               (floorPlanViewMode === "2d"
                ? '<button class="button secondary small" type="button" data-floorplan-precision-toggle aria-pressed="' +
                  floorPlanPrecisionMode + '">' +
                  (floorPlanPrecisionMode ? "Mode précision actif" : "Mode précision") + "</button>"
                : "") +
              '<div class="floorplan-view-toggle" role="group" aria-label="Mode d’affichage du plan">' +
              '<button class="active" type="button" data-floorplan-view-mode="2d" aria-pressed="true">2D</button>' +
              '<button type="button" data-floorplan-view-mode="3d" aria-pressed="false">3D</button></div>' +
              '<button class="button secondary small" type="button" data-floorplan-zoom="out" aria-label="Dézoomer">−</button>' +
              '<output id="floorplan-zoom-level" aria-live="polite">' + Math.round(floorPlanView.zoom * 100) + "%</output>" +
              '<button class="button secondary small" type="button" data-floorplan-zoom="in" aria-label="Zoomer">+</button>' +
              '<button class="button secondary small" type="button" data-floorplan-reset-view>Recentrer</button>' +
              (floorPlanViewMode === "3d"
                ? '<button class="button secondary small' + (floorPlan3DPanMode ? " active" : "") +
                  '" type="button" data-floorplan-pan-toggle aria-pressed="' + floorPlan3DPanMode + '">' +
                  (floorPlan3DPanMode ? "Déplacement caméra activé" : "Déplacer la caméra") + "</button>"
                : "") +
              '<span class="floorplan-grid-step" id="floorplan-grid-step">Grille métrique</span></div>' +
              (floorPlanToolsOpen ? "" : floorPlanToolsToggleMarkup()) +
              '<button class="button secondary small" type="button" data-floorplan-fullscreen>Mode plein écran</button></div>' +
              renderFloorPlanCanvas(plan, planRooms, room ? room.id : "") +
              (room
                ? '<div class="floorplan-metrics"><div><span>Surface calculée</span><strong id="floorplan-room-area">' + formatQuantity(room.surface) + ' m²</strong></div>' +
                  '<div><span>Périmètre</span><strong id="floorplan-room-perimeter">' + formatQuantity(floorPlanMeasurements(room.planPoints).perimeter) + ' m</strong></div>' +
                  '<div><span>Angles</span><strong id="floorplan-room-points">' + room.planPoints.length + '</strong></div></div>'
                : '<p class="field-note">Sélectionnez « Tracer une pièce » puis cliquez les angles directement sur le fond. Vous pouvez aussi créer une pièce rectangulaire avec ses dimensions.</p>') +
              '<p class="field-note">' +
              (floorPlanViewMode === "3d"
                ? "Vue 3D du plan enregistré · glissez pour tourner, utilisez la molette ou ± pour zoomer, et activez le déplacement de caméra pour déplacer la vue."
                : "Molette pour zoomer · choisissez « Déplacer » dans les outils rapides puis faites glisser la grille. " +
                  (floorPlanMeasurementsVisible ? "Longueurs et angles affichés." : "Mesures masquées; utilisez « Afficher les mesures ».") ) +
              '</p>' + floorPlanObjectPropertiesMarkup() +
              '</div><aside class="floorplan-tools" id="floorplan-tools"' + (floorPlanToolsOpen ? "" : " hidden") + '>' +
              floorPlanToolsPanelHeaderMarkup("floorplan-tools", "Propriétés du plan") +
              (room ? floorPlanWallPropertiesMarkup(room) : "") +
              '<section class="floorplan-room-create"><h2>Créer une pièce sur le plan</h2><div class="field"><label for="floorplan-room-name">Nom de la pièce</label><input id="floorplan-room-name" maxlength="40" placeholder="Ex. Cuisine"></div>' +
              '<div class="calculator-field-grid"><div class="field"><label for="floorplan-room-length">Longueur initiale (m)</label><input id="floorplan-room-length" type="number" min="0.1" max="1000" step="0.01" placeholder="Ex. 5"></div>' +
              '<div class="field"><label for="floorplan-room-width">Largeur initiale (m)</label><input id="floorplan-room-width" type="number" min="0.1" max="1000" step="0.01" placeholder="Ex. 4"></div></div>' +
              '<p class="field-note">La pièce commence en rectangle. Ajoutez des angles, saisissez la longueur et la direction des murs, ou déplacez les points à la souris.</p>' +
              '<button class="button small floorplan-wide-button" type="button" data-create-plan-room>Créer la pièce rectangulaire</button>' +
              '</section>' +
              '<section class="floorplan-room-list"><h2>Pièces du plan · ' + planRooms.length + '</h2>' +
              (roomButtons ? '<div class="floorplan-room-options">' + roomButtons + '</div>' : '<p class="field-note">Aucune pièce pour le moment.</p>') +
              '</section>' + (planRooms.length ? renderFloorPlanCalibration(plan) : "") +
              renderFloorPlanElectricity(room, planRooms, plan) + renderFloorPlanPlumbing(room) +
              (room ? renderRoomFinishControls(room) : "") +
              inspector + '</aside></section>' +
              '<p class="floorplan-save-note">Sauvegarde automatique activée · vos modifications sont enregistrées sur cet appareil.</p>');
      }

      function renderPlanning() {
        const projects = data.projects.filter((project) => project.name.toLocaleLowerCase("fr").includes(searchTerm.toLocaleLowerCase("fr")));
        const tasks = data.tasks.filter((task) => {
          const project = data.projects.find((item) => item.id === task.projectId);
          return project && (selectedProject === "all" || selectedProject === project.id) &&
            (selectedTaskStatus === "all" || taskStatus(task) === selectedTaskStatus) &&
            (task.title + " " + task.description + " " + project.name).toLocaleLowerCase("fr").includes(searchTerm.toLocaleLowerCase("fr"));
        });
        const options = '<option value="all">Tous les projets</option>' + data.projects.map((project) => '<option value="' + escapeHtml(project.id) + '"' + (selectedProject === project.id ? " selected" : "") + ">" + escapeHtml(project.name) + "</option>").join("");
        const statusOptions = [
          ["todo", "À faire"],
          ["in-progress", "En cours"],
          ["done", "Terminées"],
          ["all", "Toutes"]
        ].map(([value, label]) => '<option value="' + value + '"' + (selectedTaskStatus === value ? " selected" : "") + ">" + label + "</option>").join("");
        const heading = selectedTaskStatus === "todo" ? "À faire" : selectedTaskStatus === "in-progress" ? "En cours" : selectedTaskStatus === "done" ? "Terminées" : "Toutes les tâches";
        const emptyMessage = !data.projects.length
          ? "Créez un projet avant d'ajouter des tâches."
          : selectedTaskStatus === "done"
            ? "Aucune tâche terminée pour ces filtres."
            : selectedTaskStatus === "in-progress"
              ? "Aucune tâche en cours pour ces filtres."
            : selectedTaskStatus === "all"
              ? "Aucune tâche ne correspond à ces filtres."
              : "Aucune tâche à faire ici. Ajoutez une étape pour avancer.";
        return '<div class="section-heading planning-heading"><h2>' + heading + '</h2><div class="planning-controls">' +
          '<select class="filter-select" id="project-filter" aria-label="Filtrer par projet">' + options + '</select>' +
          '<select class="filter-select" id="task-status-filter" aria-label="Filtrer les tâches">' + statusOptions + '</select>' +
          '<button class="button small" type="button" data-action="new-task">' + icon("task") + "Ajouter</button></div></div>" +
          (tasks.length ? '<div class="task-list">' + tasks.map(taskRow).join("") + "</div>" : '<div class="empty-state">' + emptyMessage + "</div>") +
          (projects.length ? '<section class="section-spaced"><div class="section-heading"><h2>Avancement par projet</h2></div><div class="project-grid">' + projects.map((project) => {
            const count = tasksFor(project.id).length;
            const progress = progressFor(project.id);
            return '<article class="project-card"><div class="project-top"><div><h3 class="project-title">' + escapeHtml(project.name) + '</h3><p class="project-room">' + escapeHtml(project.room || "Pièce non attribuée") + '</p></div><span class="status">' + count + (count > 1 ? " tâches" : " tâche") + "</span></div><div class=\"progress-labels\"><span>Avancement</span><strong>" + progress + "%</strong></div><div class=\"progress-track\"><div class=\"progress-fill\" style=\"width:" + progress + '%"></div></div></article>';
          }).join("") + "</div></section>" : "");
      }

      function renderBudget() {
        const totalBudget = data.projects.reduce((sum, project) => sum + Number(project.budget || 0), 0);
        const totalSpent = data.expenses.reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
        const remaining = totalBudget - totalSpent;
        const projects = visibleProjects();
        const expenses = data.expenses
          .filter((expense) => {
            const project = data.projects.find((item) => item.id === expense.projectId);
            return project && (expense.title + " " + project.name).toLocaleLowerCase("fr").includes(searchTerm.toLocaleLowerCase("fr"));
          })
          .slice().sort((a, b) => b.date.localeCompare(a.date));
        return '<section class="budget-summary">' +
          '<article class="stat-card"><div class="stat-top"><span>Budget total</span><span class="stat-icon">' + icon("money") + "</span></div><strong class=\"stat-value\">" + formatMoney(totalBudget) + '</strong><span class="stat-note">prévu pour vos projets</span></article>' +
          '<article class="stat-card"><div class="stat-top"><span>Total dépensé</span><span class="stat-icon">' + icon("money") + "</span></div><strong class=\"stat-value\">" + formatMoney(totalSpent) + '</strong><span class="stat-note">achats enregistrés</span></article>' +
          '<article class="stat-card"><div class="stat-top"><span>' + (remaining < 0 ? "Dépassement total" : "Reste à prévoir") + '</span><span class="stat-icon">' + icon("calendar") + "</span></div><strong class=\"stat-value" + (remaining < 0 ? " budget-over" : "") + '">' + formatMoney(Math.abs(remaining)) + '</strong><span class="stat-note">' + (remaining < 0 ? "au-delà du budget prévu" : "tous projets confondus") + "</span></article></section>" +
          '<section><div class="section-heading"><h2>Budget par projet</h2><button class="button small" type="button" data-action="new-expense">' + icon("money") + "Ajouter une dépense</button></div>" +
          (projects.length ? '<div class="budget-list"><div class="budget-row budget-heading"><div>Projet</div><div>Avancement du budget</div><div>Dépensé</div><div>Prévu</div></div>' +
            projects.map((project) => {
              const spent = spentFor(project.id);
              const budget = Number(project.budget) || 0;
              const percentage = budget > 0 ? Math.round(spent / budget * 100) : (spent ? 100 : 0);
              const barPercentage = Math.min(100, percentage);
              const exceeded = spent > budget;
              const budgetStatus = exceeded
                ? '<span class="budget-exceeded">Dépassé de ' + formatMoney(spent - budget) + "</span>"
                : "<span>" + formatMoney(budget - spent) + " restant</span>";
              return '<div class="budget-row"><div class="budget-name"><span>' + escapeHtml(project.name) + '</span><button class="text-button budget-edit" type="button" data-edit-project="' + escapeHtml(project.id) + '">Modifier le budget</button></div><div><div class="progress-track" role="progressbar" aria-label="Budget utilisé pour ' + escapeHtml(project.name) + '" aria-valuenow="' + barPercentage + '" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill' + (exceeded ? " over-budget" : "") + '" style="width:' + barPercentage + '%"></div></div><div class="progress-labels" style="margin:6px 0 0"><span>' + percentage + "% utilisé</span>" + budgetStatus + "</div></div><div class=\"budget-number\">Dépensé<strong>" + formatMoney(spent) + '</strong></div><div class="budget-number">Prévu<strong>' + formatMoney(budget) + "</strong></div></div>";
            }).join("") + "</div>" : '<div class="empty-state">Créez un projet pour commencer à suivre votre budget.</div>') +
          '</section><section class="expense-section"><div class="section-heading"><h2>Dernières dépenses</h2></div>' +
          (expenses.length ? '<div class="expense-list">' + expenses.map((expense) => {
            const project = data.projects.find((item) => item.id === expense.projectId);
            return '<div class="expense-row"><div><div class="expense-name">' + escapeHtml(expense.title) + '</div><div class="expense-detail">' + escapeHtml(project ? project.name : "") + " · " + escapeHtml(formatDate(expense.date)) + '</div></div><strong class="expense-amount">' + formatMoney(expense.amount) + '</strong><div class="expense-actions"><button class="text-button" type="button" data-edit-expense="' + escapeHtml(expense.id) + '">Modifier</button><button class="text-button danger" type="button" data-delete-expense="' + escapeHtml(expense.id) + '">Supprimer</button></div></div>';
          }).join("") + "</div>" : '<div class="empty-state">Vos dépenses apparaîtront ici après leur ajout.</div>') + "</section>";
      }

      function materialRow(material) {
        const project = data.projects.find((item) => item.id === material.projectId);
        if (!project) return "";
        return '<article class="material-row' + (material.purchased ? " material-purchased" : "") + '">' +
          '<input class="material-check" type="checkbox" data-toggle-material="' + escapeHtml(material.id) + '" aria-label="' + (material.purchased ? "Marquer comme à acheter : " : "Marquer comme acheté : ") + escapeHtml(material.name) + '" ' + (material.purchased ? "checked" : "") + ">" +
          '<div class="material-info"><p class="material-name">' + escapeHtml(material.name) + '</p><p class="material-project">' + escapeHtml(project.name) + "</p></div>" +
          '<div class="material-costs">' + formatQuantity(material.quantity) + " " + escapeHtml(material.unit) + " × " + formatMoney(material.unitPrice) + '<strong>' + formatMoney(materialCost(material)) + "</strong></div>" +
          '<div class="material-actions"><button class="text-button" type="button" data-edit-material="' + escapeHtml(material.id) + '">Modifier</button><button class="text-button danger" type="button" data-delete-material="' + escapeHtml(material.id) + '">Supprimer</button></div>' +
          "</article>";
      }

      function renderMaterials() {
        const projectOptions = '<option value="all">Tous les projets</option>' + data.projects.map((project) =>
          '<option value="' + escapeHtml(project.id) + '"' + (selectedMaterialProject === project.id ? " selected" : "") + ">" + escapeHtml(project.name) + "</option>"
        ).join("");
        const statusOptions = [
          ["all", "Tous les matériaux"],
          ["to-buy", "À acheter"],
          ["purchased", "Déjà achetés"]
        ].map(([value, label]) => '<option value="' + value + '"' + (selectedMaterialStatus === value ? " selected" : "") + ">" + label + "</option>").join("");
        const materials = data.materials.filter((material) => {
          const project = data.projects.find((item) => item.id === material.projectId);
          return project &&
            (selectedMaterialProject === "all" || selectedMaterialProject === project.id) &&
            (selectedMaterialStatus === "all" || (selectedMaterialStatus === "purchased" ? material.purchased : !material.purchased)) &&
            (material.name + " " + project.name).toLocaleLowerCase("fr").includes(searchTerm.toLocaleLowerCase("fr"));
        }).slice().sort((a, b) => Number(a.purchased) - Number(b.purchased));
        const estimatedTotal = materials.reduce((sum, material) => sum + materialCost(material), 0);
        const toBuy = materials.filter((material) => !material.purchased);
        const pendingEstimate = toBuy.reduce((sum, material) => sum + materialCost(material), 0);
        const emptyMessage = !data.projects.length
          ? "Créez un projet avant d'ajouter des matériaux."
          : !data.materials.length
            ? "Ajoutez les matériaux à prévoir pour vos travaux."
            : "Aucun matériau ne correspond à ces filtres.";
        return '<div class="section-heading materials-heading"><h2>' + materials.length + (materials.length > 1 ? " matériaux" : " matériau") + '</h2><div class="materials-controls">' +
          '<select class="filter-select" id="material-project-filter" aria-label="Filtrer les matériaux par projet">' + projectOptions + '</select>' +
          '<select class="filter-select" id="material-status-filter" aria-label="Filtrer les matériaux par état">' + statusOptions + '</select>' +
          '<button class="button small" type="button" data-action="new-material">' + icon("material") + "Ajouter</button></div></div>" +
          '<section class="budget-summary">' +
          '<article class="stat-card"><div class="stat-top"><span>Estimation affichée</span><span class="stat-icon">' + icon("material") + "</span></div><strong class=\"stat-value\">" + formatMoney(estimatedTotal) + '</strong><span class="stat-note">pour les matériaux filtrés</span></article>' +
          '<article class="stat-card"><div class="stat-top"><span>Reste à acheter</span><span class="stat-icon">' + icon("money") + "</span></div><strong class=\"stat-value\">" + formatMoney(pendingEstimate) + '</strong><span class="stat-note">estimation des articles à acheter</span></article>' +
          '<article class="stat-card"><div class="stat-top"><span>Articles à acheter</span><span class="stat-icon">' + icon("task") + "</span></div><strong class=\"stat-value\">" + toBuy.length + '</strong><span class="stat-note">' + materials.filter((material) => material.purchased).length + " déjà acheté(s)</span></article></section>" +
          '<p class="form-hint">Ces estimations restent séparées des dépenses réelles pour éviter de compter deux fois un achat.</p>' +
          (materials.length ? '<div class="material-list">' + materials.map(materialRow).join("") + "</div>" : '<div class="empty-state">' + emptyMessage + "</div>");
      }

      function renderPaintCalculator() {
        const roomOptions = '<option value="">Saisie manuelle</option>' + data.rooms.map((room) =>
          '<option value="' + escapeHtml(room.id) + '"' + (paintInputs.roomId === room.id ? " selected" : "") + ">" + escapeHtml(room.name) + "</option>"
        ).join("");
        return '<section class="calculator-layout"><div class="calculator-form-panel"><div class="section-heading"><h2>Paramètres du calcul</h2></div><div class="form-fields">' +
          '<div class="field"><label for="paint-room-select">Pièce (facultatif)</label><select id="paint-room-select">' + roomOptions + '</select><p class="field-note">Une pièce dessinée utilise son périmètre réel; sinon, l’estimation des murs suppose une pièce rectangulaire. Vous pouvez modifier la surface.</p></div>' +
          '<div class="field"><label for="paint-area">Surface totale à peindre (m²)</label><input id="paint-area" data-paint-input="area" type="number" min="0.01" max="1000000" step="0.01" value="' + escapeHtml(paintInputs.area) + '" placeholder="Ex. 42" inputmode="decimal"></div>' +
          '<div class="field"><label for="paint-openings">Surface des portes et fenêtres à retirer (m²)</label><input id="paint-openings" data-paint-input="openings" type="number" min="0" max="1000000" step="0.01" value="' + escapeHtml(paintInputs.openings) + '" inputmode="decimal"></div>' +
          '<div class="calculator-field-grid">' +
          '<div class="field"><label for="paint-coats">Nombre de couches</label><input id="paint-coats" data-paint-input="coats" type="number" min="1" max="10" step="1" value="' + escapeHtml(paintInputs.coats) + '"></div>' +
          '<div class="field"><label for="paint-coverage">Rendement (m²/L)</label><input id="paint-coverage" data-paint-input="coverage" type="number" min="1" max="30" step="0.5" value="' + escapeHtml(paintInputs.coverage) + '"></div>' +
          '<div class="field"><label for="paint-waste">Marge de sécurité (%)</label><input id="paint-waste" data-paint-input="waste" type="number" min="0" max="30" step="1" value="' + escapeHtml(paintInputs.waste) + '"></div>' +
          '<div class="field"><label for="paint-can-size">Contenance d’un pot</label><select id="paint-can-size" data-paint-input="canSize">' +
          [["1", "1 L"], ["2.5", "2,5 L"], ["5", "5 L"], ["10", "10 L"]].map(([value, label]) =>
            '<option value="' + value + '"' + (paintInputs.canSize === value ? " selected" : "") + ">" + label + "</option>"
          ).join("") + "</select></div></div></div></div>" +
          '<aside class="calculator-results" aria-live="polite"><p class="calculator-result-kicker">Estimation</p><h2>Votre quantité à prévoir</h2>' +
          '<p class="calculator-result-main" id="paint-liters">—</p><p class="calculator-result-label">de peinture estimée</p>' +
          '<div class="calculator-result-details"><div><span>Surface nette</span><strong id="paint-net-area">—</strong></div><div><span>Pots à acheter</span><strong id="paint-cans">—</strong></div><div><span>Volume acheté</span><strong id="paint-total-volume">—</strong></div></div>' +
          '<p class="calculator-result-message" id="paint-message">Saisissez une surface pour commencer le calcul.</p>' +
          '<p class="calculator-result-footnote">Calcul indicatif : surface nette × couches ÷ rendement, avec la marge choisie. Le rendement varie selon la peinture et le support.</p></aside></section>';
      }

      function updatePaintCalculator() {
        const area = Number(paintInputs.area);
        const openings = Number(paintInputs.openings);
        const coats = Number(paintInputs.coats);
        const coverage = Number(paintInputs.coverage);
        const waste = Number(paintInputs.waste);
        const canSize = Number(paintInputs.canSize);
        const isAreaValid = paintInputs.area !== "" && Number.isFinite(area) && area > 0 && area <= 1000000;
        const isOpeningsValid = paintInputs.openings === "" || (Number.isFinite(openings) && openings >= 0 && openings < area && openings <= 1000000);
        const areSettingsValid = paintInputs.coats !== "" && Number.isInteger(coats) && coats >= 1 && coats <= 10 &&
          paintInputs.coverage !== "" && Number.isFinite(coverage) && coverage >= 1 && coverage <= 30 &&
          Number.isFinite(waste) && waste >= 0 && waste <= 30 &&
          Number.isFinite(canSize) && canSize > 0;
        const message = document.getElementById("paint-message");
        if (!isAreaValid) {
          document.getElementById("paint-liters").textContent = "—";
          document.getElementById("paint-net-area").textContent = "—";
          document.getElementById("paint-cans").textContent = "—";
          document.getElementById("paint-total-volume").textContent = "—";
          const room = data.rooms.find((item) => item.id === paintInputs.roomId);
          message.textContent = room
            ? "Saisissez la surface à peindre ou renseignez longueur, largeur et hauteur dans la fiche de cette pièce."
            : "Sélectionnez une pièce mesurée ou saisissez la surface à peindre.";
          return;
        }
        if (!isOpeningsValid) {
          document.getElementById("paint-liters").textContent = "—";
          document.getElementById("paint-net-area").textContent = "—";
          document.getElementById("paint-cans").textContent = "—";
          document.getElementById("paint-total-volume").textContent = "—";
          message.textContent = "La surface des portes et fenêtres doit être positive ou nulle et inférieure à la surface à peindre.";
          return;
        }
        if (!areSettingsValid) {
          document.getElementById("paint-liters").textContent = "—";
          document.getElementById("paint-net-area").textContent = "—";
          document.getElementById("paint-cans").textContent = "—";
          document.getElementById("paint-total-volume").textContent = "—";
          message.textContent = "Vérifiez les couches (1 à 10), le rendement (1 à 30 m²/L) et la marge (0 à 30 %).";
          return;
        }
        const netArea = area - openings;
        const liters = netArea * coats / coverage * (1 + waste / 100);
        const cans = Math.ceil(liters / canSize);
        document.getElementById("paint-liters").textContent = formatQuantity(liters) + " L";
        document.getElementById("paint-net-area").textContent = formatQuantity(netArea) + " m²";
        document.getElementById("paint-cans").textContent = String(cans);
        document.getElementById("paint-total-volume").textContent = formatQuantity(cans * canSize) + " L";
        message.textContent = "Estimation avec " + coats + (coats > 1 ? " couches" : " couche") + " et " + waste + "% de marge.";
      }

      function calculatorRoomOptions(selectedRoomId) {
        return '<option value="">Saisie manuelle</option>' + data.rooms.map((room) =>
          '<option value="' + escapeHtml(room.id) + '"' + (selectedRoomId === room.id ? " selected" : "") + ">" + escapeHtml(room.name) + "</option>"
        ).join("");
      }

      function calculatorRoomGeometry(room) {
        if (!room) return null;
        if (Array.isArray(room.planPoints) && validFloorPlanPolygon(room.planPoints)) {
          const measurements = floorPlanMeasurements(room.planPoints);
          return {
            area: measurements.area,
            perimeter: measurements.perimeter,
            length: measurements.length,
            width: measurements.width,
            edgeLengths: room.planPoints.map((point, index) => {
              const next = room.planPoints[(index + 1) % room.planPoints.length];
              return Math.hypot(next.x - point.x, next.y - point.y);
            }),
            drawn: true
          };
        }
        const length = Number(room.length);
        const width = Number(room.width);
        if (!(length > 0) || !(width > 0)) return null;
        return {
          area: Number(room.surface) > 0 ? Number(room.surface) : length * width,
          perimeter: 2 * (length + width),
          length,
          width,
          edgeLengths: [length, width, length, width],
          drawn: false
        };
      }

      function roomAreaForCalculator(room, calculator) {
        const geometry = calculatorRoomGeometry(room);
        if (!geometry) return null;
        const height = Number(room.height);
        const floorArea = geometry.area;
        if (calculator === "floor") {
          return floorArea;
        }
        if (placoInputs.surfaceType === "ceiling") return floorArea;
        if (placoInputs.surfaceType === "walls") {
          return height > 0 ? geometry.perimeter * height : null;
        }
        return height > 0
          ? geometry.perimeter * height + floorArea
          : null;
      }

      function updateRoomCalculatedArea(calculator) {
        const inputs = calculator === "placo" ? placoInputs : floorInputs;
        const room = data.rooms.find((item) => item.id === inputs.roomId);
        if (calculator === "placo") {
          ["length", "width", "height"].forEach((dimension) => {
            inputs[dimension] = room && Number(room[dimension]) > 0 ? String(room[dimension]) : "";
            document.getElementById("placo-" + dimension).value = inputs[dimension];
          });
          inputs.area = "";
          document.getElementById("placo-area").value = "";
          return;
        }
        const area = roomAreaForCalculator(room, calculator);
        inputs.area = area === null ? "" : Number(area.toFixed(2)).toString();
        document.getElementById(calculator + "-area").value = inputs.area;
      }

      function renderPlacoCalculator() {
        const priceField = (idName, label, value) =>
          '<div class="field"><label for="placo-' + idName + '">' + label + '</label><input id="placo-' + idName + '" data-calculator-input="placo" data-input-name="' + idName + '" type="number" min="0" max="1000000" step="0.01" value="' + escapeHtml(value) + '" inputmode="decimal"></div>';
        const savedCalculations = (data.placoCalculations || []).slice().sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
        const history = savedCalculations.length
          ? '<div class="placo-saved-list">' + savedCalculations.map((calculation) => {
            const project = data.projects.find((item) => item.id === calculation.projectId);
            if (!project || !calculation.results) return "";
            const result = calculation.results;
            return '<article class="placo-saved-row"><div><strong>' + escapeHtml(calculation.name) + '</strong><p>' + escapeHtml(project.name) + ' · ' + escapeHtml(formatDate(String(calculation.createdAt || "").slice(0, 10))) + '</p><p>' + escapeHtml(formatQuantity(result.netArea)) + ' m² · ' + escapeHtml(String(result.boards)) + ' plaques · ' + escapeHtml(formatMoney(result.totalCost)) + '</p></div><button class="text-button danger" type="button" data-delete-placo-calculation="' + escapeHtml(calculation.id) + '">Supprimer</button></article>';
          }).join("") + "</div>"
          : '<div class="empty-state">Les calculs enregistrés dans un projet apparaîtront ici.</div>';
        return '<section class="calculator-layout"><div class="calculator-form-panel"><div class="section-heading"><h2>Mesures et configuration</h2></div><div class="form-fields">' +
          '<div class="field"><label for="placo-room-select">Préremplir depuis une pièce (facultatif)</label><select id="placo-room-select" data-calculator-room="placo">' + calculatorRoomOptions(placoInputs.roomId) + '</select></div>' +
          '<div class="field"><label for="placo-surface-type">Zone à plaquer</label><select id="placo-surface-type" data-placo-surface-type><option value="walls"' + (placoInputs.surfaceType === "walls" ? " selected" : "") + '>Murs</option><option value="ceiling"' + (placoInputs.surfaceType === "ceiling" ? " selected" : "") + '>Plafond</option><option value="walls-ceiling"' + (placoInputs.surfaceType === "walls-ceiling" ? " selected" : "") + '>Murs et plafond</option></select></div>' +
          '<div class="calculator-field-grid">' +
          '<div class="field"><label for="placo-length">Longueur (m)</label><input id="placo-length" data-calculator-input="placo" data-input-name="length" type="number" min="0.1" max="1000" step="0.01" value="' + escapeHtml(placoInputs.length) + '" placeholder="Ex. 5" inputmode="decimal"></div>' +
          '<div class="field"><label for="placo-width">Largeur (m)</label><input id="placo-width" data-calculator-input="placo" data-input-name="width" type="number" min="0.1" max="1000" step="0.01" value="' + escapeHtml(placoInputs.width) + '" placeholder="Ex. 4" inputmode="decimal"></div>' +
          '<div class="field"><label for="placo-height">Hauteur (m)</label><input id="placo-height" data-calculator-input="placo" data-input-name="height" type="number" min="0.1" max="1000" step="0.01" value="' + escapeHtml(placoInputs.height) + '" placeholder="Ex. 2,5" inputmode="decimal"></div>' +
          '<div class="field" id="placo-opening-field"><label for="placo-openings">Portes et fenêtres à déduire (m²)</label><input id="placo-openings" data-calculator-input="placo" data-input-name="openings" type="number" min="0" max="1000000" step="0.01" value="' + escapeHtml(placoInputs.openings) + '" inputmode="decimal"></div>' +
          '</div>' +
          '<div class="field"><label for="placo-area">Ajustement de surface (m², facultatif)</label><input id="placo-area" data-calculator-input="placo" data-input-name="area" type="number" min="0.01" max="1000000" step="0.01" value="' + escapeHtml(placoInputs.area) + '" placeholder="Laissez vide pour calculer depuis la pièce ou les dimensions" inputmode="decimal"><p class="field-note">Une pièce dessinée utilise son contour réel; sans plan, la saisie manuelle suppose une pièce rectangulaire.</p></div>' +
          '<div class="calculator-field-grid">' +
          '<div class="field"><label for="placo-board-type">Type de plaque</label><select id="placo-board-type" data-calculator-input="placo" data-input-name="boardType">' +
          [["standard", "Standard (BA13)"], ["hydrofuge", "Hydrofuge"], ["phonique", "Phonique"], ["fire", "Coupe-feu"], ["hard", "Haute dureté"]].map(([value, label]) =>
            '<option value="' + value + '"' + (placoInputs.boardType === value ? " selected" : "") + ">" + label + "</option>"
          ).join("") + '</select></div>' +
          '<div class="field"><label for="placo-board-area">Format de plaque</label><select id="placo-board-area" data-calculator-input="placo" data-input-name="boardArea">' +
          [["3", "2,50 × 1,20 m (3 m²)"], ["3.12", "2,60 × 1,20 m (3,12 m²)"], ["3.6", "3,00 × 1,20 m (3,6 m²)"]].map(([value, label]) =>
            '<option value="' + value + '"' + (placoInputs.boardArea === value ? " selected" : "") + ">" + label + "</option>"
          ).join("") + '</select></div>' +
          '<div class="field"><label for="placo-spacing">Entraxe des montants</label><select id="placo-spacing" data-calculator-input="placo" data-input-name="spacing"><option value="0.4"' + (placoInputs.spacing === "0.4" ? " selected" : "") + '>40 cm</option><option value="0.6"' + (placoInputs.spacing === "0.6" ? " selected" : "") + '>60 cm</option></select></div>' +
          '<div class="field"><label for="placo-layers">Nombre de couches</label><select id="placo-layers" data-calculator-input="placo" data-input-name="layers"><option value="1"' + (placoInputs.layers === "1" ? " selected" : "") + '>1 couche</option><option value="2"' + (placoInputs.layers === "2" ? " selected" : "") + '>2 couches</option><option value="3"' + (placoInputs.layers === "3" ? " selected" : "") + '>3 couches</option></select></div>' +
          '<div class="field"><label for="placo-waste">Marge de découpe (%)</label><input id="placo-waste" data-calculator-input="placo" data-input-name="waste" type="number" min="0" max="30" step="1" value="' + escapeHtml(placoInputs.waste) + '"></div>' +
          '<div class="field"><label for="placo-rail-length">Longueur d’un rail (m)</label><select id="placo-rail-length" data-calculator-input="placo" data-input-name="railLength"><option value="3"' + (placoInputs.railLength === "3" ? " selected" : "") + '>3 m</option><option value="4"' + (placoInputs.railLength === "4" ? " selected" : "") + '>4 m</option></select></div>' +
          '</div>' +
          '<h3 class="placo-subheading">Prix indicatifs à ajuster</h3><div class="calculator-field-grid">' +
          priceField("boardPrice", "Prix par plaque (€)", placoInputs.boardPrice) +
          priceField("railPrice", "Prix par rail (€)", placoInputs.railPrice) +
          priceField("studPrice", "Prix par montant (€)", placoInputs.studPrice) +
          priceField("screwPackPrice", "Prix par boîte de 500 vis (€)", placoInputs.screwPackPrice) +
          priceField("tapeRollPrice", "Prix par rouleau de bande 150 m (€)", placoInputs.tapeRollPrice) +
          priceField("compoundBagPrice", "Prix par sac d’enduit 25 kg (€)", placoInputs.compoundBagPrice) +
          '</div></div></div><aside class="calculator-results" aria-live="polite"><p class="calculator-result-kicker">Estimation professionnelle</p><h2>Matériel à prévoir</h2>' +
          '<p class="calculator-result-main" id="placo-count">—</p><p class="calculator-result-label">plaques de plâtre</p>' +
          '<div class="calculator-result-details placo-result-details"><div><span>Surface totale nette</span><strong id="placo-net-area">—</strong></div><div><span>Rails (' + escapeHtml(placoInputs.railLength) + ' m)</span><strong id="placo-rail-count">—</strong></div><div><span>Montants / profilés</span><strong id="placo-stud-count">—</strong></div><div><span>Vis à prévoir</span><strong id="placo-screw-count">—</strong></div><div><span>Bande à joint (rouleaux de 150 m)</span><strong id="placo-tape-count">—</strong></div><div><span>Enduit (sacs de 25 kg)</span><strong id="placo-compound-count">—</strong></div></div>' +
          '<div class="placo-total-cost"><span>Coût matériel estimé</span><strong id="placo-total-cost">—</strong></div>' +
          '<label class="field placo-project-select" for="placo-project-select">Enregistrer dans le projet<select id="placo-project-select">' + data.projects.map((project) => '<option value="' + escapeHtml(project.id) + '">' + escapeHtml(project.name) + '</option>').join("") + '</select></label>' +
          '<button class="button small placo-save-button" type="button" data-save-placo-calculation' + (!data.projects.length ? " disabled" : "") + '>Enregistrer ce calcul</button>' +
          '<p class="calculator-result-message" id="placo-message">Saisissez longueur, largeur et hauteur pour commencer.</p>' +
          '<p class="calculator-result-footnote">Estimation indicative : rails hauts/bas et de rive, montants selon l’entraxe, 20 vis/m² pour les murs et 25 vis/m² au plafond, 0,9 m de bande/m² et 0,35 kg d’enduit/m². Hors ouvertures renforcées, isolation, accessoires, pertes de calepinage et pose. Vérifiez les règles du fabricant et la configuration réelle du chantier.</p></aside></section>' +
          '<section class="section-spaced"><div class="section-heading"><h2>Calculs enregistrés</h2></div>' + history + '</section>';
      }

      function updatePlacoCalculator() {
        const roundUp = (value) => Math.ceil(value - Math.abs(value) * Number.EPSILON * 4);
        const length = Number(placoInputs.length);
        const width = Number(placoInputs.width);
        const height = Number(placoInputs.height);
        const dimensionsValid = [length, width, height].every((value) => Number.isFinite(value) && value > 0 && value <= 1000);
        const validSurfaceType = ["walls", "ceiling", "walls-ceiling"].includes(placoInputs.surfaceType);
        const selectedRoom = data.rooms.find((room) => room.id === placoInputs.roomId);
        const geometry = calculatorRoomGeometry(selectedRoom);
        const perimeter = geometry ? geometry.perimeter : 2 * (length + width);
        const floorArea = geometry ? geometry.area : length * width;
        const wallArea = placoInputs.surfaceType === "ceiling" ? 0 : perimeter * height;
        const ceilingArea = placoInputs.surfaceType === "walls" ? 0 : floorArea;
        const overrideValid = placoInputs.area === "" ||
          (Number.isFinite(Number(placoInputs.area)) && Number(placoInputs.area) > 0 && Number(placoInputs.area) <= 1000000);
        const calculatedArea = placoInputs.area !== "" ? Number(placoInputs.area) : wallArea + ceilingArea;
        const area = calculatedArea;
        const openings = Number(placoInputs.openings);
        const effectiveOpenings = placoInputs.surfaceType === "ceiling" ? 0 : openings;
        const layers = Number(placoInputs.layers);
        const boardArea = Number(placoInputs.boardArea);
        const spacing = Number(placoInputs.spacing);
        const waste = Number(placoInputs.waste);
        const prices = ["boardPrice", "railPrice", "studPrice", "screwPackPrice", "tapeRollPrice", "compoundBagPrice"]
          .map((key) => Number(placoInputs[key]));
        const validArea = dimensionsValid && validSurfaceType && overrideValid && Number.isFinite(area) && area > 0 && area <= 1000000;
        const validOpenings = placoInputs.surfaceType === "ceiling" ||
          (Number.isFinite(openings) && openings >= 0 && openings < area && openings < wallArea && openings <= 1000000);
        const validSettings = ["standard", "hydrofuge", "phonique", "fire", "hard"].includes(placoInputs.boardType) &&
          Number.isInteger(layers) && layers >= 1 && layers <= 3 &&
          [3, 3.12, 3.6].includes(boardArea) && [0.4, 0.6].includes(spacing) &&
          [3, 4].includes(Number(placoInputs.railLength)) && Number.isFinite(waste) && waste >= 0 && waste <= 30 &&
          prices.every((price, index) => placoInputs[["boardPrice", "railPrice", "studPrice", "screwPackPrice", "tapeRollPrice", "compoundBagPrice"][index]] !== "" &&
            Number.isFinite(price) && price >= 0 && price <= 1000000);
        const message = document.getElementById("placo-message");
        document.getElementById("placo-opening-field").hidden = placoInputs.surfaceType === "ceiling";
        const clearResults = () => {
          document.getElementById("placo-count").textContent = "—";
          document.getElementById("placo-net-area").textContent = "—";
          ["rail-count", "stud-count", "screw-count", "tape-count", "compound-count", "total-cost"]
            .forEach((suffix) => { document.getElementById("placo-" + suffix).textContent = "—"; });
          document.querySelector("[data-save-placo-calculation]").disabled = true;
        };
        if (!validArea) {
          clearResults();
          message.textContent = "Saisissez une longueur, une largeur et une hauteur valides (de 0,1 à 1 000 m).";
          return;
        }
        if (!validOpenings) {
          clearResults();
          message.textContent = "La surface des ouvertures doit être positive ou nulle et inférieure à la surface à plaquer.";
          return;
        }
        if (!validSettings) {
          clearResults();
          message.textContent = "Vérifiez le type de plaque, les prix, le nombre de couches, l’entraxe ou la marge de découpe.";
          return;
        }
        document.getElementById("placo-opening-field").hidden = placoInputs.surfaceType === "ceiling";
        const netArea = area - effectiveOpenings;
        const count = roundUp(netArea * layers * (1 + waste / 100) / boardArea);
        const wallRails = placoInputs.surfaceType === "ceiling" ? 0 : perimeter * 2;
        const ceilingRails = placoInputs.surfaceType === "walls" ? 0 : perimeter;
        const railCount = roundUp((wallRails + ceilingRails) * (1 + waste / 100) / Number(placoInputs.railLength));
        const wallStuds = placoInputs.surfaceType === "ceiling" ? 0 : geometry
          ? geometry.edgeLengths.reduce((count, edgeLength) => count + Math.ceil(edgeLength / spacing), 0)
          : 2 * Math.ceil(length / spacing) + 2 * Math.ceil(width / spacing);
        const ceilingProfiles = placoInputs.surfaceType === "walls" ? 0 : Math.ceil((geometry ? geometry.width : width) / spacing) + 1;
        const studCount = roundUp((wallStuds + ceilingProfiles) * (1 + waste / 100));
        const adjustedWallArea = placoInputs.surfaceType === "ceiling" ? 0 : Math.max(0, wallArea - effectiveOpenings);
        const measuredNetArea = adjustedWallArea + ceilingArea;
        const scaleFactor = measuredNetArea > 0 ? netArea / measuredNetArea : 1;
        const screwCount = roundUp((adjustedWallArea * 20 + ceilingArea * 25) * scaleFactor * layers * (1 + waste / 100));
        const tapeRolls = roundUp(netArea * 0.9 * (1 + waste / 100) / 150);
        const compoundKg = netArea * 0.35 * (1 + waste / 100);
        const compoundBags = roundUp(compoundKg / 25);
        const costs = [
          count * Number(placoInputs.boardPrice),
          railCount * Number(placoInputs.railPrice),
          studCount * Number(placoInputs.studPrice),
          roundUp(screwCount / 500) * Number(placoInputs.screwPackPrice),
          tapeRolls * Number(placoInputs.tapeRollPrice),
          compoundBags * Number(placoInputs.compoundBagPrice)
        ];
        const totalCost = costs.reduce((sum, cost) => sum + cost, 0);
        document.getElementById("placo-count").textContent = String(count);
        document.getElementById("placo-net-area").textContent = formatQuantity(netArea) + " m²";
        document.getElementById("placo-rail-count").textContent = railCount + " rails";
        document.getElementById("placo-stud-count").textContent = String(studCount);
        document.getElementById("placo-screw-count").textContent = formatQuantity(screwCount) + " · " + roundUp(screwCount / 500) + " boîtes";
        document.getElementById("placo-tape-count").textContent = String(tapeRolls);
        document.getElementById("placo-compound-count").textContent = compoundBags + (compoundBags > 1 ? " sacs" : " sac") + " · " + formatQuantity(compoundKg) + " kg";
        document.getElementById("placo-total-cost").textContent = formatMoney(totalCost);
        document.querySelector("[data-save-placo-calculation]").disabled = !data.projects.length;
        message.textContent = count + (count > 1 ? " plaques" : " plaque") + " avec " + waste + "% de marge pour " + layers + (layers > 1 ? " couches." : " couche.");
        return {
          surface: area, netArea, boards: count, rails: railCount, studs: studCount,
          screws: screwCount, tapeRolls, compoundBags, totalCost
        };
      }

      function renderFloorCalculator() {
        return '<section class="calculator-layout"><div class="calculator-form-panel"><div class="section-heading"><h2>Paramètres du calcul</h2></div><div class="form-fields">' +
          '<div class="field"><label for="floor-room-select">Pièce (facultatif)</label><select id="floor-room-select" data-calculator-room="floor">' + calculatorRoomOptions(floorInputs.roomId) + '</select><p class="field-note">La surface renseignée dans la pièce est utilisée en priorité; sinon, longueur × largeur. Vous pouvez la modifier.</p></div>' +
          '<div class="field"><label for="floor-area">Surface de sol à couvrir (m²)</label><input id="floor-area" data-calculator-input="floor" data-input-name="area" type="number" min="0.01" max="1000000" step="0.01" value="' + escapeHtml(floorInputs.area) + '" placeholder="Ex. 20" inputmode="decimal"></div>' +
          '<div class="calculator-field-grid">' +
          '<div class="field"><label for="floor-pack-coverage">Surface couverte par paquet (m²)</label><input id="floor-pack-coverage" data-calculator-input="floor" data-input-name="packCoverage" type="number" min="0.01" max="1000" step="0.01" value="' + escapeHtml(floorInputs.packCoverage) + '" inputmode="decimal"><p class="field-note">Vérifiez la valeur sur l’emballage.</p></div>' +
          '<div class="field"><label for="floor-waste">Marge de découpe (%)</label><input id="floor-waste" data-calculator-input="floor" data-input-name="waste" type="number" min="0" max="30" step="1" value="' + escapeHtml(floorInputs.waste) + '"></div>' +
          '</div></div></div><aside class="calculator-results" aria-live="polite"><p class="calculator-result-kicker">Estimation</p><h2>Matériel à prévoir</h2>' +
          '<p class="calculator-result-main" id="floor-count">—</p><p class="calculator-result-label">paquets de revêtement</p>' +
          '<div class="calculator-result-details"><div><span>Surface à couvrir, marge comprise</span><strong id="floor-required-area">—</strong></div><div><span>Surface achetée</span><strong id="floor-purchased-area">—</strong></div><div><span>Reste estimé</span><strong id="floor-surplus">—</strong></div></div>' +
          '<p class="calculator-result-message" id="floor-message">Saisissez une surface pour commencer le calcul.</p>' +
          '<p class="calculator-result-footnote">Calcul indicatif selon la surface par paquet et la marge de découpe. La quantité réelle dépend du motif de pose et de la géométrie de la pièce.</p></aside></section>';
      }

      function updateFloorCalculator() {
        const area = Number(floorInputs.area);
        const packCoverage = Number(floorInputs.packCoverage);
        const waste = Number(floorInputs.waste);
        const validArea = floorInputs.area !== "" && Number.isFinite(area) && area > 0 && area <= 1000000;
        const validSettings = floorInputs.packCoverage !== "" && Number.isFinite(packCoverage) && packCoverage > 0 && packCoverage <= 1000 &&
          Number.isFinite(waste) && waste >= 0 && waste <= 30;
        const message = document.getElementById("floor-message");
        const clearResults = () => {
          document.getElementById("floor-count").textContent = "—";
          document.getElementById("floor-required-area").textContent = "—";
          document.getElementById("floor-purchased-area").textContent = "—";
          document.getElementById("floor-surplus").textContent = "—";
        };
        if (!validArea) {
          clearResults();
          message.textContent = "Sélectionnez une pièce mesurée ou saisissez la surface de sol à couvrir.";
          return;
        }
        if (!validSettings) {
          clearResults();
          message.textContent = "Vérifiez la surface par paquet (supérieure à 0) et la marge (0 à 30 %).";
          return;
        }
        const requiredArea = area * (1 + waste / 100);
        const count = Math.ceil(requiredArea / packCoverage);
        const purchasedArea = count * packCoverage;
        document.getElementById("floor-count").textContent = String(count);
        document.getElementById("floor-required-area").textContent = formatQuantity(requiredArea) + " m²";
        document.getElementById("floor-purchased-area").textContent = formatQuantity(purchasedArea) + " m²";
        document.getElementById("floor-surplus").textContent = formatQuantity(purchasedArea - area) + " m²";
        message.textContent = count + (count > 1 ? " paquets" : " paquet") + " avec " + waste + "% de marge.";
      }

      function renderRenovationCalculator() {
        const plans = data.floorPlans || [];
        if (!plans.some((plan) => plan.id === selectedRenovationPlanId)) {
          selectedRenovationPlanId = plans.length ? plans[0].id : "";
        }
        const plan = plans.find((item) => item.id === selectedRenovationPlanId);
        const planRooms = plan
          ? data.rooms.filter((room) => room.floorPlanId === plan.id && Array.isArray(room.planPoints) && room.planPoints.length >= 3)
          : [];
        const settingField = (key, label, min, max, step, suffix) =>
          '<div class="field"><label for="renovation-' + key + '">' + label + '</label><div class="renovation-input-unit"><input id="renovation-' + key +
          '" data-renovation-input="' + key + '" type="number" min="' + min + '" max="' + max + '" step="' + step +
          '" value="' + escapeHtml(renovationInputs[key]) + '" inputmode="decimal">' +
          (suffix ? '<span>' + suffix + '</span>' : "") + '</div></div>';
        const toggleField = (key, label) =>
          '<label class="renovation-toggle"><input type="checkbox" data-renovation-input="' + key + '"' +
          (renovationInputs[key] === "true" ? " checked" : "") + '><span>' + label + '</span></label>';
        const optionField = (key, label, options) =>
          '<div class="field"><label for="renovation-' + key + '">' + label + '</label><select id="renovation-' + key +
          '" data-renovation-input="' + key + '">' + options.map(([value, name]) =>
            '<option value="' + value + '"' + (renovationInputs[key] === value ? " selected" : "") + '>' + name + '</option>'
          ).join("") + '</select></div>';
        const roomCards = planRooms.map((room) => {
          const measurements = floorPlanMeasurements(room.planPoints);
          const height = room.height != null ? String(room.height) : renovationInputs.defaultHeight;
          const openings = Number(room.openingsArea) || 0;
          return '<article class="renovation-room-card"><div class="renovation-room-top"><strong>' + escapeHtml(room.name) +
            '</strong><span>' + formatQuantity(measurements.area) + ' m² · périmètre ' + formatQuantity(measurements.perimeter) + ' m</span></div>' +
            '<div class="calculator-field-grid"><div class="field"><label for="renovation-height-' + escapeHtml(room.id) + '">Hauteur (m)</label>' +
            '<input id="renovation-height-' + escapeHtml(room.id) + '" data-renovation-room-height="' + escapeHtml(room.id) +
            '" type="number" min="0.1" max="10" step="0.01" value="' + escapeHtml(height) + '" inputmode="decimal"></div>' +
            '<div class="field"><label for="renovation-openings-' + escapeHtml(room.id) + '">Ouvertures (m²)</label>' +
            '<input id="renovation-openings-' + escapeHtml(room.id) + '" data-renovation-room-openings="' + escapeHtml(room.id) +
            '" type="number" min="0" max="1000" step="0.01" value="' + escapeHtml(openings) + '" inputmode="decimal"></div></div></article>';
        }).join("");
        const planOptions = plans.map((item) => '<option value="' + escapeHtml(item.id) + '"' +
          (item.id === selectedRenovationPlanId ? " selected" : "") + '>' + escapeHtml(item.name) + '</option>').join("");
        return '<section class="calculator-layout renovation-layout"><div class="calculator-form-panel">' +
          '<div class="section-heading"><h2>Plan et dimensions</h2></div>' +
          (plans.length
            ? '<div class="field"><label for="renovation-plan-select">Plan à quantifier</label><select id="renovation-plan-select">' + planOptions + '</select></div>'
            : '<div class="empty-state">Créez un plan et ajoutez des pièces dans « Plan maison » pour commencer.</div>') +
          (planRooms.length
            ? '<p class="field-note">Les dimensions proviennent du plan étalonné. La hauteur et la surface des ouvertures peuvent être ajustées pièce par pièce.</p>' +
              '<div class="renovation-rooms-grid">' + roomCards + '</div>'
            : plan ? '<div class="empty-state">Ce plan ne contient aucune pièce. Ajoutez-en une dans « Plan maison ».</div>' : "") +
          '<section class="renovation-settings"><h2>Paramètres matériaux</h2>' +
          '<div class="renovation-category"><h3>Peinture</h3>' +
          '<div class="calculator-field-grid">' + settingField("defaultHeight", "Hauteur par défaut (m)", "0.1", "10", "0.01", "m") +
          settingField("paintCoats", "Couches", "1", "5", "1", "") +
          settingField("paintCoverage", "Rendement", "1", "30", "0.5", "m²/L") +
          settingField("paintCanSize", "Contenance du pot", "0.1", "20", "0.1", "L") +
          settingField("paintWaste", "Marge peinture", "0", "30", "1", "%") +
          settingField("paintCanPrice", "Prix par pot", "0", "10000", "0.5", "€") + '</div>' +
          toggleField("paintCeiling", "Inclure les plafonds") + '</div>' +
          '<div class="renovation-category"><h3>Placo</h3><div class="calculator-field-grid">' +
          optionField("placoBoardArea", "Surface par plaque", [["3", "3 m²"], ["3.12", "3,12 m²"], ["3.6", "3,6 m²"]]) +
          optionField("placoSpacing", "Entraxe montants", [["0.4", "40 cm"], ["0.6", "60 cm"]]) +
          optionField("placoRailLength", "Longueur d’un rail", [["3", "3 m"], ["4", "4 m"]]) +
          settingField("placoWaste", "Marge placo", "0", "30", "1", "%") +
          settingField("placoBoardPrice", "Prix plaque", "0", "10000", "0.5", "€") +
          settingField("placoRailPrice", "Prix rail", "0", "10000", "0.5", "€") +
          settingField("placoStudPrice", "Prix montant", "0", "10000", "0.5", "€") +
          settingField("placoScrewPackPrice", "Boîte de 500 vis", "0", "10000", "0.5", "€") +
          settingField("placoTapePrice", "Rouleau bande 150 m", "0", "10000", "0.5", "€") +
          settingField("placoCompoundPrice", "Sac enduit 25 kg", "0", "10000", "0.5", "€") + '</div>' +
          toggleField("placoCeiling", "Inclure les plafonds") + '</div>' +
          '<div class="renovation-category"><h3>Isolation</h3><div class="calculator-field-grid">' +
          settingField("insulationCoverage", "Surface par paquet", "0.1", "100", "0.1", "m²") +
          settingField("insulationWaste", "Marge isolation", "0", "30", "1", "%") +
          settingField("insulationPackPrice", "Prix par paquet", "0", "10000", "0.5", "€") + '</div>' +
          toggleField("insulationCeiling", "Inclure les plafonds") + '</div>' +
          '<div class="renovation-category"><h3>Sol et plinthes</h3><div class="calculator-field-grid">' +
          settingField("floorPackCoverage", "Surface par paquet de sol", "0.1", "1000", "0.1", "m²") +
          settingField("floorWaste", "Marge sol", "0", "30", "1", "%") +
          settingField("floorPackPrice", "Prix par paquet de sol", "0", "10000", "0.5", "€") +
          settingField("skirtingLength", "Longueur par paquet de plinthes", "0.5", "10", "0.1", "m") +
          settingField("skirtingWaste", "Marge plinthes", "0", "30", "1", "%") +
          settingField("skirtingPackPrice", "Prix par paquet de plinthes", "0", "10000", "0.5", "€") + '</div></div>' +
          '<div class="renovation-category"><h3>Électricité et plomberie</h3><div class="calculator-field-grid">' +
          settingField("electricalCablePrice", "Câble électrique au mètre", "0", "10000", "0.1", "€") +
          settingField("electricalConduitPrice", "Gaine au mètre", "0", "10000", "0.1", "€") +
          settingField("plumbingPipePrice", "Tuyau plomberie au mètre", "0", "10000", "0.1", "€") +
          settingField("plumbingWaste", "Marge tuyauterie", "0", "50", "1", "%") + '</div></div>' +
          '<p class="field-note">Les prix préremplis sont indicatifs : ajustez-les selon vos devis et les produits choisis.</p></section></div>' +
          '<aside class="calculator-results renovation-results" aria-live="polite"><p class="calculator-result-kicker">Liste d’achat</p>' +
          '<h2>Quantitatif du plan</h2><p class="calculator-result-main" id="renovation-total">—</p>' +
          '<p class="calculator-result-label">coût estimé des fournitures chiffrées</p>' +
          '<div class="renovation-category-summary" id="renovation-category-summary"></div>' +
          '<p class="calculator-result-message" id="renovation-message">Sélectionnez un plan avec des pièces pour calculer.</p>' +
          '<div class="renovation-shopping-list" id="renovation-shopping-list"></div>' +
          '<button class="button small floorplan-wide-button" type="button" data-export-renovation-list disabled>Exporter la liste CSV</button>' +
          '<p class="calculator-result-footnote">Estimations indicatives. Les ouvertures sont déduites des murs, les plafonds sont inclus selon vos options. Les quantités d’électricité et de plomberie ne remplacent pas un dimensionnement professionnel.</p></aside></section>';
      }

      function readRenovationRoomMeasurements(planRooms) {
        return planRooms.map((room) => {
          const heightField = Array.from(document.querySelectorAll("[data-renovation-room-height]"))
            .find((field) => field.dataset.renovationRoomHeight === room.id);
          const openingsField = Array.from(document.querySelectorAll("[data-renovation-room-openings]"))
            .find((field) => field.dataset.renovationRoomOpenings === room.id);
          return {
            room,
            height: heightField ? Number(heightField.value) : Number(room.height || renovationInputs.defaultHeight),
            openingsArea: openingsField ? Number(openingsField.value) : Number(room.openingsArea) || 0
          };
        });
      }

      function buildRenovationShoppingList(planRooms) {
        const plan = planRooms.length
          ? data.floorPlans.find((item) => item.id === planRooms[0].floorPlanId)
          : null;
        const electricalMethod = plan && ["trace", "equipment", "room"].includes(plan.electricalMethod)
          ? plan.electricalMethod
          : "trace";
        const settings = Object.keys(renovationInputs).reduce((values, key) => {
          values[key] = renovationInputs[key] === "true" || renovationInputs[key] === "false"
            ? renovationInputs[key] === "true"
            : Number(renovationInputs[key]);
          return values;
        }, {});
        const numericSettings = Object.keys(settings).filter((key) => typeof settings[key] === "number");
        const settingsValid = numericSettings.every((key) => renovationInputs[key] !== "" &&
          Number.isFinite(settings[key]) && settings[key] >= 0);
        if (!planRooms.length) return { error: "Sélectionnez un plan qui contient des pièces.", rows: [], totalCost: 0 };
        if (!settingsValid || settings.defaultHeight < 0.1 || settings.defaultHeight > 10 ||
          !Number.isInteger(settings.paintCoats) || settings.paintCoats < 1 || settings.paintCoats > 5 ||
        settings.paintCoverage < 1 || settings.paintCoverage > 30 || settings.paintCanSize < 0.1 ||
        settings.paintCanSize > 20 ||
          settings.paintWaste > 30 || settings.paintCanPrice > 10000 ||
          ![3, 3.12, 3.6].includes(settings.placoBoardArea) || ![0.4, 0.6].includes(settings.placoSpacing) ||
          ![3, 4].includes(settings.placoRailLength) || settings.placoWaste > 30 ||
          settings.insulationCoverage < 0.1 || settings.insulationCoverage > 100 || settings.insulationWaste > 30 ||
          settings.floorPackCoverage < 0.1 || settings.floorPackCoverage > 1000 || settings.floorWaste > 30 ||
          settings.skirtingLength < 0.5 || settings.skirtingLength > 10 || settings.skirtingWaste > 30 ||
          settings.plumbingWaste > 50 ||
          ["placoBoardPrice", "placoRailPrice", "placoStudPrice", "placoScrewPackPrice", "placoTapePrice",
            "placoCompoundPrice", "insulationPackPrice", "floorPackPrice", "skirtingPackPrice",
            "electricalCablePrice", "electricalConduitPrice", "plumbingPipePrice"]
            .some((key) => settings[key] > 10000)) {
          return { error: "Vérifiez les paramètres : valeurs positives, marges de 0 à 30 % (tuyauterie 0 à 50 %), hauteur de 0,1 à 10 m.", rows: [], totalCost: 0 };
        }
        const roomData = readRenovationRoomMeasurements(planRooms);
        const rooms = roomData.map(({ room, height, openingsArea }) => {
          if (!Number.isFinite(height) || height < 0.1 || height > 10 ||
            !Number.isFinite(openingsArea) || openingsArea < 0 || openingsArea > 1000) {
            return { error: "Vérifiez la hauteur et la surface des ouvertures pour " + room.name + "." };
          }
          const measurements = floorPlanMeasurements(room.planPoints);
          const wallArea = measurements.perimeter * height;
          if (openingsArea >= wallArea) {
            return { error: "La surface des ouvertures doit rester inférieure à la surface des murs pour " + room.name + "." };
          }
          return {
            room,
            height,
            area: measurements.area,
            perimeter: measurements.perimeter,
            wallArea: wallArea - openingsArea,
            ceilingArea: measurements.area,
            edgeLengths: room.planPoints.map((point, index) => {
              const next = room.planPoints[(index + 1) % room.planPoints.length];
              return Math.hypot(next.x - point.x, next.y - point.y);
            }),
            points: room.planPoints
          };
        });
        const invalidRoom = rooms.find((item) => item.error);
        if (invalidRoom) return { error: invalidRoom.error, rows: [], totalCost: 0 };
        const totals = {
          wallArea: 0, floorArea: 0, perimeter: 0, ceilingArea: 0,
          electricalCounts: { outlet: 0, switch: 0, light: 0, rj45: 0, junction: 0 },
          enclosureBoxes: 0, dclBoxes: 0,
          cableLength: 0, conduitLength: 0, plumbingCounts: {}, plumbingPipeLength: 0
        };
        rooms.forEach((roomData) => {
          totals.wallArea += roomData.wallArea;
          totals.floorArea += roomData.area;
          totals.perimeter += roomData.perimeter;
          const electrical = electricalRoomMetrics(roomData.room, electricalMethod);
          Object.keys(electrical.counts).forEach((type) => { totals.electricalCounts[type] += electrical.counts[type]; });
          totals.enclosureBoxes += electrical.enclosureBoxes;
          totals.dclBoxes += electrical.dclBoxes;
          totals.cableLength += electrical.cableLength;
          totals.conduitLength += electrical.conduitLength;
          (roomData.room.plumbingItems || []).forEach((item) => {
            const type = PLUMBING_TYPES[item.type];
            if (!type) return;
            totals.plumbingCounts[item.type] = (totals.plumbingCounts[item.type] || 0) + 1;
            totals.plumbingPipeLength += type.pipeLength;
          });
        });
        const margin = (quantity, waste) => quantity * (1 + waste / 100);
        const roundUp = (quantity) => quantity > 0 ? Math.ceil(quantity - 1e-10) : 0;
        const rows = [];
        const addRow = (category, item, quantity, unit, unitPrice, note) => {
          if (!(quantity > 0)) return;
          const cost = Number.isFinite(unitPrice) ? quantity * unitPrice : null;
          rows.push({ room: "Toutes les pièces", category, item, quantity, unit, unitPrice, cost, note });
        };
        const paintArea = totals.wallArea + (settings.paintCeiling ? totals.ceilingArea : 0);
        const paintLiters = margin(paintArea * settings.paintCoats / settings.paintCoverage, settings.paintWaste);
        const paintCans = roundUp(paintLiters / settings.paintCanSize);
        addRow("Peinture", "Peinture (" + formatQuantity(settings.paintCanSize) + " L)", paintCans, "pot",
          settings.paintCanPrice, formatQuantity(paintArea) + " m² à peindre · " + settings.paintCoats + " couche(s)");
        const drywallCeiling = settings.placoCeiling ? totals.ceilingArea : 0;
        const drywallArea = totals.wallArea + drywallCeiling;
        const drywallBoardCount = roundUp(margin(drywallArea, settings.placoWaste) / settings.placoBoardArea);
        const railLinear = (totals.wallArea > 0 ? totals.perimeter * 2 : 0) + (drywallCeiling > 0 ? totals.perimeter : 0);
        const railCount = roundUp(margin(railLinear, settings.placoWaste) / settings.placoRailLength);
        const studCount = roundUp(margin(
          rooms.reduce((count, item) => count + (item.wallArea > 0
            ? item.edgeLengths.reduce((sum, edgeLength) => sum + Math.ceil(edgeLength / settings.placoSpacing), 0)
            : 0), 0) +
          (drywallCeiling > 0 ? rooms.reduce((count, item) => count + Math.ceil(item.ceilingArea / settings.placoSpacing), 0) : 0),
          settings.placoWaste
        ));
        const screws = roundUp(margin(totals.wallArea * 20 + drywallCeiling * 25, settings.placoWaste));
        const screwBoxes = roundUp(screws / 500);
        const tapeRolls = roundUp(margin(drywallArea * 0.9, settings.placoWaste) / 150);
        const compoundBags = roundUp(margin(drywallArea * 0.35, settings.placoWaste) / 25);
        addRow("Placo", "Plaques (" + formatQuantity(settings.placoBoardArea) + " m²)", drywallBoardCount, "plaque", settings.placoBoardPrice, formatQuantity(drywallArea) + " m² nets avant marge");
        addRow("Placo", "Rails (" + formatQuantity(settings.placoRailLength) + " m)", railCount, "rail", settings.placoRailPrice, formatQuantity(railLinear) + " m linéaires estimés");
        addRow("Placo", "Montants / profilés", studCount, "pièce", settings.placoStudPrice, "Entraxe " + formatQuantity(settings.placoSpacing) + " m");
        addRow("Placo", "Vis (boîtes de 500)", screwBoxes, "boîte", settings.placoScrewPackPrice, formatQuantity(screws) + " vis estimées");
        addRow("Placo", "Bande à joint (rouleau 150 m)", tapeRolls, "rouleau", settings.placoTapePrice, "0,9 m par m² estimé");
        addRow("Placo", "Enduit (sac 25 kg)", compoundBags, "sac", settings.placoCompoundPrice, "0,35 kg par m² estimé");
        const insulationArea = totals.wallArea + (settings.insulationCeiling ? totals.ceilingArea : 0);
        const insulationPacks = roundUp(margin(insulationArea, settings.insulationWaste) / settings.insulationCoverage);
        addRow("Isolation", "Isolant (" + formatQuantity(settings.insulationCoverage) + " m²)", insulationPacks, "paquet",
          settings.insulationPackPrice, formatQuantity(insulationArea) + " m² nets avant marge");
        const floorPacks = roundUp(margin(totals.floorArea, settings.floorWaste) / settings.floorPackCoverage);
        addRow("Sol", "Revêtement (" + formatQuantity(settings.floorPackCoverage) + " m²)", floorPacks, "paquet",
          settings.floorPackPrice, formatQuantity(totals.floorArea) + " m² nets avant marge");
        const skirtingPacks = roundUp(margin(totals.perimeter, settings.skirtingWaste) / settings.skirtingLength);
        addRow("Plinthes", "Plinthes (" + formatQuantity(settings.skirtingLength) + " m)", skirtingPacks, "paquet",
          settings.skirtingPackPrice, "Périmètre complet, portes non déduites");
        Object.keys(totals.electricalCounts).forEach((type) => addRow(
          "Électricité", ELECTRICAL_TYPES[type].label, totals.electricalCounts[type], "unité", null, "Repères placés sur le plan"
        ));
        addRow("Électricité", "Boîtes d’encastrement", totals.enclosureBoxes, "unité", null,
          "1 par prise, interrupteur ou prise RJ45");
        addRow("Électricité", "Boîtes DCL", totals.dclBoxes, "unité", null,
          "1 par point lumineux");
        addRow("Électricité", "Câble électrique estimé", Number(totals.cableLength.toFixed(1)), "m",
          settings.electricalCablePrice, electricalMethod === "trace"
            ? "Cheminements dessinés + 15 % de marge"
            : electricalMethod === "equipment"
              ? "Estimation par équipement + marge"
              : "Estimation par périmètre des pièces équipées + marge");
        addRow("Électricité", "Gaine électrique estimée", Number(totals.conduitLength.toFixed(1)), "m",
          settings.electricalConduitPrice, electricalMethod === "trace"
            ? "Cheminements dessinés + 10 % de marge"
            : electricalMethod === "equipment"
              ? "Estimation par équipement + marge"
              : "Estimation par périmètre des pièces équipées + marge");
        Object.keys(totals.plumbingCounts).forEach((type) => addRow(
          "Plomberie", PLUMBING_TYPES[type].label, totals.plumbingCounts[type], "unité", null, "Repères placés sur le plan"
        ));
        const plumbingPipeLength = Number(margin(totals.plumbingPipeLength, settings.plumbingWaste).toFixed(1));
        addRow("Plomberie", "Tuyauterie estimée", plumbingPipeLength, "m", settings.plumbingPipePrice,
          "Longueur forfaitaire par appareil, marge incluse; parcours à vérifier");
        const totalCost = rows.reduce((sum, item) => sum + (item.cost || 0), 0);
        return { rows, totalCost, rooms, totals, areas: { paintArea, drywallArea, insulationArea, floorArea: totals.floorArea } };
      }

      function updateRenovationCalculator() {
        const plan = data.floorPlans.find((item) => item.id === selectedRenovationPlanId);
        const planRooms = plan
          ? data.rooms.filter((room) => room.floorPlanId === plan.id && Array.isArray(room.planPoints) && room.planPoints.length >= 3)
          : [];
        const result = buildRenovationShoppingList(planRooms);
        const total = document.getElementById("renovation-total");
        if (!total) return;
        const message = document.getElementById("renovation-message");
        const summary = document.getElementById("renovation-category-summary");
        const list = document.getElementById("renovation-shopping-list");
        const exportButton = document.querySelector("[data-export-renovation-list]");
        if (result.error) {
          total.textContent = "—";
          summary.innerHTML = "";
          list.innerHTML = "";
          message.textContent = result.error;
          exportButton.disabled = true;
          return;
        }
        total.textContent = formatMoney(result.totalCost);
        const categoryTotals = result.rows.reduce((groups, item) => {
          groups[item.category] = (groups[item.category] || 0) + (item.cost || 0);
          return groups;
        }, {});
        summary.innerHTML = Object.keys(categoryTotals).map((category) =>
          '<div><span>' + escapeHtml(category) + '</span><strong>' + formatMoney(categoryTotals[category]) + '</strong></div>'
        ).join("");
        list.innerHTML = result.rows.length
          ? '<div class="renovation-list-heading"><span>Article</span><span>Qté</span><span>Coût</span></div>' +
            result.rows.map((item) => '<div class="renovation-list-row"><div><strong>' + escapeHtml(item.item) +
              '</strong><small>' + escapeHtml(item.category + " · " + item.note) + '</small></div><span>' +
              escapeHtml(formatQuantity(item.quantity)) + ' ' + escapeHtml(item.unit) + '</span><strong>' +
              (item.cost === null ? "À chiffrer" : formatMoney(item.cost)) + '</strong></div>').join("")
          : '<p class="field-note">Aucun matériau à acheter pour les données renseignées.</p>';
        message.textContent = result.rows.length
          ? "Quantitatif établi pour " + planRooms.length + (planRooms.length > 1 ? " pièces." : " pièce.") +
            " Les équipements électriques et sanitaires sont comptés depuis les repères du plan."
          : "Aucune quantité à prévoir pour les pièces et options sélectionnées.";
        exportButton.disabled = result.rows.length === 0;
      }

      function exportRenovationShoppingList(plan, result) {
        const headers = ["Plan", "Pièce", "Catégorie", "Article", "Quantité", "Unité", "Prix unitaire (€)", "Coût estimé (€)", "Note"];
        const rows = [headers, ...result.rows.map((item) => [
          plan.name, item.room, item.category, item.item, formatQuantity(item.quantity), item.unit,
          item.unitPrice == null ? "" : item.unitPrice.toFixed(2),
          item.cost == null ? "" : item.cost.toFixed(2), item.note
        ])];
        rows.push([plan.name, "TOTAL DU PLAN", "", "", "", "", "", result.totalCost.toFixed(2), "Hors équipements sans prix unitaire"]);
        const csvCell = (value) => {
          const text = String(value);
          const safeText = /^[\s]*[=+\-@]/.test(text) ? "'" + text : text;
          return '"' + safeText.replace(/"/g, '""') + '"';
        };
        const blob = new Blob(["\uFEFF" + rows.map((row) => row.map(csvCell).join(";")).join("\r\n")], {
          type: "text/csv;charset=utf-8"
        });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        const filename = plan.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
          .replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLocaleLowerCase("fr") || "plan";
        link.href = url;
        link.download = "liste-renovation-" + filename + ".csv";
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      }

      function renderJournal() {
        const projectOptions = '<option value="all">Tous les projets</option>' + data.projects.map((project) =>
          '<option value="' + escapeHtml(project.id) + '"' + (selectedJournalProject === project.id ? " selected" : "") + ">" + escapeHtml(project.name) + "</option>"
        ).join("");
        const entries = data.journal.filter((entry) => {
          const project = data.projects.find((item) => item.id === entry.projectId);
          return project &&
            (selectedJournalProject === "all" || selectedJournalProject === project.id) &&
            (entry.title + " " + entry.content + " " + project.name).toLocaleLowerCase("fr").includes(searchTerm.toLocaleLowerCase("fr"));
        }).slice().sort((a, b) => b.date.localeCompare(a.date) || String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
        const emptyMessage = !data.projects.length
          ? "Créez un projet avant d'ajouter une note au journal."
          : !data.journal.length
            ? "Ajoutez une première note pour garder une trace de votre chantier."
            : "Aucune note ne correspond à ces filtres.";
        return '<div class="section-heading journal-heading"><h2>' + entries.length + (entries.length > 1 ? " notes" : " note") + '</h2><div class="journal-controls">' +
          '<select class="filter-select" id="journal-project-filter" aria-label="Filtrer le journal par projet">' + projectOptions + '</select>' +
          '<button class="button small" type="button" data-action="new-journal">' + icon("journal") + "Nouvelle note</button></div></div>" +
          (entries.length
            ? '<div class="journal-list">' + entries.map((entry) => {
              const project = data.projects.find((item) => item.id === entry.projectId);
              return '<article class="journal-entry"><div class="journal-entry-top"><div><time class="journal-date" datetime="' + escapeHtml(entry.date) + '">' + escapeHtml(formatDate(entry.date)) + '</time><p class="journal-project">' + escapeHtml(project ? project.name : "") + '</p></div>' +
                '<div class="journal-actions"><button class="text-button" type="button" data-edit-journal="' + escapeHtml(entry.id) + '">Modifier</button><button class="text-button danger" type="button" data-delete-journal="' + escapeHtml(entry.id) + '">Supprimer</button></div></div>' +
                '<h3 class="journal-title">' + escapeHtml(entry.title) + '</h3><p class="journal-content">' + escapeHtml(entry.content) + "</p></article>";
            }).join("") + "</div>"
            : '<div class="empty-state">' + emptyMessage + "</div>");
      }

      function render() {
        const roomDetail = activeView === "roomDetail" && data.rooms.find((room) => room.id === selectedRoomDetailId);
        const [defaultTitle, description] = views[activeView];
        const title = roomDetail ? roomDetail.name : defaultTitle;
        document.getElementById("page-title").textContent = title;
        document.getElementById("page-description").textContent = roomDetail
          ? "Plan individuel et informations détaillées de cette pièce."
          : description;
        document.getElementById("page-eyebrow").textContent = activeView === "home" ? "Votre maison prend forme" : "Mes rénovations";
        document.querySelectorAll(".nav-button").forEach((button) => {
          const selected = button.dataset.view === activeView ||
            (button.dataset.view === "floorplan" && activeView === "roomDetail");
          button.classList.toggle("active", selected);
          if (selected) button.setAttribute("aria-current", "page");
          else button.removeAttribute("aria-current");
        });
        content.innerHTML = activeView === "home" ? renderDashboard()
          : activeView === "projects" ? renderProjects()
          : activeView === "planning" ? renderPlanning()
          : activeView === "budget" ? renderBudget()
          : activeView === "rooms" ? renderRooms()
          : activeView === "floorplan" ? renderFloorPlanView()
          : activeView === "roomDetail" ? renderRoomDetailView()
          : activeView === "renovation" ? renderRenovationCalculator()
          : activeView === "materials" ? renderMaterials()
          : activeView === "journal" ? renderJournal()
          : activeView === "paint" ? renderPaintCalculator()
          : activeView === "placo" ? renderPlacoCalculator()
          : renderFloorCalculator();
        if (activeView === "paint") updatePaintCalculator();
        if (activeView === "placo") updatePlacoCalculator();
        if (activeView === "floor") updateFloorCalculator();
        if (activeView === "renovation") updateRenovationCalculator();
        if (activeView === "floorplan" && floorPlanViewMode === "3d") {
          mountFloorPlan3D();
        } else if (window.FloorPlan3D) {
          window.FloorPlan3D.deactivate();
        }
        if (activeView === "floorplan") updateFloorPlanViewControls();
      }

      function populateRoomSelect(selectedRoom) {
        const select = document.getElementById("project-room");
        select.innerHTML = '<option value="">Aucune pièce associée</option>' + data.rooms.map((room) => '<option value="' + escapeHtml(room.name) + '"' +
          (room.name === selectedRoom ? " selected" : "") + ">" + escapeHtml(room.name) + "</option>").join("");
      }

      function populateProjectSelect(selectId, selectedProjectId) {
        const select = document.getElementById(selectId);
        select.innerHTML = data.projects.map((project) => '<option value="' + escapeHtml(project.id) + '"' +
          (project.id === selectedProjectId ? " selected" : "") + ">" + escapeHtml(project.name) + "</option>").join("");
      }

      function openDialog(dialogId) {
        if (!data.projects.length && dialogId !== "project-dialog") {
          showToast("Créez d'abord un projet.");
          return;
        }
        if (dialogId === "project-dialog") {
          openProjectDialog();
          return;
        }
        if (dialogId === "task-dialog") {
          openTaskDialog();
          return;
        }
        if (dialogId === "expense-dialog") {
          openExpenseDialog();
          return;
        }
        if (dialogId === "material-dialog") {
          openMaterialDialog();
          return;
        }
        if (dialogId === "journal-dialog") {
          openJournalDialog();
          return;
        }
        document.getElementById(dialogId).showModal();
      }

      function openProjectDialog(project) {
        const form = document.getElementById("project-form");
        form.reset();
        projectDialogReturnView = project ? activeView : "projects";
        document.getElementById("project-id").value = project ? project.id : "";
        document.getElementById("project-name").value = project ? project.name : "";
        document.getElementById("project-budget").value = project ? project.budget : "";
        document.getElementById("project-date").value = project ? project.due || "" : "";
        populateRoomSelect(project ? project.room || "" : "");
        document.getElementById("project-dialog-title").textContent = project ? "Modifier le projet" : "Un nouveau projet";
        document.getElementById("project-dialog-description").textContent = project
          ? "Mettez à jour les informations de ce chantier."
          : "Ajoutez les premières informations du chantier.";
        document.getElementById("project-submit").textContent = project ? "Enregistrer les modifications" : "Créer le projet";
        document.getElementById("project-dialog").showModal();
      }

      function openTaskDialog(task) {
        if (!data.projects.length) {
          showToast("Créez d'abord un projet.");
          return;
        }
        const form = document.getElementById("task-form");
        form.reset();
        document.getElementById("task-id").value = task ? task.id : "";
        document.getElementById("task-name").value = task ? task.title : "";
        document.getElementById("task-description").value = task ? task.description || "" : "";
        document.getElementById("task-due").value = task ? task.due || "" : "";
        document.getElementById("task-status").value = task ? taskStatus(task) : "todo";
        document.getElementById("task-done").checked = task ? Boolean(task.done) : false;
        populateProjectSelect("task-project", task ? task.projectId : data.projects[0].id);
        document.getElementById("task-dialog-title").textContent = task ? "Modifier la tâche" : "Ajouter une tâche";
        document.getElementById("task-dialog-description").textContent = task
          ? "Mettez à jour les détails, l'échéance ou le statut."
          : "Notez la prochaine étape à réaliser.";
        document.getElementById("task-submit").textContent = task ? "Enregistrer les modifications" : "Ajouter la tâche";
        document.getElementById("task-dialog").showModal();
      }

      function openExpenseDialog(expense) {
        if (!data.projects.length) {
          showToast("Créez d'abord un projet.");
          return;
        }
        const form = document.getElementById("expense-form");
        form.reset();
        document.getElementById("expense-id").value = expense ? expense.id : "";
        document.getElementById("expense-name").value = expense ? expense.title : "";
        document.getElementById("expense-amount").value = expense ? expense.amount : "";
        document.getElementById("expense-date").value = expense ? expense.date : today;
        populateProjectSelect("expense-project", expense ? expense.projectId : data.projects[0].id);
        document.getElementById("expense-dialog-title").textContent = expense ? "Modifier la dépense" : "Ajouter une dépense";
        document.getElementById("expense-dialog-description").textContent = expense
          ? "Corrigez le montant, la date ou le projet associé."
          : "Gardez une trace de vos achats de rénovation.";
        document.getElementById("expense-submit").textContent = expense ? "Enregistrer les modifications" : "Enregistrer";
        document.getElementById("expense-dialog").showModal();
      }

      function openMaterialDialog(material) {
        if (!data.projects.length) {
          showToast("Créez d'abord un projet.");
          return;
        }
        const form = document.getElementById("material-form");
        form.reset();
        document.getElementById("material-id").value = material ? material.id : "";
        document.getElementById("material-name").value = material ? material.name : "";
        document.getElementById("material-quantity").value = material ? material.quantity : "";
        document.getElementById("material-unit").value = material ? material.unit : "unité";
        document.getElementById("material-unit-price").value = material ? material.unitPrice : "";
        document.getElementById("material-purchased").checked = material ? Boolean(material.purchased) : false;
        populateProjectSelect("material-project", material ? material.projectId : data.projects[0].id);
        document.getElementById("material-dialog-title").textContent = material ? "Modifier le matériau" : "Ajouter un matériau";
        document.getElementById("material-dialog-description").textContent = material
          ? "Mettez à jour la quantité, le prix ou le projet associé."
          : "Planifiez un achat et estimez son coût.";
        document.getElementById("material-submit").textContent = material ? "Enregistrer les modifications" : "Ajouter le matériau";
        updateMaterialPreview();
        document.getElementById("material-dialog").showModal();
      }

      function openJournalDialog(entry) {
        if (!data.projects.length) {
          showToast("Créez d'abord un projet.");
          return;
        }
        const form = document.getElementById("journal-form");
        form.reset();
        document.getElementById("journal-id").value = entry ? entry.id : "";
        document.getElementById("journal-date").value = entry ? entry.date : today;
        document.getElementById("journal-title").value = entry ? entry.title : "";
        document.getElementById("journal-content").value = entry ? entry.content : "";
        populateProjectSelect("journal-project", entry ? entry.projectId : data.projects[0].id);
        document.getElementById("journal-dialog-title").textContent = entry ? "Modifier la note" : "Nouvelle note de chantier";
        document.getElementById("journal-dialog-description").textContent = entry
          ? "Corrigez la date, le contenu ou le projet associé."
          : "Gardez une trace datée de l'avancement des travaux.";
        document.getElementById("journal-submit").textContent = entry ? "Enregistrer les modifications" : "Enregistrer la note";
        document.getElementById("journal-dialog").showModal();
      }

      function updateMaterialPreview() {
        const quantity = Number(document.getElementById("material-quantity").value);
        const unitPrice = Number(document.getElementById("material-unit-price").value);
        const total = Number.isFinite(quantity) && Number.isFinite(unitPrice) ? quantity * unitPrice : 0;
        document.getElementById("material-total-preview").textContent = "Coût estimé : " + formatMoney(total);
      }

      function updateRoomPhotoPreview(position) {
        const photo = roomPhotoDraft[position];
        const preview = document.getElementById("room-photo-" + position + "-preview");
        preview.hidden = !photo;
        preview.src = photo || "";
        document.getElementById("room-photo-" + position + "-empty").hidden = Boolean(photo);
        document.getElementById("room-photo-" + position + "-clear").hidden = !photo;
      }

      function compressRoomPhoto(file) {
        return new Promise((resolve, reject) => {
          const sourceUrl = URL.createObjectURL(file);
          const image = new Image();
          image.onload = () => {
            try {
              const longestSide = Math.max(image.naturalWidth, image.naturalHeight);
              if (!longestSide) throw new Error("Image sans dimensions.");
              const scale = Math.min(1, 1280 / longestSide);
              const canvas = document.createElement("canvas");
              canvas.width = Math.round(image.naturalWidth * scale);
              canvas.height = Math.round(image.naturalHeight * scale);
              const context = canvas.getContext("2d");
              if (!context) throw new Error("Canvas indisponible.");
              context.drawImage(image, 0, 0, canvas.width, canvas.height);
              canvas.toBlob((blob) => {
                URL.revokeObjectURL(sourceUrl);
                if (!blob) {
                  reject(new Error("La compression de l'image a échoué."));
                  return;
                }
                const reader = new FileReader();
                reader.onload = () => resolve(String(reader.result || ""));
                reader.onerror = () => reject(reader.error || new Error("Lecture de la photo impossible."));
                reader.readAsDataURL(blob);
              }, "image/jpeg", 0.72);
            } catch (error) {
              URL.revokeObjectURL(sourceUrl);
              reject(error);
            }
          };
          image.onerror = () => {
            URL.revokeObjectURL(sourceUrl);
            reject(new Error("Le fichier ne peut pas être affiché comme une image."));
          };
          image.src = sourceUrl;
        });
      }

      async function handleRoomPhotoSelection(event) {
        const input = event.currentTarget;
        const position = input.dataset.roomPhoto;
        const file = input.files && input.files[0];
        if (!file) return;
        if (!file.type.startsWith("image/") || file.size > 15 * 1024 * 1024) {
          showToast("Choisissez une image valide de moins de 15 Mo.");
          input.value = "";
          return;
        }
        try {
          roomPhotoDraft[position] = await compressRoomPhoto(file);
          updateRoomPhotoPreview(position);
        } catch (error) {
          console.error("Impossible de préparer la photo de la pièce :", error);
          showToast("Cette photo n'a pas pu être chargée. Essayez un fichier JPG ou PNG.");
        }
        input.value = "";
      }

      function openRoomDialog(room) {
        const form = document.getElementById("room-form");
        form.reset();
        roomDialogReturnView = room ? activeView : "rooms";
        const hasPlanGeometry = Boolean(room && Array.isArray(room.planPoints));
        roomPhotoDraft = {
          before: room ? room.beforePhoto || "" : "",
          after: room ? room.afterPhoto || "" : ""
        };
        document.getElementById("room-id").value = room ? room.id : "";
        document.getElementById("room-name").value = room ? room.name : "";
        document.getElementById("room-length").value = room && room.length != null ? room.length : "";
        document.getElementById("room-width").value = room && room.width != null ? room.width : "";
        document.getElementById("room-height").value = room && room.height != null ? room.height : "";
        document.getElementById("room-surface").value = room && room.surface != null ? room.surface : "";
        document.getElementById("room-description").value = room ? room.description || "" : "";
        ["room-length", "room-width", "room-surface"].forEach((fieldId) => {
          document.getElementById(fieldId).disabled = hasPlanGeometry;
        });
        document.getElementById("room-measure-hint").textContent = hasPlanGeometry
          ? "Longueur, largeur et surface sont calculées depuis le plan; modifiez la forme dans l’éditeur de plan."
          : "La surface est calculée automatiquement si la longueur et la largeur sont renseignées. Vous pouvez aussi la saisir directement.";
        updateRoomPhotoPreview("before");
        updateRoomPhotoPreview("after");
        document.getElementById("room-dialog-title").textContent = room ? "Modifier la pièce" : "Ajouter une pièce";
        document.getElementById("room-dialog-description").textContent = room
          ? "Modifiez ses dimensions, sa surface et sa description."
          : "Créez une pièce pour organiser vos projets.";
        document.getElementById("room-submit").textContent = room ? "Enregistrer les modifications" : "Ajouter la pièce";
        document.getElementById("room-dialog").showModal();
      }

      document.querySelectorAll(".nav-button").forEach((button) => button.addEventListener("click", () => {
        if (button.dataset.view !== "floorplan") {
          selectedElectricalType = "";
          selectedPlumbingType = "";
          selectedPlanFeatureType = "";
          selectedPlanFeatureId = "";
          activeElectricalRouteType = "";
          floorPlanRouteDraft = null;
          floorPlanRoomDraft = null;
          floorPlanCalibrationMode = false;
          floorPlanCalibrationPoints = [];
        }
        activeView = button.dataset.view;
        render();
      }));
      document.getElementById("search-input").addEventListener("input", (event) => {
        searchTerm = event.target.value.trim();
        render();
      });
      document.getElementById("search-input").placeholder = "Rechercher dans l'application";
      document.getElementById("new-project-button").addEventListener("click", () => openDialog("project-dialog"));
      document.getElementById("export-backup-button").addEventListener("click", exportCompleteBackup);
      document.getElementById("import-backup-button").addEventListener("click", () =>
        document.getElementById("backup-file-input").click());
      document.getElementById("export-report-button").addEventListener("click", exportAllProjectsPdf);
      document.getElementById("backup-file-input").addEventListener("change", async (event) => {
        const input = event.currentTarget;
        const file = input.files && input.files[0];
        if (!file) return;
        try {
          if (!window.confirm("Restaurer cette sauvegarde remplacera toutes les données et tous les réglages présents sur cet appareil. Continuer ?")) return;
          const text = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.addEventListener("load", () => resolve(String(reader.result || "")), { once: true });
            reader.addEventListener("error", () => reject(new Error("Impossible de lire ce fichier JSON.")), { once: true });
            reader.readAsText(file);
          });
          let backup;
          try {
            backup = JSON.parse(text);
          } catch (error) {
            throw new Error("Le fichier sélectionné ne contient pas un JSON valide.");
          }
          await restoreCompleteBackup(backup);
          render();
          showToast("La sauvegarde complète a été restaurée sur cet appareil.");
        } catch (error) {
          console.error("Restauration de la sauvegarde impossible :", error);
          showToast(error instanceof Error ? error.message : "Impossible de restaurer cette sauvegarde.");
        } finally {
          input.value = "";
        }
      });
      document.getElementById("plan-import-file-input").addEventListener("change", async (event) => {
        const input = event.currentTarget;
        await importFloorPlanFiles(input.files);
        input.value = "";
      });
      content.addEventListener("input", (event) => {
        if (event.target.matches("[data-plan-library-search]")) {
          const searchInput = event.target;
          const library = searchInput.closest("#plan-object-library");
          planLibrarySearch = searchInput.value;
          if (library) {
            const libraryContent = library.querySelector(".plan-library-content");
            const scrollTop = libraryContent ? libraryContent.scrollTop : 0;
            const selectionStart = searchInput.selectionStart;
            const selectionEnd = searchInput.selectionEnd;
            const roomId = activeView === "roomDetail" ? selectedRoomDetailId : selectedPlanRoomId;
            const room = data.rooms.find((item) => item.id === roomId);
            const plan = data.floorPlans.find((item) => item.id === (room && room.floorPlanId || selectedFloorPlanId));
            library.outerHTML = renderPlanObjectLibrary(room, plan);
            const updatedSearchInput = document.getElementById("plan-library-search");
            const updatedContent = document.querySelector("#plan-object-library .plan-library-content");
            if (updatedSearchInput) {
              updatedSearchInput.focus();
              if (selectionStart !== null && selectionEnd !== null) {
                updatedSearchInput.setSelectionRange(selectionStart, selectionEnd);
              }
            }
            if (updatedContent) updatedContent.scrollTop = scrollTop;
          }
          return;
        }
        if (event.target.id === "floorplan-drawn-room-name" && floorPlanRoomDraft) {
          floorPlanRoomDraft.name = event.target.value;
        }
        if (event.target.matches("[data-plan-feature-input]")) {
          planFeatureInputs[event.target.dataset.planFeatureInput] = event.target.value;
        }
      });
      content.addEventListener("change", (event) => {
        const sensitivitySelect = event.target.closest("[data-floorplan-snap-sensitivity]");
        if (sensitivitySelect) {
          const sensitivity = sensitivitySelect.value;
          if (!Object.prototype.hasOwnProperty.call(FLOORPLAN_SNAP_RADII, sensitivity)) return;
          floorPlanSnapSensitivity = sensitivity;
          try {
            localStorage.setItem(FLOORPLAN_SNAP_SENSITIVITY_STORAGE_KEY, sensitivity);
          } catch (error) {
            console.warn("La sensibilité de l’accrochage ne peut pas être mémorisée.", error);
            showToast("La sensibilité est active, mais ne peut pas être mémorisée sur cet appareil.");
          }
          updateFloorPlanSnapIndicator(document.getElementById("floorplan-canvas"), null);
          return;
        }
        const wallPropertyField = event.target.closest("[data-floorplan-wall-field]");
        if (wallPropertyField && selectedFloorPlanWall &&
          ["floorplan", "roomDetail"].includes(activeView)) {
          const roomId = activeView === "roomDetail" ? selectedRoomDetailId : selectedPlanRoomId;
          const room = data.rooms.find((item) => item.id === roomId &&
            item.id === selectedFloorPlanWall.roomId);
          if (!room || !Array.isArray(room.planPoints) ||
            selectedFloorPlanWall.edgeIndex >= room.planPoints.length) return;
          const field = wallPropertyField.dataset.floorplanWallField;
          const config = roomInsulationWallSettings(room, selectedFloorPlanWall.edgeIndex);
          const previousWalls = room.insulationWalls || [];
          let value;
          if (field === "insulated") {
            value = wallPropertyField.checked;
          } else if (field === "wallHeight" || field === "wallThickness") {
            value = Number(wallPropertyField.value);
            const valid = Number.isFinite(value) && (field === "wallHeight"
              ? value >= 0.1 && value <= 10
              : Number.isInteger(value) && value >= 10 && value <= 1000);
            if (!valid) {
              showToast(field === "wallHeight"
                ? "La hauteur du mur doit être comprise entre 0,1 m et 10 m."
                : "L’épaisseur du mur doit être un nombre entier compris entre 10 et 1 000 mm.");
              render();
              return;
            }
          } else if (field === "wallType" && ["interior", "exterior"].includes(wallPropertyField.value)) {
            value = wallPropertyField.value;
          } else if (field === "wallMaterial" &&
            Object.prototype.hasOwnProperty.call(WALL_MATERIALS, wallPropertyField.value)) {
            value = wallPropertyField.value;
          } else {
            return;
          }
          config[field] = value;
          room.insulationWalls = [...previousWalls.filter((wall) =>
            wall.wallIndex !== selectedFloorPlanWall.edgeIndex), config];
          if (!saveData()) {
            room.insulationWalls = previousWalls;
            render();
            return;
          }
          render();
          return;
        }
        const insulationField = event.target.closest("[data-insulation-wall-field]");
        if (insulationField && activeView === "roomDetail") {
          const room = data.rooms.find((item) => item.id === selectedRoomDetailId);
          if (!room || !Array.isArray(room.planPoints)) return;
          const wallIndex = selectedInsulationWallIndex;
          const previousWalls = room.insulationWalls || [];
          const config = roomInsulationWallSettings(room, wallIndex);
          const field = insulationField.dataset.insulationWallField;
          if (field === "insulated" || field === "doubleLayer") {
            config[field] = insulationField.checked;
          } else if (field === "insulationThickness" || field === "openingsArea") {
            const value = Number(insulationField.value);
            if (!Number.isFinite(value) || (field === "insulationThickness" && (value < 20 || value > 500)) ||
              (field === "openingsArea" && value < 0)) {
              showToast(field === "insulationThickness"
                ? "L’épaisseur doit être comprise entre 20 et 500 mm."
                : "La surface des ouvertures doit être positive ou nulle.");
              render();
              return;
            }
            config[field] = value;
          } else if (field === "insulationType" &&
            Object.prototype.hasOwnProperty.call(INSULATION_TYPES, insulationField.value)) {
            config.insulationType = insulationField.value;
          } else if (field === "boardType" && ["ba13", "hydrofuge"].includes(insulationField.value)) {
            config.boardType = insulationField.value;
          } else {
            return;
          }
          room.insulationWalls = [...previousWalls.filter((wall) => wall.wallIndex !== wallIndex), config];
          if (!saveData()) {
            room.insulationWalls = previousWalls;
            render();
            return;
          }
          render();
          return;
        }
        const finishField = event.target.closest("[data-room-finish-field]");
        if (finishField) {
          const roomId = activeView === "roomDetail" ? selectedRoomDetailId : selectedPlanRoomId;
          const room = data.rooms.find((item) => item.id === roomId);
          if (!room) return;
          const field = finishField.dataset.roomFinishField;
          const value = finishField.value;
          if (field === "floorMaterial" && !Object.prototype.hasOwnProperty.call(FLOOR_MATERIALS, value)) return;
          if ((field === "floorColor" || field === "wallColor") && !/^#[0-9a-f]{6}$/i.test(value)) return;
          if (!["floorMaterial", "floorColor", "wallColor"].includes(field)) return;
          const previousValue = room[field];
          room[field] = value;
          if (!saveData()) {
            room[field] = previousValue;
            render();
            return;
          }
          render();
          return;
        }
        const objectColorField = event.target.closest("[data-floorplan-object-color]");
        if (objectColorField) {
          const selection = selectedFloorPlanObject();
          if (!selection || !/^#[0-9a-f]{6}$/i.test(objectColorField.value)) return;
          const previousColor = selection.item.color;
          selection.item.color = objectColorField.value;
          if (!saveData()) {
            selection.item.color = previousColor;
            render();
            return;
          }
          render();
          return;
        }
        const featureColor = event.target.closest('[data-plan-feature-input="color"]');
        if (featureColor && selectedPlanFeatureId) {
          const room = data.rooms.find((item) => item.id === selectedPlanRoomId);
          const feature = room && (room.planFeatures || []).find((item) => item.id === selectedPlanFeatureId);
          if (!feature || !/^#[0-9a-f]{6}$/i.test(featureColor.value)) return;
          const previousColor = feature.color;
          feature.color = featureColor.value;
          if (!saveData()) {
            feature.color = previousColor;
            render();
            return;
          }
          render();
          return;
        }
        const dimensionField = event.target.closest("[data-plan-feature-input]");
        if (dimensionField && ["width", "height", "rotation"].includes(dimensionField.dataset.planFeatureInput)) {
          const selection = selectedFloorPlanObject();
          if (!selection) return;
          const field = dimensionField.dataset.planFeatureInput;
          const value = Number(dimensionField.value);
          const valid = Number.isFinite(value) && (field === "rotation"
            ? value >= -180 && value <= 180
            : value >= 0.05 && value <= 20);
          if (!valid) {
            showToast(field === "rotation"
              ? "La rotation doit être comprise entre -180° et 180°."
              : "Les dimensions doivent être comprises entre 0,05 m et 20 m.");
            render();
            return;
          }
          const previousValue = selection.item[field];
          selection.item[field] = value;
          if (!saveData()) {
            selection.item[field] = previousValue;
            render();
            return;
          }
          render();
        }
      });
      content.addEventListener("dragstart", (event) => {
        const object = event.target.closest("[data-plan-library-kind]");
        if (!object || !event.dataTransfer) return;
        const payload = {
          kind: object.dataset.planLibraryKind,
          type: object.dataset.planLibraryType
        };
        event.dataTransfer.setData("text/plain", JSON.stringify(payload));
        event.dataTransfer.effectAllowed = "copy";
      });
      content.addEventListener("dragover", (event) => {
        if (!event.target.closest("#floorplan-canvas") ||
          !["floorplan", "roomDetail"].includes(activeView) || !event.dataTransfer) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "copy";
        const canvas = event.target.closest("#floorplan-canvas");
        const cursorPoint = floorPlanWorldPoint(canvas, event, floorPlanTransform);
        const snap = cursorPoint && floorPlanSnapPoint(cursorPoint, selectedFloorPlanId, { includeObjects: true });
        updateFloorPlanSnapIndicator(canvas, snap);
      });
      content.addEventListener("drop", (event) => {
        const canvas = event.target.closest("#floorplan-canvas");
        if (!canvas || !["floorplan", "roomDetail"].includes(activeView) || !event.dataTransfer) return;
        const encodedPayload = event.dataTransfer.getData("text/plain");
        if (!encodedPayload) return;
        event.preventDefault();
        let payload;
        try {
          payload = JSON.parse(encodedPayload);
        } catch (error) {
          showToast("Impossible de lire l’objet déposé.");
          return;
        }
        const cursorPoint = floorPlanWorldPoint(canvas, event, floorPlanTransform);
        const snap = cursorPoint && floorPlanSnapPoint(cursorPoint, selectedFloorPlanId, { includeObjects: true });
        const point = snap && snap.point;
        updateFloorPlanSnapIndicator(canvas, snap);
        const rooms = activeView === "roomDetail"
          ? data.rooms.filter((item) => item.id === selectedRoomDetailId)
          : data.rooms.filter((item) => item.floorPlanId === selectedFloorPlanId);
        const room = point && rooms.find((item) =>
          Array.isArray(item.planPoints) && floorPlanContainsPoint(point, item.planPoints));
        placePlanLibraryItem(room, payload && payload.kind, payload && payload.type, point);
      });
      content.addEventListener("submit", (event) => {
        const form = event.target.closest("[data-floorplan-wall-length-form]");
        if (!form) return;
        event.preventDefault();
        const length = Number(form.querySelector("#floorplan-wall-length").value);
        const direction = Number(form.querySelector("#floorplan-wall-direction").value);
        applyFloorPlanWallMeasurement(length, direction);
      });
      const updateRoomSurface = () => {
        const length = Number(document.getElementById("room-length").value);
        const width = Number(document.getElementById("room-width").value);
        document.getElementById("room-surface").value = length > 0 && width > 0
          ? (length * width).toFixed(2)
          : "";
      };
      document.getElementById("room-length").addEventListener("input", updateRoomSurface);
      document.getElementById("room-width").addEventListener("input", updateRoomSurface);
      document.getElementById("material-quantity").addEventListener("input", updateMaterialPreview);
      document.getElementById("material-unit-price").addEventListener("input", updateMaterialPreview);
      document.getElementById("task-status").addEventListener("change", (event) => {
        document.getElementById("task-done").checked = event.currentTarget.value === "done";
      });
      document.getElementById("task-done").addEventListener("change", (event) => {
        const status = document.getElementById("task-status");
        if (event.currentTarget.checked) status.value = "done";
        else if (status.value === "done") status.value = "todo";
      });
      document.querySelectorAll("[data-room-photo]").forEach((input) => {
        input.addEventListener("change", handleRoomPhotoSelection);
      });
      ["before", "after"].forEach((position) => {
        document.getElementById("room-photo-" + position + "-clear").addEventListener("click", () => {
          roomPhotoDraft[position] = "";
          document.getElementById("room-photo-" + position + "-input").value = "";
          updateRoomPhotoPreview(position);
        });
      });
      content.addEventListener("click", (event) => {
        if (floorPlanPanSuppressClick) {
          floorPlanPanSuppressClick = false;
          event.preventDefault();
          return;
        }
        const viewModeButton = event.target.closest("[data-floorplan-view-mode]");
        if (viewModeButton && activeView === "floorplan") {
          const nextMode = viewModeButton.dataset.floorplanViewMode;
          if (!["2d", "3d"].includes(nextMode)) return;
          floorPlanViewMode = nextMode;
          floorPlan3DPanMode = false;
          floorPlanPanMode = false;
          floorPlanActiveTool = "select";
          floorPlanMeasurePoints = [];
          if (window.FloorPlan3D) window.FloorPlan3D.setPanMode(false);
          render();
          return;
        }
        const quickTool = event.target.closest("[data-floorplan-tool]");
        if (quickTool && activeView === "floorplan") {
          activateFloorPlanQuickTool(quickTool.dataset.floorplanTool);
          return;
        }
        if (event.target.closest("[data-floorplan-duplicate]") &&
          ["floorplan", "roomDetail"].includes(activeView)) {
          duplicateSelectedFloorPlanItem();
          return;
        }
        if (event.target.closest("[data-floorplan-object-delete]")) {
          const selection = selectedFloorPlanObject();
          if (!selection) return;
          const { room, collection, item } = selection;
          const previousItems = room[collection] || [];
          room[collection] = previousItems.filter((entry) => entry.id !== item.id);
          if (room[collection].length === previousItems.length) return;
          if (!saveData()) {
            room[collection] = previousItems;
            return;
          }
          selectedPlanFeatureId = "";
          selectedElectricalItemId = "";
          selectedPlumbingItemId = "";
          render();
          showToast("L’objet a été supprimé du plan.");
          return;
        }
        const measurementCanvas = event.target.closest("#floorplan-canvas");
        if (measurementCanvas && activeView === "floorplan" && floorPlanCurrentTool() === "measure") {
          const cursorPoint = floorPlanWorldPoint(measurementCanvas, event, floorPlanTransform);
          const snap = cursorPoint && floorPlanSnapPoint(cursorPoint, selectedFloorPlanId, { includeObjects: true });
          if (!snap || !snap.point) {
            showToast("Impossible de lire ce point de mesure. Réessayez.");
            return;
          }
          updateFloorPlanSnapIndicator(measurementCanvas, snap);
          if (floorPlanMeasurePoints.length >= 2) floorPlanMeasurePoints = [];
          floorPlanMeasurePoints.push(roundFloorPlanPoint(snap.point));
          if (floorPlanMeasurePoints.length === 2) {
            const distance = Math.hypot(
              floorPlanMeasurePoints[1].x - floorPlanMeasurePoints[0].x,
              floorPlanMeasurePoints[1].y - floorPlanMeasurePoints[0].y
            );
            showToast("Distance mesurée : " + formatQuantity(distance) + " m.");
          }
          render();
          return;
        }
        if (event.target.closest("[data-floorplan-measurements-toggle]")) {
          floorPlanMeasurementsVisible = !floorPlanMeasurementsVisible;
          render();
          return;
        }
        if (event.target.closest("[data-floorplan-precision-toggle]")) {
          floorPlanPrecisionMode = !floorPlanPrecisionMode;
          render();
          return;
        }
        if (event.target.closest("[data-floorplan-tools-toggle]")) {
          setFloorPlanToolsOpen(!floorPlanToolsOpen);
          render();
          return;
        }
        const wallDimension = event.target.closest("[data-plan-wall-measurement]");
        if (wallDimension && !floorPlanRoomDraft && !floorPlanRouteDraft &&
          !floorPlanCalibrationMode && !selectedElectricalType && !selectedPlumbingType &&
          !selectedPlanFeatureType && !activeElectricalRouteType) {
          openFloorPlanWallMeasurementEditor(
            wallDimension.dataset.planWallMeasurement,
            Number(wallDimension.dataset.planWallIndex)
          );
          return;
        }
        const angleDimension = event.target.closest("[data-plan-angle-room]");
        if (angleDimension && activeView === "floorplan") {
          const room = data.rooms.find((item) => item.id === angleDimension.dataset.planAngleRoom);
          const angleIndex = Number(angleDimension.dataset.planAngleIndex);
          if (!room || !Number.isInteger(angleIndex) || angleIndex < 0 || angleIndex >= room.planPoints.length) return;
          selectedPlanRoomId = room.id;
          selectedPlanPointIndex = angleIndex;
          selectedElectricalItemId = "";
          selectedPlumbingItemId = "";
          selectedPlanFeatureId = "";
          render();
          return;
        }
        if (event.target.closest("[data-plan-library-toggle]")) {
          floorPlanLibraryOpen = !floorPlanLibraryOpen;
          render();
          return;
        }
        if (event.target.closest("[data-repair-floorplan-geometry]")) {
          repairFloorPlanGeometry(selectedFloorPlanId);
          return;
        }
        const libraryCategory = event.target.closest("[data-plan-library-category]");
        if (libraryCategory) {
          selectedPlanLibraryCategory = libraryCategory.dataset.planLibraryCategory;
          selectedElectricalType = "";
          selectedPlumbingType = "";
          selectedPlanFeatureType = "";
          selectedElectricalItemId = "";
          selectedPlumbingItemId = "";
          selectedPlanFeatureId = "";
          render();
          return;
        }
        const insulationWallTarget = event.target.closest("[data-insulation-wall]");
        const insulationWallOption = event.target.closest("[data-select-insulation-wall]");
        if (insulationWallTarget || insulationWallOption) {
          const wallElement = insulationWallTarget || insulationWallOption;
          if (wallElement.dataset.insulationRoom && wallElement.dataset.insulationRoom !== selectedRoomDetailId) return;
          const index = Number(wallElement.dataset.insulationWall || wallElement.dataset.selectInsulationWall);
          if (!Number.isInteger(index) || index < 0) return;
          selectedInsulationRoomId = selectedRoomDetailId;
          selectedInsulationWallIndex = index;
          render();
          return;
        }
        if (event.target.closest("[data-floorplan-overview-toggle]")) {
          floorPlanOverviewMode = !floorPlanOverviewMode;
          render();
          return;
        }
        const miniMapPlan = event.target.closest("[data-floorplan-minimap-open]");
        if (miniMapPlan) {
          const plan = data.floorPlans.find((item) => item.id === miniMapPlan.dataset.floorplanMinimapOpen);
          if (!plan) return;
          selectedFloorLevel = plan.floorLevel;
          selectedFloorPlanId = plan.id;
          floorPlanOverviewMode = false;
          resetFloorPlanEditingState();
          render();
          return;
        }
        const miniMapLevel = event.target.closest("[data-floorplan-minimap-level]");
        if (miniMapLevel) {
          selectFloorLevel(miniMapLevel.dataset.floorplanMinimapLevel);
          return;
        }
        const miniMap = event.target.closest("#floorplan-minimap");
        if (miniMap && activeView === "floorplan" && floorPlanViewMode === "2d") {
          navigateFloorPlanMiniMap(miniMap, event.clientX, event.clientY);
          return;
        }
        const overviewLevel = event.target.closest("[data-floorplan-overview-level]");
        if (overviewLevel) {
          selectFloorLevel(overviewLevel.dataset.floorplanOverviewLevel);
          return;
        }
        const overviewPlan = event.target.closest("[data-floorplan-overview-open]");
        if (overviewPlan) {
          const plan = data.floorPlans.find((item) => item.id === overviewPlan.dataset.floorplanOverviewOpen);
          if (!plan) return;
          selectedFloorLevel = plan.floorLevel;
          selectedFloorPlanId = plan.id;
          floorPlanOverviewMode = false;
          resetFloorPlanEditingState();
          render();
          return;
        }
        const zoomControl = event.target.closest("[data-floorplan-zoom]");
        if (zoomControl && activeView === "floorplan") {
          const zoomIn = zoomControl.dataset.floorplanZoom === "in";
          if (floorPlanViewMode === "3d") {
            if (window.FloorPlan3D) window.FloorPlan3D.zoomBy(zoomIn ? 1.2 : 1 / 1.2);
            updateFloorPlanViewControls();
          } else {
            zoomFloorPlanView(floorPlanView.zoom * (zoomIn ? 1.2 : 1 / 1.2), { x: 400, y: 250 });
          }
          return;
        }
        if (event.target.closest("[data-floorplan-reset-view]") && activeView === "floorplan") {
          if (floorPlanViewMode === "3d") {
            if (window.FloorPlan3D) window.FloorPlan3D.resetView();
            updateFloorPlanViewControls();
          } else {
            resetFloorPlanView();
          }
          return;
        }
        if (event.target.closest("[data-floorplan-pan-toggle]") && activeView === "floorplan") {
          if (floorPlanViewMode === "3d") {
            floorPlan3DPanMode = !floorPlan3DPanMode;
            if (window.FloorPlan3D) window.FloorPlan3D.setPanMode(floorPlan3DPanMode);
          } else {
            floorPlanPanMode = !floorPlanPanMode;
            floorPlanPanDrag = null;
          }
          updateFloorPlanViewControls();
          return;
        }
        if (event.target.closest("[data-floorplan-fullscreen]") && activeView === "floorplan") {
          toggleFloorPlanFullscreen();
          return;
        }
        const openRoom = event.target.closest("[data-open-room]");
        if (openRoom) {
          selectedRoomDetailId = openRoom.dataset.openRoom;
          const room = data.rooms.find((item) => item.id === selectedRoomDetailId);
          if (!room) return;
          if (room.floorPlanId) {
            selectedFloorPlanId = room.floorPlanId;
            const plan = data.floorPlans.find((item) => item.id === room.floorPlanId);
            if (plan) selectedFloorLevel = plan.floorLevel;
          }
          activeView = "roomDetail";
          render();
          return;
        }
        const calibrationCanvas = event.target.closest("#floorplan-canvas");
        if (floorPlanCalibrationMode && activeView === "floorplan" && calibrationCanvas) {
          const cursorPoint = floorPlanWorldPoint(calibrationCanvas, event, floorPlanTransform);
          const snap = cursorPoint && floorPlanSnapPoint(cursorPoint, selectedFloorPlanId, { includeObjects: false });
          const point = snap && snap.point;
          if (!point) {
            showToast("Impossible de lire la position du point. Réessayez.");
            return;
          }
          updateFloorPlanSnapIndicator(calibrationCanvas, snap);
          floorPlanCalibrationPoints = [...floorPlanCalibrationPoints, {
            x: point.x, y: point.y
          }].slice(0, 2);
          if (floorPlanCalibrationPoints.length === 2) {
            floorPlanCalibrationMode = false;
            floorPlanActiveTool = "select";
          }
          render();
          return;
        }
        const drawingCanvas = event.target.closest("#floorplan-canvas");
        if (floorPlanRoomDraft && activeView === "floorplan" && drawingCanvas) {
          const plan = data.floorPlans.find((item) => item.id === floorPlanRoomDraft.planId);
          const cursorPoint = floorPlanWorldPoint(drawingCanvas, event, floorPlanTransform);
          const snap = cursorPoint && floorPlanSnapPoint(cursorPoint, floorPlanRoomDraft.planId, {
            includeObjects: false, draftPoints: floorPlanRoomDraft.points
          });
          if (snap && snap.target && snap.target.kind === "draft-close") {
            finishFloorPlanRoomDraft();
            return;
          }
          const angleSnap = snap && !snap.target
            ? floorPlanAngleSnapPoint(floorPlanRoomDraft.points, snap.point)
            : { point: snap && snap.point, corrected: false };
          const point = angleSnap && angleSnap.point;
          if (!plan || !point || Math.abs(point.x) > 1000 || Math.abs(point.y) > 1000) {
            showToast("Impossible de lire ce point ou il dépasse les limites du plan.");
            return;
          }
          const activeSnap = angleSnap && angleSnap.angle && !snap.target
            ? {
              point,
              target: { label: "Angle " + angleSnap.angle + "°" },
              guides: angleSnap.guides,
              measurement: formatQuantity(Math.hypot(
                point.x - floorPlanRoomDraft.points[floorPlanRoomDraft.points.length - 1].x,
                point.y - floorPlanRoomDraft.points[floorPlanRoomDraft.points.length - 1].y
              )) + " m · " + angleSnap.angle + "°"
            }
            : snap);
          updateFloorPlanSnapIndicator(drawingCanvas, activeSnap);
          if (plan.backgroundType && (point.x < 0 || point.y < 0 ||
            point.x > plan.backgroundWidth || point.y > plan.backgroundHeight)) {
            showToast("Placez les angles à l’intérieur de la page du plan importé.");
            return;
          }
          const roundedPoint = roundFloorPlanPoint(point);
          const previousPoint = floorPlanRoomDraft.points[floorPlanRoomDraft.points.length - 1];
          if (previousPoint && Math.hypot(previousPoint.x - roundedPoint.x, previousPoint.y - roundedPoint.y) <=
            FLOORPLAN_POINT_MERGE_TOLERANCE) {
            showToast("Ce point est fusionné avec le précédent; choisissez un autre angle.");
            return;
          }
          if (previousPoint && Math.hypot(previousPoint.x - roundedPoint.x, previousPoint.y - roundedPoint.y) < 0.01) {
            showToast("Un mur doit mesurer au moins 1 cm pour éviter un segment parasite.");
            return;
          }
          floorPlanRoomDraft.name = document.getElementById("floorplan-drawn-room-name").value;
          floorPlanRoomDraft.points.push(roundedPoint);
          render();
          return;
        }
        const electricalMarker = event.target.closest("[data-electrical-id]");
        const planFeatureMarker = event.target.closest("[data-plan-feature-id]");
        if (planFeatureMarker && activeView === "floorplan") {
          selectedFloorPlanWall = null;
          selectedPlanFeatureId = planFeatureMarker.dataset.planFeatureId;
          selectedPlanRoomId = planFeatureMarker.dataset.planFeatureRoom;
          selectedElectricalItemId = "";
          selectedPlumbingItemId = "";
          selectedPlanFeatureType = "";
          const room = data.rooms.find((item) => item.id === selectedPlanRoomId);
          const feature = room && (room.planFeatures || []).find((item) => item.id === selectedPlanFeatureId);
          if (feature) {
            selectedPlanLibraryCategory = planFeatureLibraryCategory(feature.type);
            planFeatureInputs.width = String(feature.width);
            planFeatureInputs.height = String(feature.height);
            planFeatureInputs.rotation = String(feature.rotation || 0);
            planFeatureInputs.color = safeColor(feature.color, PLAN_FEATURE_TYPES[feature.type].color);
          }
          render();
          return;
        }
        if (electricalMarker && activeView === "floorplan") {
          selectedFloorPlanWall = null;
          selectedElectricalItemId = electricalMarker.dataset.electricalId;
          selectedPlanRoomId = electricalMarker.dataset.electricalRoom;
          selectedPlumbingItemId = "";
          selectedPlanFeatureId = "";
          selectedElectricalType = "";
          selectedPlumbingType = "";
          selectedPlanFeatureType = "";
          selectedPlanPointIndex = 0;
          selectedPlanLibraryCategory = "Électricité";
          const room = data.rooms.find((item) => item.id === selectedPlanRoomId);
          const equipment = room && (room.electricalItems || []).find((item) => item.id === selectedElectricalItemId);
          if (equipment) {
            planFeatureInputs.width = String(equipment.width);
            planFeatureInputs.height = String(equipment.height);
            planFeatureInputs.rotation = String(equipment.rotation || 0);
          }
          render();
          return;
        }
        const shape = event.target.closest("[data-plan-room-shape]");
        if (shape && activeView === "floorplan") {
          const room = data.rooms.find((item) => item.id === shape.dataset.planRoomShape);
          if (activeElectricalRouteType && floorPlanRouteDraft) {
            if (!room || room.id !== floorPlanRouteDraft.roomId) {
              showToast("Le cheminement doit rester dans la pièce sélectionnée.");
              return;
            }
            const svg = shape.closest("svg");
            const cursorPoint = svg && floorPlanWorldPoint(svg, event, floorPlanTransform);
            const snap = cursorPoint && floorPlanSnapPoint(cursorPoint, room.floorPlanId, { includeObjects: false });
            const point = snap && snap.point;
            if (!point || !floorPlanContainsPoint(point, room.planPoints)) {
              showToast("Cliquez à l’intérieur de la pièce pour ajouter un point au cheminement.");
              return;
            }
            updateFloorPlanSnapIndicator(svg, snap);
            const candidate = {
              id: "draft",
              type: activeElectricalRouteType,
              points: [...floorPlanRouteDraft.points, point]
            };
            if (candidate.points.length > 1 && !validElectricalRoute(candidate, room.planPoints)) {
              showToast("Ce segment sortirait du contour de la pièce. Choisissez un autre point.");
              return;
            }
            floorPlanRouteDraft.points = candidate.points;
            render();
            return;
          }
          if ((selectedElectricalType || selectedPlumbingType || selectedPlanFeatureType) && room) {
            const svg = shape.closest("svg");
            const point = svg && floorPlanWorldPoint(svg, event, floorPlanTransform);
            const kind = selectedPlanFeatureType ? "feature" : selectedPlumbingType ? "plumbing" : "electrical";
            const type = selectedPlanFeatureType || selectedPlumbingType || selectedElectricalType;
            placePlanLibraryItem(room, kind, type, point);
            return;
          }
          if (room) {
            selectedRoomDetailId = room.id;
            activeView = "roomDetail";
          }
          render();
          return;
        }
        const plumbingMarker = event.target.closest("[data-plumbing-id]");
        if (plumbingMarker && activeView === "floorplan") {
          selectedFloorPlanWall = null;
          selectedPlumbingItemId = plumbingMarker.dataset.plumbingId;
          selectedPlanRoomId = plumbingMarker.dataset.plumbingRoom;
          selectedElectricalItemId = "";
          selectedPlanFeatureId = "";
          selectedElectricalType = "";
          selectedPlumbingType = "";
          selectedPlanFeatureType = "";
          selectedPlanPointIndex = 0;
          selectedPlanLibraryCategory = "Plomberie";
          const room = data.rooms.find((item) => item.id === selectedPlanRoomId);
          const equipment = room && (room.plumbingItems || []).find((item) => item.id === selectedPlumbingItemId);
          if (equipment) {
            planFeatureInputs.width = String(equipment.width);
            planFeatureInputs.height = String(equipment.height);
            planFeatureInputs.rotation = String(equipment.rotation || 0);
          }
          render();
          return;
        }
        const target = event.target.closest("button");
        if (!target) return;
        if (target.dataset.backFloorplan !== undefined) {
          activeView = "floorplan";
          render();
          return;
        }
        if (target.dataset.showRoomPlan !== undefined) {
          const room = data.rooms.find((item) => item.id === target.dataset.showRoomPlan);
          if (!room) return;
          selectedFloorPlanId = room.floorPlanId || selectedFloorPlanId;
          const roomPlan = data.floorPlans.find((item) => item.id === room.floorPlanId);
          if (roomPlan) selectedFloorLevel = roomPlan.floorLevel;
          selectedPlanRoomId = room.id;
          floorPlanOverviewMode = false;
          activeView = "floorplan";
          render();
          return;
        }
        if (target.dataset.exportRenovationList !== undefined) {
          const plan = data.floorPlans.find((item) => item.id === selectedRenovationPlanId);
          const planRooms = plan
            ? data.rooms.filter((room) => room.floorPlanId === plan.id &&
              Array.isArray(room.planPoints) && room.planPoints.length >= 3)
            : [];
          const result = buildRenovationShoppingList(planRooms);
          if (!plan || result.error || !result.rows.length) {
            showToast(result.error || "Aucun article à exporter pour ce plan.");
            return;
          }
          exportRenovationShoppingList(plan, result);
          showToast("La liste détaillée du plan a été exportée au format CSV.");
          return;
        }
        if (target.dataset.exportElectricalList !== undefined) {
          const plan = data.floorPlans.find((item) => item.id === selectedFloorPlanId);
          const planRooms = data.rooms.filter((room) => room.floorPlanId === selectedFloorPlanId &&
            Array.isArray(room.planPoints) && room.planPoints.length >= 3);
          if (!plan || !planRooms.some((room) =>
            (room.electricalItems || []).length || (room.electricalRoutes || []).length)) {
            showToast("Ajoutez au moins un repère ou un cheminement avant d’exporter la liste.");
            return;
          }
          exportElectricalList(plan, planRooms);
          showToast("La liste électrique du plan a été exportée au format CSV.");
          return;
        }
        if (target.dataset.startElectricalRoute !== undefined) {
          if (!selectedPlanRoomId) {
            showToast("Sélectionnez d’abord une pièce pour tracer un cheminement.");
            return;
          }
          if (activeElectricalRouteType && floorPlanRouteDraft && floorPlanRouteDraft.points.length) {
            showToast("Terminez ou annulez le cheminement en cours avant d’en commencer un autre.");
            return;
          }
          activateFloorPlanDrawingTool();
          activeElectricalRouteType = target.dataset.startElectricalRoute;
          floorPlanRouteDraft = { roomId: selectedPlanRoomId, type: activeElectricalRouteType, points: [] };
          selectedElectricalType = "";
          selectedPlumbingType = "";
          selectedPlanFeatureType = "";
          selectedElectricalItemId = "";
          selectedPlumbingItemId = "";
          render();
          return;
        }
        if (target.dataset.undoElectricalRoutePoint !== undefined) {
          if (!floorPlanRouteDraft || !floorPlanRouteDraft.points.length) return;
          floorPlanRouteDraft.points.pop();
          render();
          return;
        }
        if (target.dataset.cancelElectricalRoute !== undefined) {
          floorPlanRouteDraft = null;
          activeElectricalRouteType = "";
          floorPlanActiveTool = "select";
          render();
          return;
        }
        if (target.dataset.finishElectricalRoute !== undefined) {
          const room = data.rooms.find((item) => item.id === floorPlanRouteDraft.roomId);
          const route = room && {
            id: id(), type: floorPlanRouteDraft.type,
            points: floorPlanRouteDraft.points.map((point) => ({ ...point }))
          };
          if (!room || !route || !validElectricalRoute(route, room.planPoints)) {
            showToast("Ajoutez au moins deux points valides à l’intérieur de la pièce.");
            return;
          }
          const previousRoutes = room.electricalRoutes || [];
          room.electricalRoutes = [...previousRoutes, route];
          if (!saveData()) {
            room.electricalRoutes = previousRoutes;
            return;
          }
          floorPlanRouteDraft = null;
          activeElectricalRouteType = "";
          floorPlanActiveTool = "select";
          render();
          showToast((route.type === "cable" ? "Le cheminement de câble" : "Le cheminement de gaine") +
            " a été enregistré (" + formatQuantity(electricalRouteLength(route)) + " m).");
          return;
        }
        if (target.dataset.deleteElectricalRoute !== undefined) {
          const room = data.rooms.find((item) => item.id === selectedPlanRoomId);
          if (!room || !Array.isArray(room.electricalRoutes)) return;
          const previousRoutes = room.electricalRoutes;
          room.electricalRoutes = previousRoutes.filter((route) => route.id !== target.dataset.deleteElectricalRoute);
          if (room.electricalRoutes.length === previousRoutes.length) return;
          if (!saveData()) {
            room.electricalRoutes = previousRoutes;
            return;
          }
          render();
          showToast("Le cheminement électrique a été supprimé.");
          return;
        }
        if (target.dataset.selectElectricalType !== undefined) {
          const type = target.dataset.selectElectricalType;
          selectedElectricalType = selectedElectricalType === type ? "" : type;
          if (selectedElectricalType) activateFloorPlanDrawingTool();
          else if (!selectedPlumbingType && !selectedPlanFeatureType) floorPlanActiveTool = "select";
          selectedPlanLibraryCategory = "Électricité";
          selectedPlumbingType = "";
          selectedPlanFeatureType = "";
          selectedElectricalItemId = "";
          selectedPlumbingItemId = "";
          selectedPlanFeatureId = "";
          if (selectedElectricalType) {
            planFeatureInputs.width = String(ELECTRICAL_TYPES[type].width);
            planFeatureInputs.height = String(ELECTRICAL_TYPES[type].height);
            planFeatureInputs.rotation = "0";
          }
          render();
          return;
        }
        if (target.dataset.selectPlumbingType !== undefined) {
          const type = target.dataset.selectPlumbingType;
          selectedPlumbingType = selectedPlumbingType === type ? "" : type;
          if (selectedPlumbingType) activateFloorPlanDrawingTool();
          else if (!selectedElectricalType && !selectedPlanFeatureType) floorPlanActiveTool = "select";
          selectedPlanLibraryCategory = "Plomberie";
          selectedElectricalType = "";
          selectedPlanFeatureType = "";
          selectedPlumbingItemId = "";
          selectedElectricalItemId = "";
          selectedPlanFeatureId = "";
          if (selectedPlumbingType) {
            planFeatureInputs.width = String(PLUMBING_TYPES[type].width);
            planFeatureInputs.height = String(PLUMBING_TYPES[type].height);
            planFeatureInputs.rotation = "0";
          }
          render();
          return;
        }
        if (target.dataset.selectPlanFeature !== undefined) {
          const type = target.dataset.selectPlanFeature;
          selectedPlanFeatureType = selectedPlanFeatureType === type ? "" : type;
          if (selectedPlanFeatureType) activateFloorPlanDrawingTool();
          else if (!selectedElectricalType && !selectedPlumbingType) floorPlanActiveTool = "select";
          selectedPlanLibraryCategory = planFeatureLibraryCategory(type);
          selectedElectricalType = "";
          selectedPlumbingType = "";
          selectedElectricalItemId = "";
          selectedPlumbingItemId = "";
          selectedPlanFeatureId = "";
          if (selectedPlanFeatureType) {
            const definition = PLAN_FEATURE_TYPES[type];
            planFeatureInputs.width = String(definition.width);
            planFeatureInputs.height = String(definition.height);
            planFeatureInputs.color = definition.color;
          }
          render();
          return;
        }
        if (target.dataset.selectPlanFeatureItem !== undefined) {
          floorPlanActiveTool = "select";
          floorPlanPanMode = false;
          floorPlanMeasurePoints = [];
          selectedFloorPlanWall = null;
          selectedPlanFeatureId = target.dataset.selectPlanFeatureItem;
          selectedPlanFeatureType = "";
          selectedElectricalItemId = "";
          selectedPlumbingItemId = "";
          const room = data.rooms.find((item) => item.id === selectedPlanRoomId);
          const feature = room && (room.planFeatures || []).find((item) => item.id === selectedPlanFeatureId);
          if (feature) {
            selectedPlanLibraryCategory = planFeatureLibraryCategory(feature.type);
            planFeatureInputs.width = String(feature.width);
            planFeatureInputs.height = String(feature.height);
            planFeatureInputs.rotation = String(feature.rotation || 0);
            planFeatureInputs.color = safeColor(feature.color, PLAN_FEATURE_TYPES[feature.type].color);
          }
          render();
          return;
        }
        if (target.dataset.deletePlanFeature !== undefined) {
          const room = data.rooms.find((item) => item.id === selectedPlanRoomId);
          if (!room || !Array.isArray(room.planFeatures)) return;
          const previousItems = room.planFeatures;
          room.planFeatures = previousItems.filter((item) => item.id !== target.dataset.deletePlanFeature);
          if (room.planFeatures.length === previousItems.length) return;
          if (!saveData()) {
            room.planFeatures = previousItems;
            return;
          }
          selectedPlanFeatureId = "";
          render();
          showToast("La mesure du plan a été supprimée.");
          return;
        }
        if (target.dataset.selectElectricalItem !== undefined) {
          floorPlanActiveTool = "select";
          floorPlanPanMode = false;
          floorPlanMeasurePoints = [];
          selectedFloorPlanWall = null;
          selectedElectricalItemId = target.dataset.selectElectricalItem;
          selectedPlumbingItemId = "";
          selectedPlanFeatureId = "";
          selectedElectricalType = "";
          selectedPlanLibraryCategory = "Électricité";
          const room = data.rooms.find((item) => item.id === selectedPlanRoomId);
          const item = room && (room.electricalItems || []).find((entry) => entry.id === selectedElectricalItemId);
          if (item) {
            planFeatureInputs.width = String(item.width);
            planFeatureInputs.height = String(item.height);
            planFeatureInputs.rotation = String(item.rotation || 0);
          }
          render();
          return;
        }
        if (target.dataset.selectPlumbingItem !== undefined) {
          floorPlanActiveTool = "select";
          floorPlanPanMode = false;
          floorPlanMeasurePoints = [];
          selectedFloorPlanWall = null;
          selectedPlumbingItemId = target.dataset.selectPlumbingItem;
          selectedElectricalItemId = "";
          selectedPlanFeatureId = "";
          selectedPlumbingType = "";
          selectedPlanLibraryCategory = "Plomberie";
          const room = data.rooms.find((item) => item.id === selectedPlanRoomId);
          const item = room && (room.plumbingItems || []).find((entry) => entry.id === selectedPlumbingItemId);
          if (item) {
            planFeatureInputs.width = String(item.width);
            planFeatureInputs.height = String(item.height);
            planFeatureInputs.rotation = String(item.rotation || 0);
          }
          render();
          return;
        }
        if (target.dataset.startFloorplanCalibration !== undefined) {
          floorPlanCalibrationPoints = [];
          floorPlanCalibrationMode = !floorPlanCalibrationMode;
          if (floorPlanCalibrationMode) activateFloorPlanDrawingTool();
          else floorPlanActiveTool = "select";
          selectedElectricalType = "";
          selectedPlumbingType = "";
          selectedPlanFeatureType = "";
          activeElectricalRouteType = "";
          floorPlanRouteDraft = null;
          render();
          return;
        }
        if (target.dataset.startFloorplanRoomDrawing !== undefined) {
          if (floorPlanRoomDraft && floorPlanRoomDraft.planId === selectedFloorPlanId) {
            floorPlanRoomDraft = null;
            floorPlanActiveTool = "select";
            showToast("Le tracé de la pièce a été annulé.");
          } else {
            activateFloorPlanDrawingTool();
            floorPlanRoomDraft = {
              planId: selectedFloorPlanId,
              points: [],
              name: document.getElementById("floorplan-drawn-room-name").value
            };
            selectedElectricalType = "";
            selectedPlumbingType = "";
            activeElectricalRouteType = "";
            floorPlanRouteDraft = null;
            floorPlanCalibrationMode = false;
            floorPlanCalibrationPoints = [];
            showToast("Cliquez sur chaque angle de la pièce, dans l’ordre, puis terminez le contour.");
          }
          render();
          return;
        }
        if (target.dataset.undoFloorplanRoomPoint !== undefined) {
          if (floorPlanRoomDraft && floorPlanRoomDraft.points.length) {
            floorPlanRoomDraft.points.pop();
            render();
          }
          return;
        }
        if (target.dataset.finishFloorplanRoom !== undefined) {
          finishFloorPlanRoomDraft();
          return;
        }
        if (target.dataset.importFloorplans !== undefined) {
          document.getElementById("plan-import-file-input").click();
          return;
        }
        if (target.dataset.exportFloorplanPdf !== undefined) {
          const plan = data.floorPlans.find((item) => item.id === selectedFloorPlanId);
          if (plan) exportFloorPlanPdf(plan);
          return;
        }
        if (target.dataset.applyFloorplanCalibration !== undefined) {
          const plan = data.floorPlans.find((item) => item.id === selectedFloorPlanId);
          const distance = Number(document.getElementById("floorplan-calibration-distance").value);
          applyFloorPlanCalibration(plan, distance);
          return;
        }
        if (target.dataset.deleteElectricalItem !== undefined) {
          const room = data.rooms.find((item) => item.id === selectedPlanRoomId);
          if (!room || !Array.isArray(room.electricalItems)) return;
          const previousItems = room.electricalItems;
          room.electricalItems = previousItems.filter((item) => item.id !== target.dataset.deleteElectricalItem);
          if (room.electricalItems.length === previousItems.length) return;
          if (!saveData()) {
            room.electricalItems = previousItems;
            return;
          }
          selectedElectricalItemId = "";
          render();
          showToast("Le repère électrique a été supprimé.");
          return;
        }
        if (target.dataset.deletePlumbingItem !== undefined) {
          const room = data.rooms.find((item) => item.id === selectedPlanRoomId);
          if (!room || !Array.isArray(room.plumbingItems)) return;
          const previousItems = room.plumbingItems;
          room.plumbingItems = previousItems.filter((item) => item.id !== target.dataset.deletePlumbingItem);
          if (room.plumbingItems.length === previousItems.length) return;
          if (!saveData()) {
            room.plumbingItems = previousItems;
            return;
          }
          selectedPlumbingItemId = "";
          render();
          showToast("Le repère de plomberie a été supprimé.");
          return;
        }
        if (target.dataset.createFloorplan !== undefined) {
          const field = document.getElementById("floorplan-new-plan-name");
          const name = field.value.trim();
          if (!name || name.length > 60) {
            showToast("Saisissez un nom de plan de 1 à 60 caractères.");
            return;
          }
          if (data.floorPlans.some((plan) => plan.name.localeCompare(name, "fr", { sensitivity: "base" }) === 0)) {
            showToast("Un plan porte déjà ce nom.");
            return;
          }
          const plan = {
            id: id(), name, floorLevel: selectedFloorLevel, projectId: "",
            electricalMethod: "trace", createdAt: new Date().toISOString()
          };
          const previousData = data;
          const previousPlanId = selectedFloorPlanId;
          const previousRoomId = selectedPlanRoomId;
          data = { ...data, floorPlans: [...data.floorPlans, plan] };
          selectedFloorPlanId = plan.id;
          selectedPlanRoomId = "";
          selectedElectricalItemId = "";
          selectedPlumbingItemId = "";
          selectedElectricalType = "";
          selectedPlumbingType = "";
          floorPlanRoomDraft = null;
          floorPlanCalibrationMode = false;
          floorPlanCalibrationPoints = [];
          if (!saveData()) {
            data = previousData;
            selectedFloorPlanId = previousPlanId;
            selectedPlanRoomId = previousRoomId;
            return;
          }
          resetFloorPlanEditingState();
          render();
          showToast("Le plan « " + name + " » a été créé et enregistré.");
          return;
        }
        if (target.dataset.renameFloorplan !== undefined) {
          const plan = data.floorPlans.find((item) => item.id === selectedFloorPlanId);
          const name = document.getElementById("floorplan-rename").value.trim();
          if (!plan || !name || name.length > 60) {
            showToast("Saisissez un nom de plan de 1 à 60 caractères.");
            return;
          }
          if (data.floorPlans.some((item) => item.id !== plan.id &&
            item.name.localeCompare(name, "fr", { sensitivity: "base" }) === 0)) {
            showToast("Un autre plan porte déjà ce nom.");
            return;
          }
          const previousData = data;
          data = { ...data, floorPlans: data.floorPlans.map((item) => item.id === plan.id ? { ...item, name } : item) };
          if (!saveData()) {
            data = previousData;
            return;
          }
          render();
          showToast("Le plan a été renommé.");
          return;
        }
        if (target.dataset.deleteFloorplan !== undefined) {
          const plan = data.floorPlans.find((item) => item.id === selectedFloorPlanId);
          if (!plan || !window.confirm("Supprimer le plan « " + plan.name + " » ? Les fiches des pièces resteront dans votre liste, mais les repères du plan seront supprimés.")) return;
          const previousData = data;
          const previousRoomId = selectedPlanRoomId;
          data = {
            ...data,
            floorPlans: data.floorPlans.filter((item) => item.id !== plan.id),
            planDocuments: (data.planDocuments || []).filter((document) =>
              data.floorPlans.some((item) => item.id !== plan.id && item.documentId === document.id)),
            rooms: data.rooms.map((room) => {
              if (room.floorPlanId !== plan.id) return room;
              const { floorPlanId, planPoints, electricalItems, plumbingItems, planFeatures, electricalRoutes, ...savedRoom } = room;
              return savedRoom;
            })
          };
          selectedFloorPlanId = "";
          selectedPlanRoomId = "";
          selectedFloorPlanWall = null;
          selectedElectricalItemId = "";
          selectedPlumbingItemId = "";
          selectedElectricalType = "";
          selectedPlumbingType = "";
          activeElectricalRouteType = "";
          floorPlanRouteDraft = null;
          floorPlanRoomDraft = null;
          floorPlanCalibrationMode = false;
          floorPlanCalibrationPoints = [];
          if (!saveData()) {
            data = previousData;
            selectedFloorPlanId = plan.id;
            selectedPlanRoomId = previousRoomId;
            return;
          }
          render();
          showToast("Le plan a été supprimé; les fiches des pièces sont conservées.");
          return;
        }
        if (target.dataset.createPlanRoom !== undefined) {
          const name = document.getElementById("floorplan-room-name").value.trim();
          const length = Number(document.getElementById("floorplan-room-length").value);
          const width = Number(document.getElementById("floorplan-room-width").value);
          const plan = data.floorPlans.find((item) => item.id === selectedFloorPlanId);
          if (!plan || !name || name.length > 40 ||
            !Number.isFinite(length) || length < 0.1 || length > 1000 ||
            !Number.isFinite(width) || width < 0.1 || width > 1000) {
            showToast("Saisissez un nom et des dimensions valides entre 0,1 et 1 000 m.");
            return;
          }
          if (data.rooms.some((room) => room.name.localeCompare(name, "fr", { sensitivity: "base" }) === 0)) {
            showToast("Une pièce porte déjà ce nom. Choisissez un nom différent.");
            return;
          }
          const existingPoints = data.rooms
            .filter((room) => room.floorPlanId === plan.id && Array.isArray(room.planPoints))
            .flatMap((room) => room.planPoints);
          const origin = existingPoints.length
            ? existingPoints.reduce((bounds, point) => ({
              x: Math.max(bounds.x, point.x),
              y: Math.min(bounds.y, point.y)
            }), { x: -Infinity, y: Infinity })
            : { x: -1, y: 0 };
          const points = [
            { x: origin.x + 1, y: origin.y }, { x: origin.x + 1 + length, y: origin.y },
            { x: origin.x + 1 + length, y: origin.y + width }, { x: origin.x + 1, y: origin.y + width }
          ];
          if (!validFloorPlanPolygon(points)) {
            showToast("La pièce dépasse les limites de dessin (±1 000 m). Réduisez ses dimensions ou déplacez les autres pièces.");
            return;
          }
          const measurements = floorPlanMeasurements(points);
          const room = {
            id: id(), name, floorPlanId: plan.id, planPoints: points,
            length: Number(measurements.length.toFixed(2)),
            width: Number(measurements.width.toFixed(2)),
            height: null,
            surface: Number(measurements.area.toFixed(2)),
            description: "", beforePhoto: "", afterPhoto: "", electricalItems: [], plumbingItems: [], planFeatures: [],
            electricalRoutes: [], openingsArea: 0
          };
          const previousData = data;
          const previousRoomId = selectedPlanRoomId;
          data = { ...data, rooms: [...data.rooms, room] };
          selectedPlanRoomId = room.id;
          selectedPlanPointIndex = 0;
          if (!saveData()) {
            data = previousData;
            selectedPlanRoomId = previousRoomId;
            return;
          }
          render();
          showToast("La pièce « " + name + " » a été ajoutée au plan.");
          return;
        }
        if (target.dataset.selectPlanRoom) {
          if (selectedPlanRoomId !== target.dataset.selectPlanRoom) {
            activeElectricalRouteType = "";
            floorPlanRouteDraft = null;
            selectedFloorPlanWall = null;
          }
          selectedPlanRoomId = target.dataset.selectPlanRoom;
          selectedPlanPointIndex = 0;
          selectedElectricalItemId = "";
          selectedPlumbingItemId = "";
          render();
          return;
        }
        if (target.dataset.addFloorplanAngle !== undefined || target.dataset.removeFloorplanAngle !== undefined ||
          target.dataset.applyFloorplanInteriorAngle !== undefined || target.dataset.deletePlanRoom) {
          const room = data.rooms.find((item) => item.id === selectedPlanRoomId);
          if (!room || !Array.isArray(room.planPoints)) return;
          const points = room.planPoints.map((point) => ({ ...point }));
          if (target.dataset.addFloorplanAngle !== undefined) {
            const index = Math.max(0, Math.min(selectedPlanPointIndex, points.length - 1));
            const nextIndex = (index + 1) % points.length;
            const start = points[index];
            const end = points[nextIndex];
            points.splice(index + 1, 0, {
              x: (start.x + end.x) / 2,
              y: (start.y + end.y) / 2
            });
            const previousSelectedPointIndex = selectedPlanPointIndex;
            selectedPlanPointIndex = index + 1;
            const previousSelectedWall = selectedFloorPlanWall;
            selectedFloorPlanWall = { roomId: room.id, edgeIndex: index + 1 };
            if (!commitFloorPlanRoomPoints(room, points,
              "Un angle a été ajouté. Déplacez-le ou saisissez la longueur du mur.",
              roomWallSettingsAfterInsert(room, index))) {
              selectedFloorPlanWall = previousSelectedWall;
              selectedPlanPointIndex = previousSelectedPointIndex;
            }
            return;
          }
          if (target.dataset.removeFloorplanAngle !== undefined) {
            if (points.length <= 3) {
              showToast("Une pièce doit conserver au moins trois angles.");
              return;
            }
            const wallSettings = roomWallSettingsAfterRemove(room, selectedPlanPointIndex);
            const mergedWallIndex = selectedPlanPointIndex === 0
              ? points.length - 2
              : selectedPlanPointIndex - 1;
            const previousSelectedPointIndex = selectedPlanPointIndex;
            points.splice(selectedPlanPointIndex, 1);
            selectedPlanPointIndex = Math.min(selectedPlanPointIndex, points.length - 1);
            const previousSelectedWall = selectedFloorPlanWall;
            selectedFloorPlanWall = { roomId: room.id, edgeIndex: mergedWallIndex };
            if (!commitFloorPlanRoomPoints(room, points,
              "L’angle a été supprimé et le plan enregistré.", wallSettings)) {
              selectedFloorPlanWall = previousSelectedWall;
              selectedPlanPointIndex = previousSelectedPointIndex;
            }
            return;
          }
          if (target.dataset.applyFloorplanInteriorAngle !== undefined) {
            const angle = Number(document.getElementById("floorplan-interior-angle").value);
            if (!Number.isFinite(angle) || angle < 1 || angle > 359) {
              showToast("Saisissez un angle intérieur compris entre 1° et 359°.");
              return;
            }
            const index = Math.max(0, Math.min(selectedPlanPointIndex, points.length - 1));
            const previous = points[(index - 1 + points.length) % points.length];
            const current = points[index];
            const nextIndex = (index + 1) % points.length;
            const next = points[nextIndex];
            const outgoingLength = Math.hypot(next.x - current.x, next.y - current.y);
            const incomingDirection = Math.atan2(current.y - previous.y, current.x - previous.x);
            const orientation = floorPlanOrientation(points);
            const outgoingDirection = incomingDirection + orientation * (180 - angle) * Math.PI / 180;
            points[nextIndex] = {
              x: current.x + outgoingLength * Math.cos(outgoingDirection),
              y: current.y + outgoingLength * Math.sin(outgoingDirection)
            };
            commitFloorPlanRoomPoints(room, points, "L’angle intérieur a été appliqué et le plan enregistré.");
            return;
          }
          if (target.dataset.deletePlanRoom) {
            const linkedProjects = roomProjects(room);
            const warning = linkedProjects.length
              ? " " + linkedProjects.length + " projet(s) lié(s) seront conservés sans pièce attribuée."
              : "";
            if (!window.confirm("Supprimer la pièce « " + room.name + " » du plan et de la liste des pièces ?" + warning)) return;
            const previousData = data;
            const previousRoomId = selectedPlanRoomId;
            data = {
              ...data,
              rooms: data.rooms.filter((item) => item.id !== room.id),
              projects: data.projects.map((project) => project.room &&
                project.room.localeCompare(room.name, "fr", { sensitivity: "base" }) === 0
                ? { ...project, room: "" }
                : project)
            };
            selectedPlanRoomId = "";
            activeElectricalRouteType = "";
            floorPlanRouteDraft = null;
            if (!saveData()) {
              data = previousData;
              selectedPlanRoomId = previousRoomId;
              return;
            }
            render();
            showToast("La pièce a été supprimée du plan et de la liste.");
          }
          return;
        }
        if (target.dataset.savePlacoCalculation !== undefined) {
          const projectId = document.getElementById("placo-project-select").value;
          const project = data.projects.find((item) => item.id === projectId);
          const results = updatePlacoCalculator();
          if (!project || !results) {
            showToast("Choisissez un projet et vérifiez les mesures avant d’enregistrer le calcul.");
            return;
          }
          const room = data.rooms.find((item) => item.id === placoInputs.roomId);
          const record = {
            id: id(),
            projectId,
            name: "Calcul placo — " + (room ? room.name : project.name),
            createdAt: new Date().toISOString(),
            inputs: { ...placoInputs },
            results
          };
          const previousData = data;
          data = { ...data, placoCalculations: [record, ...(data.placoCalculations || [])] };
          if (!saveData()) {
            data = previousData;
            return;
          }
          render();
          showToast("Le calcul placo a été enregistré dans le projet « " + project.name + " ».");
        }
        if (target.dataset.deletePlacoCalculation) {
          const calculation = (data.placoCalculations || []).find((item) => item.id === target.dataset.deletePlacoCalculation);
          if (calculation && window.confirm("Supprimer ce calcul placo enregistré ?")) {
            const previousData = data;
            data = {
              ...data,
              placoCalculations: data.placoCalculations.filter((item) => item.id !== calculation.id)
            };
            if (!saveData()) {
              data = previousData;
              return;
            }
            render();
            showToast("Le calcul placo enregistré a été supprimé.");
          }
        }
        if (target.dataset.navigate) {
          activeView = target.dataset.navigate;
          render();
        }
        if (target.dataset.action === "new-project") openProjectDialog();
        if (target.dataset.action === "new-task") openTaskDialog();
        if (target.dataset.action === "new-expense") openExpenseDialog();
        if (target.dataset.action === "new-room") openRoomDialog();
        if (target.dataset.action === "new-material") openMaterialDialog();
        if (target.dataset.action === "new-journal") openJournalDialog();
        if (target.dataset.editRoom) {
          const room = data.rooms.find((item) => item.id === target.dataset.editRoom);
          if (room) openRoomDialog(room);
        }
        if (target.dataset.deleteRoom) {
          const room = data.rooms.find((item) => item.id === target.dataset.deleteRoom);
          if (room) {
            const linkedProjects = roomProjects(room);
            const warning = linkedProjects.length
              ? " " + linkedProjects.length + " projet(s) lié(s) seront conservés sans pièce attribuée."
              : "";
            if (!window.confirm("Supprimer la pièce « " + room.name + " » ?" + warning)) return;
            data.projects.forEach((project) => {
              if (project.room && project.room.localeCompare(room.name, "fr", { sensitivity: "base" }) === 0) {
                project.room = "";
              }
            });
            data.rooms = data.rooms.filter((item) => item.id !== room.id);
            if (!saveData()) return;
            render();
            showToast(linkedProjects.length
              ? "Pièce supprimée. Les projets associés ont été conservés sans pièce."
              : "La pièce a été supprimée.");
          }
        }
        if (target.dataset.editProject) {
          const project = data.projects.find((item) => item.id === target.dataset.editProject);
          if (project) openProjectDialog(project);
        }
        if (target.dataset.deleteProject) {
          const project = data.projects.find((item) => item.id === target.dataset.deleteProject);
          if (project) {
            const taskCount = tasksFor(project.id).length;
            const expenseCount = expensesFor(project.id).length;
            const materialCount = materialsFor(project.id).length;
            const journalCount = journalFor(project.id).length;
            const placoCount = (data.placoCalculations || []).filter((item) => item.projectId === project.id).length;
            const relatedData = taskCount || expenseCount || materialCount || journalCount || placoCount
              ? " " + taskCount + " tâche(s), " + expenseCount + " dépense(s), " + materialCount + " matériau(x), " + journalCount + " note(s) de journal et " + placoCount + " calcul(s) placo associé(s) seront également supprimés."
              : "";
            if (!window.confirm("Supprimer le projet « " + project.name + " » ?" + relatedData)) return;
            data.projects = data.projects.filter((item) => item.id !== project.id);
            data.tasks = data.tasks.filter((task) => task.projectId !== project.id);
            data.expenses = data.expenses.filter((expense) => expense.projectId !== project.id);
            data.materials = data.materials.filter((material) => material.projectId !== project.id);
            data.journal = data.journal.filter((entry) => entry.projectId !== project.id);
            data.placoCalculations = (data.placoCalculations || []).filter((item) => item.projectId !== project.id);
            data.floorPlans = data.floorPlans.map((plan) =>
              plan.projectId === project.id ? { ...plan, projectId: "" } : plan);
            if (selectedProject === project.id) selectedProject = "all";
            if (selectedMaterialProject === project.id) selectedMaterialProject = "all";
            if (selectedJournalProject === project.id) selectedJournalProject = "all";
            if (!saveData()) return;
            render();
            showToast("Le projet et ses éléments associés ont été supprimés.");
          }
        }
        if (target.dataset.editTask) {
          const task = data.tasks.find((item) => item.id === target.dataset.editTask);
          if (task) openTaskDialog(task);
        }
        if (target.dataset.deleteTask) {
          const task = data.tasks.find((item) => item.id === target.dataset.deleteTask);
          if (task) {
            if (!window.confirm("Supprimer la tâche « " + task.title + " » ?")) return;
            data.tasks = data.tasks.filter((item) => item.id !== task.id);
            if (!saveData()) return;
            render();
            showToast("La tâche a été supprimée.");
          }
        }
        if (target.dataset.editExpense) {
          const expense = data.expenses.find((item) => item.id === target.dataset.editExpense);
          if (expense) openExpenseDialog(expense);
        }
        if (target.dataset.deleteExpense) {
          const expense = data.expenses.find((item) => item.id === target.dataset.deleteExpense);
          if (expense) {
            if (!window.confirm("Supprimer la dépense « " + expense.title + " » ?")) return;
            data.expenses = data.expenses.filter((item) => item.id !== expense.id);
            if (!saveData()) return;
            render();
            showToast("La dépense a été supprimée et le budget recalculé.");
          }
        }
        if (target.dataset.editMaterial) {
          const material = data.materials.find((item) => item.id === target.dataset.editMaterial);
          if (material) openMaterialDialog(material);
        }
        if (target.dataset.deleteMaterial) {
          const material = data.materials.find((item) => item.id === target.dataset.deleteMaterial);
          if (material) {
            if (!window.confirm("Supprimer le matériau « " + material.name + " » ?")) return;
            data.materials = data.materials.filter((item) => item.id !== material.id);
            if (!saveData()) return;
            render();
            showToast("Le matériau a été supprimé.");
          }
        }
        if (target.dataset.editJournal) {
          const entry = data.journal.find((item) => item.id === target.dataset.editJournal);
          if (entry) openJournalDialog(entry);
        }
        if (target.dataset.deleteJournal) {
          const entry = data.journal.find((item) => item.id === target.dataset.deleteJournal);
          if (entry) {
            if (!window.confirm("Supprimer la note « " + entry.title + " » ?")) return;
            data.journal = data.journal.filter((item) => item.id !== entry.id);
            if (!saveData()) return;
            render();
            showToast("La note a été supprimée du journal.");
          }
        }
        if (target.dataset.openPlanning) {
          selectedProject = target.dataset.openPlanning;
          activeView = "planning";
          render();
        }
      });
      content.addEventListener("wheel", (event) => {
        const canvas = event.target.closest("#floorplan-canvas");
        if (!canvas || activeView !== "floorplan") return;
        event.preventDefault();
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const anchor = {
          x: (event.clientX - rect.left) * 800 / rect.width,
          y: (event.clientY - rect.top) * 500 / rect.height
        };
        zoomFloorPlanView(floorPlanView.zoom * (event.deltaY < 0 ? 1.12 : 1 / 1.12), anchor);
      }, { passive: false });
      document.addEventListener("fullscreenchange", updateFloorPlanViewControls);
      document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape") return;
        const layout = document.getElementById("floorplan-layout");
        if (layout && layout.classList.contains("floorplan-fullscreen") && !document.fullscreenElement) {
          layout.classList.remove("floorplan-fullscreen");
          updateFloorPlanViewControls();
        }
      });
      content.addEventListener("pointerdown", (event) => {
        const canvas = event.target.closest("#floorplan-canvas");
        const middleButtonPan = activeView === "floorplan" && event.pointerType === "mouse" &&
          event.button === 1 && Boolean(canvas);
        if (activeView === "floorplan" && canvas &&
          (floorPlanCurrentTool() === "pan" || middleButtonPan)) {
          const rect = canvas.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          floorPlanPanDrag = {
            pointerId: event.pointerId,
            startClientX: event.clientX,
            startClientY: event.clientY,
            startPanX: floorPlanView.panX,
            startPanY: floorPlanView.panY,
            width: rect.width,
            height: rect.height
          };
          canvas.setPointerCapture(event.pointerId);
          event.preventDefault();
          return;
        }
        if (floorPlanCurrentTool() === "measure") return;
        if (floorPlanCalibrationMode && event.target.closest("#floorplan-canvas")) return;
        const handle = event.target.closest("[data-plan-point]");
        const shape = event.target.closest("[data-plan-room-shape]");
        const objectHandle = event.target.closest("[data-plan-object-handle]");
        const electricalMarker = event.target.closest("[data-electrical-id]");
        const plumbingMarker = event.target.closest("[data-plumbing-id]");
        const planFeatureMarker = event.target.closest("[data-plan-feature-id]");
        const marker = electricalMarker || plumbingMarker || planFeatureMarker;
        const rotateByTool = floorPlanCurrentTool() === "rotate" && Boolean(marker) && !objectHandle;
        if (floorPlanCurrentTool() === "rotate" && !marker) return;
        if ((!handle && !shape && !marker) || activeView !== "floorplan") return;
        if (marker) {
          const isPlumbing = Boolean(plumbingMarker);
          const isFeature = Boolean(planFeatureMarker);
          const roomId = isFeature ? planFeatureMarker.dataset.planFeatureRoom :
            isPlumbing ? plumbingMarker.dataset.plumbingRoom : electricalMarker.dataset.electricalRoom;
          const itemId = isFeature ? planFeatureMarker.dataset.planFeatureId :
            isPlumbing ? plumbingMarker.dataset.plumbingId : electricalMarker.dataset.electricalId;
          const room = data.rooms.find((item) => item.id === roomId);
          const svg = marker.closest("svg");
          if (!room || !svg) return;
          selectedFloorPlanWall = null;
          selectedPlanRoomId = room.id;
          if (isFeature) {
            selectedPlanFeatureId = itemId;
            selectedPlanFeatureType = "";
            const feature = (room.planFeatures || []).find((entry) => entry.id === itemId);
            if (feature) selectedPlanLibraryCategory = planFeatureLibraryCategory(feature.type);
            selectedElectricalItemId = "";
            selectedPlumbingItemId = "";
          } else if (isPlumbing) {
            selectedPlumbingItemId = itemId;
            selectedPlumbingType = "";
            selectedPlanLibraryCategory = "Plomberie";
            selectedElectricalItemId = "";
            selectedPlanFeatureId = "";
          } else {
            selectedElectricalItemId = itemId;
            selectedElectricalType = "";
            selectedPlanLibraryCategory = "Électricité";
            selectedPlumbingItemId = "";
            selectedPlanFeatureId = "";
          }
          if (!rotateByTool && floorPlanActiveTool !== "rotate") {
            floorPlanActiveTool = "select";
            floorPlanPanMode = false;
          }
          const startPoint = floorPlanWorldPoint(svg, event, floorPlanTransform);
          if (!startPoint) return;
          const items = isFeature ? room.planFeatures : isPlumbing ? room.plumbingItems : room.electricalItems;
          const item = (items || []).find((entry) => entry.id === itemId);
          const screenPoint = (objectHandle || rotateByTool) && floorPlanLocalPoint(svg, event.clientX, event.clientY);
          const itemScreenPoint = (objectHandle || rotateByTool) && item && floorPlanScreenPoint(item, floorPlanTransform);
          const itemRotation = Number(item && item.rotation || 0) * Math.PI / 180;
          const pointerDeltaX = screenPoint && itemScreenPoint ? screenPoint.x - itemScreenPoint.x : 0;
          const pointerDeltaY = screenPoint && itemScreenPoint ? screenPoint.y - itemScreenPoint.y : 0;
          floorPlanDrag = {
            pointerId: event.pointerId,
            roomId: room.id,
            mode: isFeature ? "feature" : isPlumbing ? "plumbing" : "electrical",
            handleType: objectHandle ? objectHandle.dataset.planObjectHandle : rotateByTool ? "rotate" : "",
            markerId: itemId,
            startPoint,
            startPointerAngle: screenPoint && itemScreenPoint
              ? Math.atan2(pointerDeltaY, pointerDeltaX) * 180 / Math.PI
              : 0,
            startResizeLocalPoint: screenPoint && itemScreenPoint ? {
              x: pointerDeltaX * Math.cos(itemRotation) + pointerDeltaY * Math.sin(itemRotation),
              y: -pointerDeltaX * Math.sin(itemRotation) + pointerDeltaY * Math.cos(itemRotation)
            } : null,
            originalMarker: item ? { ...item } : null
          };
          svg.setPointerCapture(event.pointerId);
          svg.classList.toggle("dragging-object", !objectHandle);
          svg.classList.toggle("rotating-object", floorPlanDrag.handleType === "rotate");
          svg.classList.toggle("resizing-object", floorPlanDrag.handleType === "resize");
          updateFloorPlanCanvas(room, floorPlanTransform);
          event.preventDefault();
          return;
        }
        if (floorPlanRoomDraft) return;
        if (!handle && (selectedElectricalType || selectedPlumbingType || selectedPlanFeatureType ||
          activeElectricalRouteType)) return;
        const roomId = shape ? shape.dataset.planRoomShape : selectedPlanRoomId;
        const room = data.rooms.find((item) => item.id === roomId);
        const svg = (handle || shape).closest("svg");
        if (!room || !svg) return;
        if (shape) {
          selectedPlanRoomId = room.id;
          selectedPlanPointIndex = 0;
          selectedElectricalItemId = "";
          selectedPlumbingItemId = "";
          selectedPlanFeatureId = "";
          if (floorPlanActiveTool !== "rotate") floorPlanActiveTool = "select";
        }
        if (handle) selectedPlanPointIndex = Number(handle.dataset.planPoint);
        const startPoint = floorPlanWorldPoint(svg, event, floorPlanTransform);
        if (!startPoint) return;
        floorPlanDrag = {
          pointerId: event.pointerId,
          roomId: room.id,
          mode: handle ? "point" : "room",
          pointIndex: selectedPlanPointIndex,
          startPoint,
          startClientX: event.clientX,
          startClientY: event.clientY,
          originalRoom: {
            planPoints: room.planPoints.map((point) => ({ ...point })),
            electricalItems: (room.electricalItems || []).map((item) => ({ ...item })),
            plumbingItems: (room.plumbingItems || []).map((item) => ({ ...item })),
            planFeatures: (room.planFeatures || []).map((item) => ({ ...item })),
            electricalRoutes: (room.electricalRoutes || []).map((route) => ({
              ...route, points: route.points.map((point) => ({ ...point }))
            })),
            surface: room.surface,
            length: room.length,
            width: room.width
          }
        };
        svg.setPointerCapture(event.pointerId);
        svg.classList.add("dragging-object");
        updateFloorPlanCanvas(room, floorPlanTransform);
        event.preventDefault();
      });
      content.addEventListener("keydown", (event) => {
        const wallDimension = event.target.closest("[data-plan-wall-measurement]");
        if (wallDimension && !floorPlanRoomDraft && !floorPlanRouteDraft &&
          !floorPlanCalibrationMode && !selectedElectricalType && !selectedPlumbingType &&
          !selectedPlanFeatureType && !activeElectricalRouteType &&
          (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          openFloorPlanWallMeasurementEditor(
            wallDimension.dataset.planWallMeasurement,
            Number(wallDimension.dataset.planWallIndex)
          );
          return;
        }
        const insulationWall = event.target.closest("[data-insulation-wall]");
        if (insulationWall && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          selectedInsulationRoomId = insulationWall.dataset.insulationRoom;
          selectedInsulationWallIndex = Number(insulationWall.dataset.insulationWall);
          render();
          return;
        }
        const angleDimension = event.target.closest("[data-plan-angle-room]");
        if (angleDimension && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          const room = data.rooms.find((item) => item.id === angleDimension.dataset.planAngleRoom);
          const angleIndex = Number(angleDimension.dataset.planAngleIndex);
          if (!room || !Number.isInteger(angleIndex) || angleIndex < 0 || angleIndex >= room.planPoints.length) return;
          selectedPlanRoomId = room.id;
          selectedPlanPointIndex = angleIndex;
          render();
          return;
        }
        const electricalMarker = event.target.closest("[data-electrical-id]");
        const plumbingMarker = event.target.closest("[data-plumbing-id]");
        const planFeatureMarker = event.target.closest("[data-plan-feature-id]");
        const marker = electricalMarker || plumbingMarker || planFeatureMarker;
        if (marker && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          if (planFeatureMarker) {
            selectedFloorPlanWall = null;
            selectedPlanFeatureId = planFeatureMarker.dataset.planFeatureId;
            selectedPlanRoomId = planFeatureMarker.dataset.planFeatureRoom;
            selectedPlanFeatureType = "";
            selectedElectricalType = "";
            selectedPlumbingType = "";
            const room = data.rooms.find((item) => item.id === selectedPlanRoomId);
            const feature = room && (room.planFeatures || []).find((item) => item.id === selectedPlanFeatureId);
            if (feature) {
              selectedPlanLibraryCategory = planFeatureLibraryCategory(feature.type);
              planFeatureInputs.width = String(feature.width);
              planFeatureInputs.height = String(feature.height);
              planFeatureInputs.rotation = String(feature.rotation || 0);
              planFeatureInputs.color = safeColor(feature.color, PLAN_FEATURE_TYPES[feature.type].color);
            }
            render();
            return;
          }
          const isPlumbing = Boolean(plumbingMarker);
          selectedFloorPlanWall = null;
          if (isPlumbing) {
            selectedPlumbingItemId = plumbingMarker.dataset.plumbingId;
            selectedPlanRoomId = plumbingMarker.dataset.plumbingRoom;
            selectedElectricalItemId = "";
            selectedPlanFeatureId = "";
            selectedPlumbingType = "";
            selectedElectricalType = "";
            selectedPlanLibraryCategory = "Plomberie";
            const room = data.rooms.find((item) => item.id === selectedPlanRoomId);
            const equipment = room && (room.plumbingItems || []).find((item) => item.id === selectedPlumbingItemId);
            if (equipment) {
              planFeatureInputs.width = String(equipment.width);
              planFeatureInputs.height = String(equipment.height);
              planFeatureInputs.rotation = String(equipment.rotation || 0);
            }
          } else {
            selectedElectricalItemId = electricalMarker.dataset.electricalId;
            selectedPlanRoomId = electricalMarker.dataset.electricalRoom;
            selectedPlumbingItemId = "";
            selectedPlanFeatureId = "";
            selectedElectricalType = "";
            selectedPlumbingType = "";
            selectedPlanLibraryCategory = "Électricité";
            const room = data.rooms.find((item) => item.id === selectedPlanRoomId);
            const equipment = room && (room.electricalItems || []).find((item) => item.id === selectedElectricalItemId);
            if (equipment) {
              planFeatureInputs.width = String(equipment.width);
              planFeatureInputs.height = String(equipment.height);
              planFeatureInputs.rotation = String(equipment.rotation || 0);
            }
          }
          render();
          return;
        }
        const handle = event.target.closest("[data-plan-point]");
        if (!handle || !["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) return;
        const room = data.rooms.find((item) => item.id === selectedPlanRoomId);
        if (!room) return;
        event.preventDefault();
        selectedPlanPointIndex = Number(handle.dataset.planPoint);
        const points = room.planPoints.map((point) => ({ ...point }));
        const step = event.shiftKey ? 0.5 : 0.1;
        const point = points[selectedPlanPointIndex];
        if (event.key === "ArrowUp") point.y += step;
        if (event.key === "ArrowDown") point.y -= step;
        if (event.key === "ArrowRight") point.x += step;
        if (event.key === "ArrowLeft") point.x -= step;
        commitFloorPlanRoomPoints(room, points, "L’angle a été déplacé et le plan enregistré.");
      });
      document.addEventListener("pointermove", (event) => {
        if (floorPlanPanDrag && event.pointerId === floorPlanPanDrag.pointerId) {
          floorPlanView.panX = floorPlanPanDrag.startPanX +
            (event.clientX - floorPlanPanDrag.startClientX) * 800 / floorPlanPanDrag.width;
          floorPlanView.panY = floorPlanPanDrag.startPanY +
            (event.clientY - floorPlanPanDrag.startClientY) * 500 / floorPlanPanDrag.height;
          updateFloorPlanCanvasView();
          return;
        }
        if (!floorPlanDrag) {
          const target = event.target instanceof Element ? event.target : null;
          const canvas = target && target.closest("#floorplan-canvas");
          if (!canvas || activeView !== "floorplan" || !floorPlanTransform) {
            updateFloorPlanSnapIndicator(document.getElementById("floorplan-canvas"), null);
            return;
          }
          const cursorPoint = floorPlanWorldPoint(canvas, event, floorPlanTransform);
          const currentTool = floorPlanCurrentTool();
          let snap = cursorPoint && currentTool === "draw"
            ? floorPlanSnapPoint(cursorPoint, selectedFloorPlanId, {
              includeObjects: Boolean(selectedElectricalType || selectedPlumbingType || selectedPlanFeatureType),
              draftPoints: floorPlanRoomDraft && floorPlanRoomDraft.points
            })
            : cursorPoint && currentTool === "measure"
              ? floorPlanSnapPoint(cursorPoint, selectedFloorPlanId, { includeObjects: true })
              : null;
          if (snap && floorPlanRoomDraft && !snap.target) {
            const angleSnap = floorPlanAngleSnapPoint(floorPlanRoomDraft.points, snap.point);
            if (angleSnap.angle) {
              const pivot = floorPlanRoomDraft.points[floorPlanRoomDraft.points.length - 1];
              snap = {
                point: angleSnap.point,
                target: { label: "Angle " + angleSnap.angle + "°" },
                guides: angleSnap.guides,
                measurement: formatQuantity(Math.hypot(
                  angleSnap.point.x - pivot.x, angleSnap.point.y - pivot.y
                )) + " m · " + angleSnap.angle + "°"
              };
            }
          }
          updateFloorPlanSnapIndicator(canvas, snap);
          return;
        }
        if (event.pointerId !== floorPlanDrag.pointerId) return;
        const svg = document.getElementById("floorplan-canvas");
        const room = data.rooms.find((item) => item.id === floorPlanDrag.roomId);
        if (!svg || !room || !floorPlanTransform) return;
        const cursorPoint = floorPlanWorldPoint(svg, event, floorPlanTransform);
        if (!cursorPoint) return;
        let currentPoint = cursorPoint;
        let snap = null;
        if (floorPlanDrag.mode === "room") {
          snap = floorPlanSnapPoint(cursorPoint, room.floorPlanId, {
            excludeRoomId: room.id, excludeRoomGeometry: true, includeObjects: false
          });
          currentPoint = snap.point;
          snap.measurement = "ΔX " + formatQuantity(currentPoint.x - floorPlanDrag.startPoint.x) +
            " m · ΔY " + formatQuantity(currentPoint.y - floorPlanDrag.startPoint.y) + " m";
          const deltaX = currentPoint.x - floorPlanDrag.startPoint.x;
          const deltaY = currentPoint.y - floorPlanDrag.startPoint.y;
          room.planPoints = floorPlanDrag.originalRoom.planPoints.map((point) => ({
            x: Number(Math.max(-1000, Math.min(1000, point.x + deltaX)).toFixed(FLOORPLAN_COORDINATE_DECIMALS)),
            y: Number(Math.max(-1000, Math.min(1000, point.y + deltaY)).toFixed(FLOORPLAN_COORDINATE_DECIMALS))
          }));
          room.electricalItems = floorPlanDrag.originalRoom.electricalItems.map((item) => ({
            ...item,
            x: Number((item.x + deltaX).toFixed(FLOORPLAN_COORDINATE_DECIMALS)),
            y: Number((item.y + deltaY).toFixed(FLOORPLAN_COORDINATE_DECIMALS))
          }));
          room.plumbingItems = floorPlanDrag.originalRoom.plumbingItems.map((item) => ({
            ...item,
            x: Number((item.x + deltaX).toFixed(FLOORPLAN_COORDINATE_DECIMALS)),
            y: Number((item.y + deltaY).toFixed(FLOORPLAN_COORDINATE_DECIMALS))
          }));
          room.planFeatures = floorPlanDrag.originalRoom.planFeatures.map((item) => ({
            ...item,
            x: Number((item.x + deltaX).toFixed(FLOORPLAN_COORDINATE_DECIMALS)),
            y: Number((item.y + deltaY).toFixed(FLOORPLAN_COORDINATE_DECIMALS))
          }));
          room.electricalRoutes = floorPlanDrag.originalRoom.electricalRoutes.map((route) => ({
            ...route,
            points: route.points.map((point) => ({
              x: Number((point.x + deltaX).toFixed(FLOORPLAN_COORDINATE_DECIMALS)),
              y: Number((point.y + deltaY).toFixed(FLOORPLAN_COORDINATE_DECIMALS))
            }))
          }));
        } else if (floorPlanDrag.mode === "point") {
          snap = floorPlanSnapPoint(cursorPoint, room.floorPlanId, {
            excludeRoomId: room.id, excludePointIndex: floorPlanDrag.pointIndex, includeObjects: false
          });
          currentPoint = snap.point;
          if (!snap.target) {
            const pointIndex = floorPlanDrag.pointIndex;
            const pointCount = room.planPoints.length;
            const previousIndex = (pointIndex - 1 + pointCount) % pointCount;
            const beforePreviousIndex = (previousIndex - 1 + pointCount) % pointCount;
            const angleSnap = floorPlanAngleSnapPoint([
              floorPlanDrag.originalRoom.planPoints[beforePreviousIndex],
              floorPlanDrag.originalRoom.planPoints[previousIndex]
            ], currentPoint);
            if (angleSnap.angle) {
              currentPoint = angleSnap.point;
              snap.point = currentPoint;
              snap.target = { label: "Angle " + angleSnap.angle + "°" };
              snap.guides = angleSnap.guides;
            }
          }
          room.planPoints[floorPlanDrag.pointIndex] = {
            x: Number(Math.max(-1000, Math.min(1000, currentPoint.x)).toFixed(FLOORPLAN_COORDINATE_DECIMALS)),
            y: Number(Math.max(-1000, Math.min(1000, currentPoint.y)).toFixed(FLOORPLAN_COORDINATE_DECIMALS))
          };
          const previousPoint = room.planPoints[(floorPlanDrag.pointIndex - 1 + room.planPoints.length) % room.planPoints.length];
          const nextPoint = room.planPoints[(floorPlanDrag.pointIndex + 1) % room.planPoints.length];
          snap.measurement = "Mur " + formatQuantity(Math.hypot(
            currentPoint.x - previousPoint.x, currentPoint.y - previousPoint.y
          )) + " m · " + floorPlanInteriorAngle(room.planPoints, floorPlanDrag.pointIndex).toFixed(1) + "°";
        } else {
          const items = floorPlanDrag.mode === "feature" ? room.planFeatures :
            floorPlanDrag.mode === "plumbing" ? room.plumbingItems : room.electricalItems;
          const item = items.find((entry) => entry.id === floorPlanDrag.markerId);
          if (item && floorPlanDrag.handleType) {
            const screenPoint = floorPlanLocalPoint(svg, event.clientX, event.clientY);
            const center = floorPlanScreenPoint(floorPlanDrag.originalMarker, floorPlanTransform);
            if (screenPoint && center) {
              if (floorPlanDrag.handleType === "rotate") {
                const pointerAngle = Math.atan2(screenPoint.y - center.y, screenPoint.x - center.x) * 180 / Math.PI;
                let rotation = Number(floorPlanDrag.originalMarker.rotation || 0) +
                  pointerAngle - floorPlanDrag.startPointerAngle;
                rotation = ((rotation + 180) % 360 + 360) % 360 - 180;
                item.rotation = Number(rotation.toFixed(1));
              } else if (floorPlanDrag.startResizeLocalPoint) {
                const deltaX = screenPoint.x - center.x;
                const deltaY = screenPoint.y - center.y;
                const radians = Number(floorPlanDrag.originalMarker.rotation || 0) * Math.PI / 180;
                const localX = deltaX * Math.cos(radians) + deltaY * Math.sin(radians);
                const localY = -deltaX * Math.sin(radians) + deltaY * Math.cos(radians);
                const scale = floorPlanTransform.scale;
                item.width = Number(Math.max(0.05, Math.min(20,
                  floorPlanDrag.originalMarker.width +
                  (localX - floorPlanDrag.startResizeLocalPoint.x) * 2 / scale)).toFixed(2));
                item.height = Number(Math.max(0.05, Math.min(20,
                  floorPlanDrag.originalMarker.height +
                  (localY - floorPlanDrag.startResizeLocalPoint.y) * 2 / scale)).toFixed(2));
              }
            }
          } else {
            const proposedPoint = {
              x: floorPlanDrag.originalMarker.x + currentPoint.x - floorPlanDrag.startPoint.x,
              y: floorPlanDrag.originalMarker.y + currentPoint.y - floorPlanDrag.startPoint.y
            };
            snap = floorPlanSnapPoint(proposedPoint, room.floorPlanId, {
              excludeItemId: floorPlanDrag.markerId, includeObjects: true
            });
            const nextPoint = snap.point;
            if (item && floorPlanContainsPoint(nextPoint, room.planPoints)) {
              Object.assign(item, nextPoint);
              snap.measurement = "ΔX " + formatQuantity(nextPoint.x - floorPlanDrag.originalMarker.x) +
                " m · ΔY " + formatQuantity(nextPoint.y - floorPlanDrag.originalMarker.y) + " m";
            }
          }
        }
        updateFloorPlanCanvas(room, floorPlanTransform);
        updateFloorPlanSnapIndicator(svg, snap);
        event.preventDefault();
      });
      const finishFloorPlanDrag = (event, commit) => {
        if (!floorPlanDrag || event.pointerId !== floorPlanDrag.pointerId) return;
        const drag = floorPlanDrag;
        floorPlanDrag = null;
        const svg = document.getElementById("floorplan-canvas");
        if (svg) {
          svg.classList.remove("dragging-object", "rotating-object", "resizing-object");
        }
        const room = data.rooms.find((item) => item.id === drag.roomId);
        if (!room) return;
        if (commit && drag.mode === "room" &&
          Math.hypot(event.clientX - drag.startClientX, event.clientY - drag.startClientY) < 5) {
          selectedRoomDetailId = room.id;
          activeView = "roomDetail";
          render();
          return;
        }
        if (drag.mode === "electrical" || drag.mode === "plumbing" || drag.mode === "feature") {
          const isFeature = drag.mode === "feature";
          const isPlumbing = drag.mode === "plumbing";
          const items = isFeature ? room.planFeatures : isPlumbing ? room.plumbingItems : room.electricalItems;
          const item = (items || []).find((entry) => entry.id === drag.markerId);
          if (!commit || !item || !floorPlanContainsPoint(item, room.planPoints)) {
            if (item && drag.originalMarker) Object.assign(item, drag.originalMarker);
            render();
            return;
          }
          if (Math.hypot(item.x - drag.originalMarker.x, item.y - drag.originalMarker.y) < 0.01 &&
            Math.abs(item.width - drag.originalMarker.width) < 0.01 &&
            Math.abs(item.height - drag.originalMarker.height) < 0.01 &&
            Math.abs(item.rotation - drag.originalMarker.rotation) < 0.1) {
            render();
            return;
          }
          if (!saveData()) {
            if (drag.originalMarker) Object.assign(item, drag.originalMarker);
          } else if (drag.handleType === "rotate") {
            showToast("La rotation de l’objet a été enregistrée.");
          } else if (drag.handleType === "resize") {
            showToast("Les dimensions de l’objet ont été enregistrées.");
          } else showToast(isFeature ? "La mesure a été déplacée et enregistrée." :
            isPlumbing ? "Le repère de plomberie a été déplacé et enregistré." :
              "Le repère électrique a été déplacé et enregistré.");
          render();
          return;
        }
        let mergedPointCount = 0;
        if (commit && drag.mode === "point") {
          const repairedPoints = repairFloorPlanPoints(room.planPoints);
          if (repairedPoints.length < room.planPoints.length) {
            mergedPointCount = room.planPoints.length - repairedPoints.length;
            room.insulationWalls = remapRoomWallSettings(room, repairedPoints);
            setFloorPlanRoomGeometry(room, repairedPoints);
          }
        }
        const hasInvalidEquipmentPosition = (room.electricalItems || []).some((item) =>
          !floorPlanContainsPoint(item, room.planPoints)) || (room.plumbingItems || []).some((item) =>
          !floorPlanContainsPoint(item, room.planPoints)) || (room.planFeatures || []).some((item) =>
          !floorPlanContainsPoint(item, room.planPoints));
        const hasInvalidRoute = (room.electricalRoutes || []).some((route) => !validElectricalRoute(route, room.planPoints));
        if (!commit || !validFloorPlanPolygon(room.planPoints) || hasInvalidEquipmentPosition || hasInvalidRoute) {
          Object.assign(room, drag.originalRoom);
          if (commit && hasInvalidEquipmentPosition) showToast("Déplacez d’abord les repères des équipements à l’intérieur de la pièce.");
          else if (commit && hasInvalidRoute) showToast("Déplacez d’abord les cheminements à l’intérieur de la pièce.");
          else if (commit) showToast("Angle non déplacé : le contour doit rester une pièce simple, sans croisement.");
          render();
          return;
        }
        setFloorPlanRoomGeometry(room, room.planPoints);
        if (!saveData()) Object.assign(room, drag.originalRoom);
        else showToast(mergedPointCount
          ? mergedPointCount + " point(s) proche(s) fusionné(s); le contour et ses mesures ont été enregistrés."
          : "La pièce et ses nouvelles mesures ont été enregistrées.");
        render();
      };
      document.addEventListener("pointerup", (event) => {
        if (floorPlanPanDrag && event.pointerId === floorPlanPanDrag.pointerId) {
          floorPlanPanDrag = null;
          updateFloorPlanViewControls();
          persistFloorPlanCamera(selectedFloorPlanId);
          floorPlanPanSuppressClick = true;
          setTimeout(() => { floorPlanPanSuppressClick = false; }, 0);
          return;
        }
        finishFloorPlanDrag(event, true);
      });
      document.addEventListener("pointercancel", (event) => {
        if (floorPlanPanDrag && event.pointerId === floorPlanPanDrag.pointerId) {
          floorPlanPanDrag = null;
          updateFloorPlanViewControls();
          persistFloorPlanCamera(selectedFloorPlanId);
          return;
        }
        finishFloorPlanDrag(event, false);
      });
      content.addEventListener("input", (event) => {
        if (event.target.matches("[data-paint-input]")) {
          paintInputs[event.target.dataset.paintInput] = event.target.value;
          updatePaintCalculator();
          saveCalculatorInputs();
        } else if (event.target.matches("[data-renovation-input]")) {
          const key = event.target.dataset.renovationInput;
          renovationInputs[key] = event.target.type === "checkbox" ? String(event.target.checked) : event.target.value;
          if (key === "defaultHeight") {
            document.querySelectorAll("[data-renovation-room-height]").forEach((field) => {
              const room = data.rooms.find((item) => item.id === field.dataset.renovationRoomHeight);
              if (room && room.height == null) field.value = event.target.value;
            });
          }
          updateRenovationCalculator();
          saveCalculatorInputs();
        } else if (event.target.matches("[data-renovation-room-height], [data-renovation-room-openings]")) {
          updateRenovationCalculator();
        } else if (event.target.matches("[data-calculator-input]")) {
          const calculator = event.target.dataset.calculatorInput;
          const inputName = event.target.dataset.inputName;
          if (calculator === "placo") {
            placoInputs[inputName] = event.target.value;
            if (["length", "width", "height"].includes(inputName)) {
              placoInputs.area = "";
              document.getElementById("placo-area").value = "";
            }
            if (["length", "width"].includes(inputName) && placoInputs.roomId) {
              placoInputs.roomId = "";
              document.getElementById("placo-room-select").value = "";
            }
            updatePlacoCalculator();
          } else if (calculator === "floor") {
            floorInputs[inputName] = event.target.value;
            updateFloorCalculator();
          }
          saveCalculatorInputs();
        }
      });
      content.addEventListener("keydown", (event) => {
        const miniMap = event.target.closest("#floorplan-minimap");
        if (miniMap && ["Enter", " "].includes(event.key)) {
          event.preventDefault();
          const rect = miniMap.getBoundingClientRect();
          navigateFloorPlanMiniMap(miniMap, rect.left + rect.width / 2, rect.top + rect.height / 2);
          return;
        }
        const shape = event.target.closest("[data-plan-room-shape]");
        if (!shape || activeView !== "floorplan" || !["Enter", " "].includes(event.key)) return;
        event.preventDefault();
        const room = data.rooms.find((item) => item.id === shape.dataset.planRoomShape);
        if (!room) return;
        selectedRoomDetailId = room.id;
        activeView = "roomDetail";
        render();
      });
      content.addEventListener("change", (event) => {
        if (event.target.id === "floorplan-level-select") {
          selectFloorLevel(event.target.value);
        } else if (event.target.id === "floorplan-plan-level") {
          const plan = data.floorPlans.find((item) => item.id === selectedFloorPlanId);
          const floorLevel = event.target.value;
          if (!plan || !FLOOR_LEVELS.some((level) => level.id === floorLevel)) {
            showToast("Sélectionnez un étage valide pour ce plan.");
            render();
            return;
          }
          const previousData = data;
          data = {
            ...data,
            floorPlans: data.floorPlans.map((item) => item.id === plan.id ? { ...item, floorLevel } : item)
          };
          if (!saveData()) {
            data = previousData;
            render();
            return;
          }
          selectedFloorLevel = floorLevel;
          floorPlanOverviewMode = false;
          resetFloorPlanEditingState();
          render();
          showToast("Le plan est rattaché à « " + floorLevelName(floorLevel) + " ».");
        } else if (event.target.id === "floorplan-plan-select") {
          selectedFloorPlanId = event.target.value;
          const selectedPlan = data.floorPlans.find((item) => item.id === selectedFloorPlanId);
          if (selectedPlan) selectedFloorLevel = selectedPlan.floorLevel;
          selectedPlanRoomId = "";
          selectedPlanPointIndex = 0;
          selectedElectricalType = "";
          selectedElectricalItemId = "";
          floorPlanRoomDraft = null;
          activeElectricalRouteType = "";
          floorPlanRouteDraft = null;
          selectedPlumbingType = "";
          selectedPlumbingItemId = "";
          floorPlanCalibrationMode = false;
          floorPlanCalibrationPoints = [];
          floorPlanView.cameraPlanId = "";
          floorPlanView.centerX = null;
          floorPlanView.centerY = null;
          floorPlanView.scale = null;
          floorPlanPanMode = false;
          floorPlanPanDrag = null;
          render();
        } else if (event.target.id === "floorplan-project-select") {
          const plan = data.floorPlans.find((item) => item.id === selectedFloorPlanId);
          const projectId = event.target.value;
          if (!plan || (projectId && !data.projects.some((project) => project.id === projectId))) {
            showToast("Sélectionnez un projet valide pour associer ce plan.");
            render();
            return;
          }
          const previousProjectId = plan.projectId;
          plan.projectId = projectId;
          if (!saveData()) plan.projectId = previousProjectId;
          else showToast(projectId ? "Le plan est associé au projet." : "Le plan n’est plus associé à un projet.");
          render();
        } else if (event.target.id === "electrical-estimation-method") {
          const plan = data.floorPlans.find((item) => item.id === selectedFloorPlanId);
          const method = event.target.value;
          if (!plan || !["trace", "equipment", "room"].includes(method)) {
            showToast("Sélectionnez une méthode de calcul valide.");
            render();
            return;
          }
          const previousMethod = plan.electricalMethod;
          plan.electricalMethod = method;
          if (!saveData()) plan.electricalMethod = previousMethod;
          render();
        } else if (event.target.id === "renovation-plan-select") {
          selectedRenovationPlanId = event.target.value;
          render();
        } else if (event.target.matches("[data-renovation-input]")) {
          const key = event.target.dataset.renovationInput;
          renovationInputs[key] = event.target.type === "checkbox" ? String(event.target.checked) : event.target.value;
          updateRenovationCalculator();
          saveCalculatorInputs();
        } else if (event.target.matches("[data-renovation-room-height], [data-renovation-room-openings]")) {
          const roomId = event.target.dataset.renovationRoomHeight || event.target.dataset.renovationRoomOpenings;
          const room = data.rooms.find((item) => item.id === roomId);
          if (!room) return;
          const heightField = Array.from(document.querySelectorAll("[data-renovation-room-height]"))
            .find((field) => field.dataset.renovationRoomHeight === roomId);
          const openingsField = Array.from(document.querySelectorAll("[data-renovation-room-openings]"))
            .find((field) => field.dataset.renovationRoomOpenings === roomId);
          const height = Number(heightField && heightField.value);
          const openingsArea = Number(openingsField && openingsField.value);
          const perimeter = floorPlanMeasurements(room.planPoints).perimeter;
          if (!Number.isFinite(height) || height < 0.1 || height > 10 ||
            !Number.isFinite(openingsArea) || openingsArea < 0 || openingsArea > 1000 ||
            openingsArea >= perimeter * height) {
            showToast("Vérifiez la hauteur (0,1 à 10 m) et les ouvertures (inférieures à la surface des murs).");
            render();
            return;
          }
          const previousHeight = room.height;
          const previousOpeningsArea = room.openingsArea;
          room.height = height;
          room.openingsArea = openingsArea;
          if (!saveData()) {
            room.height = previousHeight;
            room.openingsArea = previousOpeningsArea;
          }
          render();
        } else if (event.target.matches("[data-calculator-room]")) {
          const calculator = event.target.dataset.calculatorRoom;
          const inputs = calculator === "placo" ? placoInputs : floorInputs;
          inputs.roomId = event.target.value;
          updateRoomCalculatedArea(calculator);
          if (calculator === "placo") updatePlacoCalculator();
          else updateFloorCalculator();
          saveCalculatorInputs();
        } else if (event.target.matches("[data-placo-surface-type]")) {
          placoInputs.surfaceType = event.target.value;
          updatePlacoCalculator();
          saveCalculatorInputs();
        } else if (event.target.id === "paint-room-select") {
          paintInputs.roomId = event.target.value;
          const room = data.rooms.find((item) => item.id === paintInputs.roomId);
          const geometry = calculatorRoomGeometry(room);
          const wallArea = geometry && Number(room.height) > 0
            ? geometry.perimeter * Number(room.height)
            : null;
          paintInputs.area = wallArea !== null
            ? Number(wallArea.toFixed(2)).toString()
            : "";
          document.getElementById("paint-area").value = paintInputs.area;
          updatePaintCalculator();
          saveCalculatorInputs();
        } else if (event.target.matches("[data-paint-input]")) {
          paintInputs[event.target.dataset.paintInput] = event.target.value;
          updatePaintCalculator();
          saveCalculatorInputs();
        } else if (event.target.matches("[data-calculator-input]")) {
          const calculator = event.target.dataset.calculatorInput;
          const inputName = event.target.dataset.inputName;
          if (calculator === "placo") {
            placoInputs[inputName] = event.target.value;
            updatePlacoCalculator();
          } else if (calculator === "floor") {
            floorInputs[inputName] = event.target.value;
            updateFloorCalculator();
          }
          saveCalculatorInputs();
        } else if (event.target.id === "project-filter") {
          selectedProject = event.target.value;
          render();
        } else if (event.target.id === "task-status-filter") {
          selectedTaskStatus = event.target.value;
          render();
        } else if (event.target.id === "material-project-filter") {
          selectedMaterialProject = event.target.value;
          render();
        } else if (event.target.id === "material-status-filter") {
          selectedMaterialStatus = event.target.value;
          render();
        } else if (event.target.id === "journal-project-filter") {
          selectedJournalProject = event.target.value;
          render();
        } else if (event.target.matches("[data-toggle-task]")) {
          const task = data.tasks.find((item) => item.id === event.target.dataset.toggleTask);
          if (task) {
            task.done = event.target.checked;
            task.status = task.done ? "done" : "todo";
            saveData();
            render();
          }
        } else if (event.target.matches("[data-toggle-material]")) {
          const material = data.materials.find((item) => item.id === event.target.dataset.toggleMaterial);
          if (material) {
            material.purchased = event.target.checked;
            saveData();
            render();
          }
        }
      });
      document.getElementById("project-form").addEventListener("submit", (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const projectId = String(form.get("id") || "");
        const existingProject = data.projects.find((project) => project.id === projectId);
        const project = {
          id: projectId || id(),
          name: String(form.get("name")).trim(),
          room: String(form.get("room")).trim(),
          budget: Number(form.get("budget")),
          due: String(form.get("due") || ""),
          createdAt: existingProject ? existingProject.createdAt : today
        };
        if (!project.name || !Number.isFinite(project.budget) || project.budget < 0) {
          showToast("Vérifiez les informations du projet.");
          return;
        }
        if (project.room && !data.rooms.some((room) => room.name === project.room)) {
          showToast("La pièce sélectionnée n'existe plus. Choisissez une pièce valide.");
          return;
        }
        if (existingProject) Object.assign(existingProject, project);
        else data.projects.unshift(project);
        if (!saveData()) return;
        event.currentTarget.reset();
        document.getElementById("project-dialog").close();
        activeView = projectDialogReturnView;
        render();
        showToast(existingProject ? "Le projet a été modifié." : "Votre projet a bien été créé.");
      });
      document.getElementById("room-form").addEventListener("submit", (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const roomId = String(form.get("id") || "");
        const name = String(form.get("name")).trim();
        const existingRoom = data.rooms.find((room) => room.id === roomId);
        const length = readOptionalNumber(form.get("length"));
        const width = readOptionalNumber(form.get("width"));
        const height = readOptionalNumber(form.get("height"));
        const enteredSurface = readOptionalNumber(form.get("surface"));
        const dimensions = [length, width, height, enteredSurface];
        if (!name) {
          showToast("Saisissez un nom de pièce.");
          return;
        }
        if (dimensions.some((value) => value !== null && (!Number.isFinite(value) || value <= 0))) {
          showToast("Les mesures doivent être des nombres positifs.");
          return;
        }
        if (data.rooms.some((room) => room.id !== roomId &&
          room.name.localeCompare(name, "fr", { sensitivity: "base" }) === 0)) {
          showToast("Cette pièce existe déjà.");
          return;
        }
        const roomDetails = {
          name,
          length,
          width,
          height,
          surface: length !== null && width !== null ? Number((length * width).toFixed(2)) : enteredSurface,
          description: String(form.get("description") || "").trim(),
          beforePhoto: roomPhotoDraft.before,
          afterPhoto: roomPhotoDraft.after
        };
        if (existingRoom && Array.isArray(existingRoom.planPoints)) {
          const measurements = floorPlanMeasurements(existingRoom.planPoints);
          roomDetails.length = Number(measurements.length.toFixed(2));
          roomDetails.width = Number(measurements.width.toFixed(2));
          roomDetails.surface = Number(measurements.area.toFixed(2));
        }
        const updatedRoom = { ...(existingRoom || {}), id: roomId || id(), ...roomDetails };
        const rooms = existingRoom
          ? data.rooms.map((room) => room.id === roomId ? updatedRoom : room)
          : [...data.rooms, updatedRoom];
        const projects = existingRoom
          ? data.projects.map((project) => project.room && project.room.localeCompare(existingRoom.name, "fr", { sensitivity: "base" }) === 0
            ? { ...project, room: name }
            : project)
          : data.projects;
        const previousData = data;
        data = { ...data, rooms, projects };
        if (!saveData()) {
          data = previousData;
          return;
        }
        event.currentTarget.reset();
        document.getElementById("room-dialog").close();
        activeView = roomDialogReturnView;
        render();
        showToast(existingRoom ? "Le nom de la pièce a été modifié." : "La pièce a été ajoutée.");
      });
      document.getElementById("task-form").addEventListener("submit", (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const taskId = String(form.get("id") || "");
        const existingTask = data.tasks.find((task) => task.id === taskId);
        const title = String(form.get("title")).trim();
        const projectId = String(form.get("projectId"));
        const description = String(form.get("description") || "").trim();
        const due = String(form.get("due") || "");
        const requestedStatus = String(form.get("status") || "todo");
        const done = document.getElementById("task-done").checked || requestedStatus === "done";
        const status = done ? "done" : requestedStatus;
        if (!title || !data.projects.some((project) => project.id === projectId) ||
          !["todo", "in-progress", "done"].includes(status)) {
          showToast("Vérifiez le nom, le projet et le statut de la tâche.");
          return;
        }
        const task = {
          id: taskId || id(),
          projectId,
          title,
          description,
          due,
          status,
          done
        };
        if (existingTask) Object.assign(existingTask, task);
        else data.tasks.push(task);
        if (!saveData()) return;
        event.currentTarget.reset();
        document.getElementById("task-dialog").close();
        activeView = "planning";
        selectedProject = projectId;
        selectedTaskStatus = "all";
        render();
        showToast(existingTask ? "La tâche a été modifiée." : "La tâche a été ajoutée au planning.");
      });
      document.getElementById("expense-form").addEventListener("submit", (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const expenseId = String(form.get("id") || "");
        const existingExpense = data.expenses.find((expense) => expense.id === expenseId);
        const title = String(form.get("title")).trim();
        const projectId = String(form.get("projectId"));
        const amount = Number(form.get("amount"));
        const date = String(form.get("date"));
        if (!title || !data.projects.some((project) => project.id === projectId) || !Number.isFinite(amount) || amount <= 0 || !date) {
          showToast("Vérifiez les informations de la dépense.");
          return;
        }
        const expense = { id: expenseId || id(), projectId, title, amount, date };
        if (existingExpense) Object.assign(existingExpense, expense);
        else data.expenses.push(expense);
        if (!saveData()) return;
        event.currentTarget.reset();
        document.getElementById("expense-dialog").close();
        activeView = "budget";
        render();
        showToast(existingExpense ? "La dépense a été modifiée." : "La dépense a été enregistrée.");
      });
      document.getElementById("material-form").addEventListener("submit", (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const materialId = String(form.get("id") || "");
        const existingMaterial = data.materials.find((material) => material.id === materialId);
        const name = String(form.get("name") || "").trim();
        const projectId = String(form.get("projectId") || "");
        const quantity = Number(form.get("quantity"));
        const unit = String(form.get("unit") || "");
        const unitPrice = Number(form.get("unitPrice"));
        if (!name || !data.projects.some((project) => project.id === projectId) ||
          !Number.isFinite(quantity) || quantity <= 0 ||
          !unit || !Number.isFinite(unitPrice) || unitPrice < 0) {
          showToast("Vérifiez le nom, le projet, la quantité et le prix du matériau.");
          return;
        }
        const material = {
          id: materialId || id(),
          name,
          projectId,
          quantity,
          unit,
          unitPrice,
          purchased: document.getElementById("material-purchased").checked
        };
        if (existingMaterial) Object.assign(existingMaterial, material);
        else data.materials.unshift(material);
        if (!saveData()) return;
        event.currentTarget.reset();
        document.getElementById("material-dialog").close();
        activeView = "materials";
        selectedMaterialProject = projectId;
        selectedMaterialStatus = "all";
        render();
        showToast(existingMaterial ? "Le matériau a été modifié." : "Le matériau a été ajouté.");
      });
      document.getElementById("journal-form").addEventListener("submit", (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const entryId = String(form.get("id") || "");
        const existingEntry = data.journal.find((entry) => entry.id === entryId);
        const projectId = String(form.get("projectId") || "");
        const date = String(form.get("date") || "");
        const title = String(form.get("title") || "").trim();
        const content = String(form.get("content") || "").trim();
        if (!data.projects.some((project) => project.id === projectId) || !date || !title || !content) {
          showToast("Choisissez un projet, une date et renseignez le titre et le compte rendu.");
          return;
        }
        const now = new Date().toISOString();
        const entry = {
          id: entryId || id(),
          projectId,
          date,
          title,
          content,
          createdAt: existingEntry ? existingEntry.createdAt || now : now,
          updatedAt: now
        };
        if (existingEntry) Object.assign(existingEntry, entry);
        else data.journal.unshift(entry);
        if (!saveData()) return;
        event.currentTarget.reset();
        document.getElementById("journal-dialog").close();
        activeView = "journal";
        selectedJournalProject = projectId;
        searchTerm = "";
        document.getElementById("search-input").value = "";
        render();
        showToast(existingEntry ? "La note de chantier a été modifiée." : "La note a été ajoutée au journal.");
      });
      document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", () => {
        document.getElementById(button.dataset.close).close();
      }));
      document.querySelectorAll("dialog").forEach((dialog) => dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
      }));

      initializeStorage().then(render).catch((error) => {
        console.error("Initialisation de la sauvegarde locale impossible :", error);
        showToast("Initialisation du stockage impossible. Les données ne doivent pas être modifiées.");
        render();
      });
    })();