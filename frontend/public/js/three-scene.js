// Three.js hero scene — floating glass beads, particles, slow drift
(function(){
  const canvas = document.getElementById('heroCanvas');
  if(!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, window.innerWidth/window.innerHeight, 0.1, 1000);
  camera.position.z = 8;

  const renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  // Lights
  const ambient = new THREE.AmbientLight(0xfff1d6, 0.6);
  scene.add(ambient);
  const dir1 = new THREE.DirectionalLight(0xc9a36b, 1.2);
  dir1.position.set(5, 6, 5);
  scene.add(dir1);
  const dir2 = new THREE.DirectionalLight(0xffe6c2, 0.6);
  dir2.position.set(-6, -2, 4);
  scene.add(dir2);
  const point = new THREE.PointLight(0xe6c896, 1.6, 30);
  point.position.set(0, 0, 6);
  scene.add(point);

  // Floating spheres
  const spheres = [];
  const palette = [0xc9a36b, 0xe6c896, 0xdccdb3, 0x8b6f4e, 0xb89270];
  const sphereGeo = new THREE.SphereGeometry(1, 48, 48);
  for(let i=0; i<8; i++){
    const mat = new THREE.MeshPhysicalMaterial({
      color: palette[i % palette.length],
      metalness: 0.25,
      roughness: 0.18,
      clearcoat: 0.9,
      clearcoatRoughness: 0.15,
      transmission: 0.05,
      reflectivity: 0.6,
    });
    const mesh = new THREE.Mesh(sphereGeo, mat);
    const r = 0.35 + Math.random()*0.7;
    mesh.scale.setScalar(r);
    mesh.position.set(
      (Math.random()-0.5)*12,
      (Math.random()-0.5)*7,
      (Math.random()-0.5)*5 - 1
    );
    mesh.userData = {
      speed: 0.0008 + Math.random()*0.0014,
      orbitR: 0.4 + Math.random()*1.2,
      phase: Math.random()*Math.PI*2,
      baseY: mesh.position.y,
      baseX: mesh.position.x,
    };
    scene.add(mesh);
    spheres.push(mesh);
  }

  // Torus accent
  const torus = new THREE.Mesh(
    new THREE.TorusGeometry(2.2, 0.04, 16, 200),
    new THREE.MeshStandardMaterial({color:0xc9a36b, metalness:0.85, roughness:0.2})
  );
  torus.position.set(0, 0, -2);
  torus.rotation.x = Math.PI/3;
  scene.add(torus);

  // Particle field
  const particleCount = 600;
  const pGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  for(let i=0; i<particleCount; i++){
    positions[i*3]   = (Math.random()-0.5)*30;
    positions[i*3+1] = (Math.random()-0.5)*20;
    positions[i*3+2] = (Math.random()-0.5)*15 - 4;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0xc9a36b,
    size: 0.04,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX/window.innerWidth - 0.5) * 0.6;
    mouseY = (e.clientY/window.innerHeight - 0.5) * 0.4;
  });

  let t = 0;
  function animate(){
    requestAnimationFrame(animate);
    t += 0.008;

    spheres.forEach((s, i) => {
      s.position.y = s.userData.baseY + Math.sin(t*0.8 + s.userData.phase) * s.userData.orbitR * 0.35;
      s.position.x = s.userData.baseX + Math.cos(t*0.6 + s.userData.phase) * s.userData.orbitR * 0.25;
      s.rotation.x += s.userData.speed;
      s.rotation.y += s.userData.speed * 0.6;
    });

    torus.rotation.z += 0.0025;
    torus.rotation.x += 0.0008;

    particles.rotation.y += 0.0008;
    particles.rotation.x += 0.0003;

    // Camera follows mouse
    camera.position.x += (mouseX*1.2 - camera.position.x) * 0.04;
    camera.position.y += (-mouseY*0.8 - camera.position.y) * 0.04;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth/window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
})();
