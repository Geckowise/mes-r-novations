(() => {
  const THREE = window.THREE;

  if (!THREE) {
    console.error("Three.js n'a pas été chargé. Vérifiez le fichier vendor/three.min.js.");
    return;
  }

  const verticalHeights = {
    radiator: 0.65,
    sofa: 0.85,
    loveseat: 0.82,
    armchair: 0.85,
    coffeeTable: 0.42,
    tvStand: 0.55,
    ottoman: 0.45,
    sideboard: 0.9,
    diningTable: 0.78,
    roundTable: 0.75,
    chair: 0.9,
    stool: 0.65,
    bench: 0.48,
    console: 0.85,
    shoeCabinet: 0.9,
    coatRack: 1.8,
    bedSingle: 0.55,
    bedDouble: 0.55,
    bunkBed: 1.7,
    crib: 0.9,
    bedside: 0.55,
    wardrobe: 2.05,
    dresser: 0.9,
    desk: 0.75,
    bookshelf: 1.8,
    vanityDesk: 0.75,
    kitchenUnit: 0.9,
    kitchenBaseUnit: 0.9,
    kitchenWallUnit: 0.72,
    kitchenIsland: 0.92,
    pantry: 2.1,
    fridge: 1.85,
    freezer: 1.75,
    oven: 0.6,
    microwave: 0.45,
    rangeHood: 0.75,
    dishwasher: 0.85,
    sink: 0.9,
    bathtub: 0.62,
    shower: 2.05,
    toilet: 0.8,
    bidet: 0.45,
    washbasin: 0.86,
    bathroomCabinet: 0.85,
    bathroomDresser: 0.85,
    bathroomShelf: 1.55,
    towelRail: 1.1,
    washingMachine: 0.85,
    dryer: 0.85,
    plant: 0.8,
    rug: 0.035,
    floorLamp: 1.65,
    gardenTable: 0.75,
    sunLounger: 0.38,
    barbecue: 0.9,
    planter: 0.6
  };

  const plumbingHeights = {
    sink: 0.9,
    basin: 0.86,
    shower: 2.05,
    toilet: 0.8,
    washer: 0.85,
    dishwasher: 0.85
  };

  let renderer = null;
  let scene = null;
  let camera = null;
  let modelGroup = null;
  let gridHelper = null;
  let resizeObserver = null;
  let observedContainer = null;
  let activeContainer = null;
  let activePlanId = "";
  let cameraTarget = new THREE.Vector3();
  let cameraSpherical = new THREE.Spherical(14, 0.95, 0.82);
  let frameDistance = 14;
  let activeBounds = null;
  let dragState = null;
  let panMode = false;

  function safeNumber(value, fallback) {
    if (value === null || value === undefined || value === "") return fallback;
    const number = Number(value);
    return Number.isFinite(number) ? number : fallback;
  }

  function safeColor(value, fallback) {
    return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value) ? value : fallback;
  }

  function material(color, options) {
    return new THREE.MeshStandardMaterial(Object.assign({
      color: safeColor(color, "#829581"),
      roughness: 0.82,
      metalness: 0
    }, options || {}));
  }

  function disposeTree(root) {
    root.traverse((object) => {
      if (object.geometry && typeof object.geometry.dispose === "function") object.geometry.dispose();
      if (object.material) {
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((entry) => entry.dispose());
      }
    });
  }

  function addBox(parent, width, height, depth, position, color, options) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(Math.max(0.015, width), Math.max(0.015, height), Math.max(0.015, depth)),
      material(color, options)
    );
    mesh.position.set(position.x, position.y, position.z);
    parent.add(mesh);
    return mesh;
  }

  function addOrientedBox(parent, width, height, depth, x, y, z, angle, color, options) {
    const mesh = addBox(parent, width, height, depth, { x, y, z }, color, options);
    mesh.rotation.y = angle;
    return mesh;
  }

  function pointOnWall(start, direction, distance) {
    return {
      x: start.x + direction.x * distance,
      z: start.y + direction.y * distance
    };
  }

  function wallOpeningFor(points, feature) {
    let best = null;
    points.forEach((start, index) => {
      const end = points[(index + 1) % points.length];
      const dx = end.x - start.x;
      const dz = end.y - start.y;
      const length = Math.hypot(dx, dz);
      if (length < 0.1) return;
      const unit = { x: dx / length, y: dz / length };
      const projection = ((feature.x - start.x) * dx + (feature.y - start.y) * dz) / (length * length);
      const ratio = Math.max(0, Math.min(1, projection));
      const closestX = start.x + dx * ratio;
      const closestZ = start.y + dz * ratio;
      const distance = Math.hypot(feature.x - closestX, feature.y - closestZ);
      const wallAngle = Math.atan2(dz, dx);
      const featureAngle = safeNumber(feature.rotation, 0) * Math.PI / 180;
      let angleDifference = Math.abs((wallAngle - featureAngle) % Math.PI);
      angleDifference = Math.min(angleDifference, Math.PI - angleDifference);
      const score = distance + angleDifference * 0.12;
      if (!best || score < best.score) {
        best = { index, start, unit, length, center: ratio * length, angle: -wallAngle, score };
      }
    });
    return best;
  }

  function addWallPanel(parent, wall, from, to, bottom, top, height, color) {
    if (to - from < 0.015 || top - bottom < 0.015) return;
    const middle = pointOnWall(wall.start, wall.unit, (from + to) / 2);
    addOrientedBox(parent, to - from, top - bottom, 0.12, middle.x,
      bottom + (top - bottom) / 2, middle.z, wall.angle, color);
  }

  function addOpeningDetails(parent, opening, wallHeight, wallColor) {
    const centerDistance = (opening.start + opening.end) / 2;
    const center = pointOnWall(opening.wall.start, opening.wall.unit, centerDistance);
    const width = opening.end - opening.start;
    const height = opening.top - opening.bottom;
    const frameColor = "#f4f0e5";

    if (opening.type === "window") {
      addOrientedBox(parent, Math.max(0.05, width - 0.1), Math.max(0.05, height - 0.1), 0.035,
        center.x, opening.bottom + height / 2, center.z, opening.wall.angle, "#91c5d0", {
          transparent: true,
          opacity: 0.48,
          roughness: 0.18,
          metalness: 0.12,
          depthWrite: false
        });
      const rail = 0.045;
      [-1, 1].forEach((side) => {
        const frameCenter = pointOnWall(opening.wall.start, opening.wall.unit,
          centerDistance + side * (width / 2 - rail / 2));
        addOrientedBox(parent, rail, height, 0.09, frameCenter.x, opening.bottom + height / 2,
          frameCenter.z, opening.wall.angle, frameColor);
      });
      [opening.bottom + rail / 2, opening.top - rail / 2].forEach((level) => {
        addOrientedBox(parent, width, rail, 0.09, center.x, level, center.z, opening.wall.angle, frameColor);
      });
      addOrientedBox(parent, width - 0.08, rail * 0.65, 0.055, center.x,
        opening.bottom + height / 2, center.z, opening.wall.angle, "#e5f5f7", {
          transparent: true,
          opacity: 0.72,
          roughness: 0.2
        });
      return;
    }

    const panelWidth = Math.max(0.1, width - 0.07);
    const panelHeight = Math.max(0.1, height - 0.05);
    addOrientedBox(parent, panelWidth, panelHeight, 0.045, center.x,
      opening.bottom + panelHeight / 2, center.z, opening.wall.angle, safeColor(opening.color, "#a65e42"));
    [-1, 1].forEach((side) => {
      const frameCenter = pointOnWall(opening.wall.start, opening.wall.unit,
        centerDistance + side * (width / 2 - 0.025));
      addOrientedBox(parent, 0.05, height, 0.1, frameCenter.x,
        opening.bottom + height / 2, frameCenter.z, opening.wall.angle, frameColor);
    });
    addOrientedBox(parent, width, 0.05, 0.1, center.x, opening.top - 0.025,
      center.z, opening.wall.angle, frameColor);
    const handle = pointOnWall(opening.wall.start, opening.wall.unit,
      centerDistance + width * 0.31);
    const knob = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 10, 8),
      material("#d4b264", { metalness: 0.65, roughness: 0.3 })
    );
    knob.position.set(handle.x, opening.bottom + Math.min(panelHeight * 0.52, 1), handle.z + 0.045);
    parent.add(knob);
  }

  function buildWalls(parent, room, points, wallHeight) {
    const wallOpenings = points.map(() => []);
    (room.planFeatures || []).filter((item) => item.type === "door" || item.type === "window")
      .forEach((feature) => {
        const nearest = wallOpeningFor(points, feature);
        if (!nearest) return;
        const width = Math.min(safeNumber(feature.width, 0.8), nearest.length * 0.78);
        if (width < 0.25) return;
        const center = Math.max(width / 2, Math.min(nearest.length - width / 2, nearest.center));
        const bottom = feature.type === "window"
          ? Math.min(0.9, wallHeight * 0.34)
          : 0;
        const openingHeight = Math.min(
          safeNumber(feature.height, feature.type === "door" ? 2.04 : 1.2),
          Math.max(0.2, wallHeight - bottom - 0.05)
        );
        if (openingHeight < 0.2) return;
        wallOpenings[nearest.index].push({
          type: feature.type,
          wall: nearest,
          start: center - width / 2,
          end: center + width / 2,
          bottom,
          top: bottom + openingHeight,
          color: feature.color
        });
      });

    points.forEach((start, index) => {
      const end = points[(index + 1) % points.length];
      const dx = end.x - start.x;
      const dz = end.y - start.y;
      const length = Math.hypot(dx, dz);
      if (length < 0.1) return;
      const wall = {
        start,
        unit: { x: dx / length, y: dz / length },
        length,
        angle: -Math.atan2(dz, dx)
      };
      const openings = wallOpenings[index].sort((a, b) => a.start - b.start);
      let cursor = 0;
      openings.forEach((opening) => {
        if (opening.start < cursor + 0.04) return;
        addWallPanel(parent, wall, cursor, opening.start, 0, wallHeight, wallHeight, room.wallColor);
        addWallPanel(parent, wall, opening.start, opening.end, 0, opening.bottom, wallHeight, room.wallColor);
        addWallPanel(parent, wall, opening.start, opening.end, opening.top, wallHeight, wallHeight, room.wallColor);
        addOpeningDetails(parent, opening, wallHeight, room.wallColor);
        cursor = opening.end;
      });
      addWallPanel(parent, wall, cursor, length, 0, wallHeight, wallHeight, room.wallColor);
    });
  }

  function addFloor(parent, points, color) {
    const shape = new THREE.Shape();
    points.forEach((point, index) => {
      if (index === 0) shape.moveTo(point.x, -point.y);
      else shape.lineTo(point.x, -point.y);
    });
    shape.closePath();
    const geometry = new THREE.ShapeGeometry(shape);
    geometry.rotateX(-Math.PI / 2);
    const floor = new THREE.Mesh(geometry, material(color, { roughness: 0.95, side: THREE.DoubleSide }));
    floor.position.y = 0.015;
    parent.add(floor);
  }

  function addFurniture(parent, item) {
    const width = Math.max(0.1, safeNumber(item.width, 0.8));
    const depth = Math.max(0.1, safeNumber(item.height, 0.6));
    const height = verticalHeights[item.type] || Math.min(1.2, Math.max(0.35, depth));
    const color = safeColor(item.color, "#829581");
    const group = new THREE.Group();
    group.position.set(safeNumber(item.x, 0), 0, safeNumber(item.y, 0));
    group.rotation.y = -safeNumber(item.rotation, 0) * Math.PI / 180;
    parent.add(group);

    if (item.type === "rug") {
      addBox(group, width, 0.035, depth, { x: 0, y: 0.035, z: 0 }, color);
      return;
    }
    if (item.type === "plant") {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.28, 12), material("#ad7652"));
      pot.position.y = 0.14;
      group.add(pot);
      const leaves = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 10), material(color));
      leaves.position.y = 0.55;
      group.add(leaves);
      return;
    }
    if (item.type === "floorLamp") {
      addBox(group, 0.045, height * 0.82, 0.045,
        { x: 0, y: height * 0.41, z: 0 }, color);
      const shade = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.3, 12), material("#e8d59c"));
      shade.position.set(0, height * 0.9, 0);
      group.add(shade);
      return;
    }
    if (["diningTable", "roundTable", "coffeeTable", "desk", "kitchenIsland", "gardenTable"].includes(item.type)) {
      const topHeight = Math.max(0.06, height * 0.12);
      const topY = height - topHeight / 2;
      addBox(group, width, topHeight, depth, { x: 0, y: topY, z: 0 }, color);
      const legHeight = Math.max(0.1, height - topHeight);
      const legWidth = Math.min(0.08, width / 7, depth / 7);
      [-1, 1].forEach((sideX) => [-1, 1].forEach((sideZ) => {
        addBox(group, legWidth, legHeight, legWidth, {
          x: sideX * (width / 2 - legWidth),
          y: legHeight / 2,
          z: sideZ * (depth / 2 - legWidth)
        }, "#6e6254");
      }));
      return;
    }
    if (["sofa", "loveseat", "armchair"].includes(item.type)) {
      const seatHeight = Math.min(0.42, height * 0.5);
      addBox(group, width, seatHeight, depth, { x: 0, y: seatHeight / 2, z: 0 }, color);
      addBox(group, width, Math.max(0.15, height - seatHeight), depth * 0.2,
        { x: 0, y: seatHeight + (height - seatHeight) / 2, z: -depth * 0.4 }, color);
      [-1, 1].forEach((side) => addBox(group, width * 0.12, height * 0.75, depth,
        { x: side * width * 0.44, y: height * 0.37, z: 0 }, color));
      return;
    }
    if (item.type === "bedSingle" || item.type === "bedDouble") {
      addBox(group, width, 0.18, depth, { x: 0, y: 0.2, z: 0 }, "#715f51");
      addBox(group, width * 0.94, 0.22, depth * 0.88, { x: 0, y: 0.38, z: 0 }, color);
      addBox(group, width * 0.9, 0.45, 0.08, { x: 0, y: 0.32, z: -depth * 0.46 }, "#8a7563");
      addBox(group, width * 0.35, 0.08, depth * 0.14,
        { x: 0, y: 0.53, z: -depth * 0.28 }, "#f1ede4");
      return;
    }
    addBox(group, width, height, depth, { x: 0, y: height / 2, z: 0 }, color);
    addBox(group, width * 0.88, 0.035, depth * 0.88,
      { x: 0, y: height + 0.02, z: 0 }, "#f5f2e9");
  }

  function addPlumbingItem(parent, item) {
    const width = Math.max(0.1, safeNumber(item.width, 0.6));
    const depth = Math.max(0.1, safeNumber(item.height, 0.5));
    const height = plumbingHeights[item.type] || 0.8;
    const group = new THREE.Group();
    group.position.set(safeNumber(item.x, 0), 0, safeNumber(item.y, 0));
    group.rotation.y = -safeNumber(item.rotation, 0) * Math.PI / 180;
    parent.add(group);

    if (item.type === "toilet") {
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(width * 0.43, width * 0.38, 0.35, 16),
        material("#f1f3ef"));
      bowl.position.y = 0.18;
      group.add(bowl);
      addBox(group, width * 0.75, 0.48, depth * 0.25,
        { x: 0, y: 0.56, z: -depth * 0.28 }, "#f1f3ef");
      return;
    }
    if (item.type === "shower") {
      addBox(group, width, 0.08, depth, { x: 0, y: 0.04, z: 0 }, "#e9f4f5");
      addBox(group, 0.035, height, 0.035,
        { x: width / 2 - 0.04, y: height / 2, z: depth / 2 - 0.04 }, "#a8cbd0");
      return;
    }
    const bodyHeight = Math.min(height, 0.92);
    addBox(group, width, bodyHeight, depth, { x: 0, y: bodyHeight / 2, z: 0 },
      item.type === "washer" || item.type === "dishwasher" ? "#d9dedb" : "#f1f3ef");
    if (item.type === "sink" || item.type === "basin") {
      addBox(group, width * 0.58, 0.055, depth * 0.55,
        { x: 0, y: bodyHeight + 0.03, z: 0 }, "#9bc5cc");
    }
  }

  function addElectricalItem(parent, item, wallHeight) {
    const position = new THREE.Vector3(safeNumber(item.x, 0), 0, safeNumber(item.y, 0));
    if (item.type === "light") {
      position.y = Math.max(0.1, wallHeight - 0.06);
      const light = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 8),
        material("#f1d27b", { emissive: "#8f6815", emissiveIntensity: 0.35 }));
      light.position.copy(position);
      parent.add(light);
      return;
    }
    position.y = item.type === "switch" ? 1.08 : 0.34;
    const marker = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.12, 0.045),
      material(item.type === "switch" ? "#6380a0" : "#b77445"));
    marker.position.copy(position);
    parent.add(marker);
  }

  function addElectricalRoute(parent, route) {
    if (!Array.isArray(route.points) || route.points.length < 2) return;
    const points = route.points.map((point) => new THREE.Vector3(
      safeNumber(point.x, 0), 0.06, safeNumber(point.y, 0)
    ));
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const line = new THREE.Line(geometry, new THREE.LineBasicMaterial({
      color: route.type === "conduit" ? "#607d70" : "#c06f43",
      linewidth: 2
    }));
    parent.add(line);
  }

  function buildRoom(parent, room, defaultHeight) {
    const points = Array.isArray(room.planPoints) ? room.planPoints.filter((point) =>
      Number.isFinite(Number(point.x)) && Number.isFinite(Number(point.y))) : [];
    if (points.length < 3) return;
    const wallHeight = Math.max(1.8, Math.min(8, safeNumber(room.height, defaultHeight)));
    addFloor(parent, points, room.floorColor);
    buildWalls(parent, room, points, wallHeight);
    (room.planFeatures || []).filter((item) => item.type !== "door" && item.type !== "window")
      .forEach((item) => addFurniture(parent, item));
    (room.plumbingItems || []).forEach((item) => addPlumbingItem(parent, item));
    (room.electricalItems || []).forEach((item) => addElectricalItem(parent, item, wallHeight));
    (room.electricalRoutes || []).forEach((route) => addElectricalRoute(parent, route));
  }

  function modelBounds(rooms, defaultHeight) {
    const points = rooms.flatMap((room) => Array.isArray(room.planPoints) ? room.planPoints : []);
    if (!points.length) return { centerX: 0, centerZ: 0, span: 8, maxHeight: defaultHeight };
    const xs = points.map((point) => safeNumber(point.x, 0));
    const zs = points.map((point) => safeNumber(point.y, 0));
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minZ = Math.min(...zs);
    const maxZ = Math.max(...zs);
    const maxHeight = rooms.reduce((height, room) =>
      Math.max(height, safeNumber(room.height, defaultHeight)), defaultHeight);
    return {
      centerX: (minX + maxX) / 2,
      centerZ: (minZ + maxZ) / 2,
      span: Math.max(maxX - minX, maxZ - minZ, 4),
      maxHeight
    };
  }

  function renderScene() {
    if (renderer && scene && camera) renderer.render(scene, camera);
  }

  function applyCamera() {
    if (!camera) return;
    const offset = new THREE.Vector3().setFromSpherical(cameraSpherical);
    camera.position.copy(cameraTarget).add(offset);
    camera.lookAt(cameraTarget);
    renderScene();
  }

  function frameModel(bounds) {
    cameraTarget.set(bounds.centerX, Math.min(bounds.maxHeight * 0.4, 1.4), bounds.centerZ);
    frameDistance = Math.max(6, bounds.span * 2.15, bounds.maxHeight * 2.2);
    cameraSpherical.radius = frameDistance;
    cameraSpherical.phi = 0.92;
    cameraSpherical.theta = 0.82;
    applyCamera();
  }

  function setEmptyNotice(container, show) {
    let notice = container.querySelector(".floorplan-3d-empty");
    if (show && !notice) {
      notice = document.createElement("p");
      notice.className = "floorplan-3d-empty";
      notice.setAttribute("role", "status");
      notice.textContent = "Aucune pièce tracée à afficher. Ajoutez une pièce en vue 2D.";
      container.appendChild(notice);
    } else if (!show && notice) {
      notice.remove();
    }
  }

  function rebuildModel(rooms, defaultHeight, bounds, container) {
    if (modelGroup) {
      scene.remove(modelGroup);
      disposeTree(modelGroup);
    }
    modelGroup = new THREE.Group();
    rooms.forEach((room) => buildRoom(modelGroup, room, defaultHeight));
    scene.add(modelGroup);

    if (gridHelper) {
      scene.remove(gridHelper);
      disposeTree(gridHelper);
    }
    const gridSize = Math.max(20, Math.min(500, Math.ceil(bounds.span * 2 / 10) * 10));
    gridHelper = new THREE.GridHelper(gridSize, Math.min(1000, gridSize * 2), "#aeb7ad", "#dce1da");
    gridHelper.position.set(bounds.centerX, 0.002, bounds.centerZ);
    const gridMaterials = Array.isArray(gridHelper.material) ? gridHelper.material : [gridHelper.material];
    gridMaterials.forEach((entry) => {
      entry.transparent = true;
      entry.opacity = 0.55;
    });
    scene.add(gridHelper);
    setEmptyNotice(container, rooms.length === 0);
  }

  function resize() {
    if (!renderer || !camera || !activeContainer) return;
    const width = Math.floor(activeContainer.clientWidth);
    const height = Math.floor(activeContainer.clientHeight);
    if (width < 1 || height < 1) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderScene();
  }

  function ensureRenderer(container) {
    if (renderer) return true;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch (error) {
      console.error("Impossible d'initialiser le rendu WebGL 3D :", error);
      const message = document.createElement("p");
      message.className = "floorplan-3d-error";
      message.setAttribute("role", "alert");
      message.textContent = "La vue 3D nécessite un navigateur avec WebGL activé. Le plan 2D reste disponible.";
      container.replaceChildren(message);
      return false;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.className = "floorplan-3d-webgl";
    renderer.domElement.setAttribute("aria-label", "Vue 3D interactive du plan");
    renderer.domElement.style.touchAction = "none";
    scene = new THREE.Scene();
    scene.background = new THREE.Color("#f2f4ef");
    scene.add(new THREE.HemisphereLight("#ffffff", "#7d8878", 2.1));
    const sunlight = new THREE.DirectionalLight("#fff5df", 2.5);
    sunlight.position.set(-8, 14, 10);
    scene.add(sunlight);
    camera = new THREE.PerspectiveCamera(42, 1, 0.1, 1000);
    camera.position.set(12, 12, 12);
    camera.lookAt(0, 0, 0);
    attachCameraControls(renderer.domElement);
    return true;
  }

  function attachCameraControls(canvas) {
    canvas.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 && event.button !== 1 && event.button !== 2) return;
      dragState = {
        pointerId: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        pan: panMode || event.button === 1 || event.button === 2
      };
      canvas.setPointerCapture(event.pointerId);
      event.preventDefault();
    });
    canvas.addEventListener("pointermove", (event) => {
      if (!dragState || dragState.pointerId !== event.pointerId) return;
      const deltaX = event.clientX - dragState.x;
      const deltaY = event.clientY - dragState.y;
      dragState.x = event.clientX;
      dragState.y = event.clientY;
      if (dragState.pan) {
        camera.updateMatrixWorld();
        const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
        const up = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
        const unitsPerPixel = cameraSpherical.radius / Math.max(1, canvas.clientHeight);
        cameraTarget.addScaledVector(right, -deltaX * unitsPerPixel);
        cameraTarget.addScaledVector(up, deltaY * unitsPerPixel);
      } else {
        cameraSpherical.theta -= deltaX * 0.006;
        cameraSpherical.phi = Math.max(0.18, Math.min(1.48, cameraSpherical.phi + deltaY * 0.006));
      }
      applyCamera();
      event.preventDefault();
    });
    const finishDrag = (event) => {
      if (!dragState || dragState.pointerId !== event.pointerId) return;
      dragState = null;
      if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    };
    canvas.addEventListener("pointerup", finishDrag);
    canvas.addEventListener("pointercancel", finishDrag);
    canvas.addEventListener("wheel", (event) => {
      event.preventDefault();
      cameraSpherical.radius = Math.max(3, Math.min(160,
        cameraSpherical.radius * Math.exp(event.deltaY * 0.001)));
      applyCamera();
    }, { passive: false });
    canvas.addEventListener("contextmenu", (event) => event.preventDefault());
  }

  function mount(container, options) {
    if (!container) {
      deactivate();
      return false;
    }
    if (!ensureRenderer(container)) return false;
    activeContainer = container;
    if (renderer.domElement.parentElement !== container) container.appendChild(renderer.domElement);
    const planId = options.planId || "";
    const defaultHeight = Math.max(1.8, Math.min(8, safeNumber(options.defaultHeight, 2.5)));
    const rooms = Array.isArray(options.rooms) ? options.rooms : [];
    const bounds = modelBounds(rooms, defaultHeight);
    activeBounds = bounds;
    rebuildModel(rooms, defaultHeight, bounds, container);
    if (planId !== activePlanId || !activePlanId) {
      activePlanId = planId;
      frameModel(bounds);
    } else {
      applyCamera();
    }
    if (resizeObserver) resizeObserver.disconnect();
    if (observedContainer && !resizeObserver) window.removeEventListener("resize", resize);
    observedContainer = container;
    if (window.ResizeObserver) {
      if (!resizeObserver) resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(container);
    } else {
      window.addEventListener("resize", resize);
    }
    resize();
    return true;
  }

  function deactivate() {
    if (resizeObserver) resizeObserver.disconnect();
    else if (observedContainer) window.removeEventListener("resize", resize);
    if (renderer && renderer.domElement.parentElement) renderer.domElement.remove();
    activeContainer = null;
    observedContainer = null;
    dragState = null;
  }

  function zoomBy(factor) {
    if (!camera || !Number.isFinite(factor) || factor <= 0) return;
    cameraSpherical.radius = Math.max(3, Math.min(160, cameraSpherical.radius / factor));
    applyCamera();
  }

  function resetView() {
    if (!camera || !activeContainer) return;
    const rooms = modelGroup ? modelGroup.children : [];
    if (!rooms.length) {
      cameraTarget.set(0, 0, 0);
      cameraSpherical.radius = frameDistance;
      cameraSpherical.phi = 0.92;
      cameraSpherical.theta = 0.82;
      applyCamera();
      return;
    }
    frameModel(activeBounds || { centerX: cameraTarget.x, centerZ: cameraTarget.z, span: 8, maxHeight: 2.5 });
  }

  function setPanMode(enabled) {
    panMode = Boolean(enabled);
  }

  function getZoomPercent() {
    if (!cameraSpherical.radius || !frameDistance) return 100;
    return Math.max(1, Math.round(frameDistance / cameraSpherical.radius * 100));
  }

  window.FloorPlan3D = {
    mount(container, options) {
      const rooms = Array.isArray(options.rooms) ? options.rooms : [];
      container._floorPlanPoints = rooms.flatMap((room) => Array.isArray(room.planPoints) ? room.planPoints : []);
      return mount(container, options);
    },
    deactivate,
    zoomBy,
    resetView,
    setPanMode,
    getZoomPercent
  };
})();
