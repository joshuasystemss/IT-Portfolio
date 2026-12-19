/* ====== EDITE AQUI: seus dados ====== */
const DADOS = {
  destaques: ["Python", "Django/DRF", "Vue.js", "React", "Linux", "Redes", "Pentest", "TensorFlow", "OpenCV", "SQL", "Power BI", "IoT", "Robótica UR"],
  resumo: [
    { i: "bi-code-slash", k: "Foco", v: "Full Stack | DevOps Jr | Automação Industrial" },    { i: "bi-mortarboard", k: "Formação", v: "Téc. em Informática (Dev. de Sistemas)" },
    { i: "bi-shield-lock", k: "Segurança", v: "Cybersecurity e Pentest" },
    { i: "bi-briefcase", k: "Disponível", v: "Meio período, estágio, temporário ou trainee" }
  ],
    recado: {
    titulo: "Começando a carreira, com vontade de aprender",
    texto: "Ainda não tenho experiência profissional em TI, e é por isso que busco minha primeira oportunidade na área. Tenho me dedicado à prática por meio de cursos, laboratórios e projetos próprios. Aprendo rápido, gosto de resolver problemas e estou motivado a colocar meus conhecimentos em prática, contribuir com a equipe e crescer profissionalmente."
  },
  sobre: {
    p1: "Sou ex-Guarda Mirim de Montes Claros e técnico em Informática com habilitação em Desenvolvimento de Sistemas. Transito entre desenvolvimento, infraestrutura e segurança, e gosto de entender o sistema inteiro, do banco de dados à rede.",
    p2: "Cursando Engenharia Civil, com início do 4º período no próximo semestre, o que me dá método e visão de projeto. Monto laboratórios para praticar o que aprendo e documento cada um. Também estudo IA (TensorFlow e OpenCV), dados (SQL e Power BI), IoT, CLP básico e robótica colaborativa.",
    fatos: [
      { k: "Cidade", v: "Montes Claros, MG" },
      { k: "Formação", v: "Técnico em Informática (Desenvolvimento de Sistemas)" },
      { k: "Graduação", v: "Engenharia Civil, indo para o 4º período" },
      { k: "Idiomas", v: "Português, inglês básico" }
    ]
  },
  habilidades: [
    { area: "Desenvolvimento", icone: "bi-code-slash", itens: ["Python", "Django e Django REST Framework", "Vue.js e React", "SQL e modelagem de dados"] },
    { area: "DevOps e infraestrutura", icone: "bi-hdd-network", itens: ["Linux (Ubuntu)", "Git e GitHub", "Servidores e virtualização", "AWS (nível básico)"] },
    { area: "Redes", icone: "bi-diagram-3", itens: ["TCP/IP, DNS, DHCP", "VLAN, roteamento, ACL e NAT", "Cisco Packet Tracer", "Wireshark (básico)"] },
    { area: "Segurança", icone: "bi-shield-lock", itens: ["Cybersecurity e SOC N1", "Pentest em laboratório", "Análise de logs", "Boas práticas de senhas e MFA"] },
    { area: "IA e dados", icone: "bi-bar-chart-line", itens: ["TensorFlow", "OpenCV", "Data Science", "Power BI"] },
    { area: "Automação e robótica", icone: "bi-motherboard", itens: ["IoT", "CLP básico", "Robôs colaborativos Universal Robots (cursos)", "AutoCAD"] },
    { area: "Estudos", icone: "bi-book", itens: ["Robôs colaborativos Universal Robots (em estudo)"] }
  ],
  projetos: [
    { titulo: "Rede corporativa no Packet Tracer", categoria: "Redes", icone: "bi-diagram-3", destaque: true,
      descricao: "Rede de empresa com VLANs (Administrativo, TI e Visitantes), roteamento entre VLANs, DHCP, ACL isolando visitantes, NAT para a internet e acesso SSH aos equipamentos. Inclui o arquivo .pkt e a documentação dos comandos.",
      stack: ["Packet Tracer", "VLAN", "DHCP", "ACL", "NAT", "SSH"], link: "" },
    { titulo: "API REST de chamados", categoria: "Desenvolvimento", icone: "bi-code-slash", destaque: false,
      descricao: "API com Django REST Framework e interface em Vue.js para abrir e acompanhar chamados de suporte, com autenticação por token.",
      stack: ["Django", "DRF", "Vue.js", "SQL"], link: "" },
    { titulo: "Site estático na AWS", categoria: "Nuvem", icone: "bi-cloud-check", destaque: false,
      descricao: "Site publicado em bucket S3 com política de acesso mínima e usuário IAM sem privilégios administrativos.",
      stack: ["AWS S3", "IAM"], link: "" },
    { titulo: "Laboratório de pentest", categoria: "Segurança", icone: "bi-shield-lock", destaque: false,
      descricao: "Ambiente isolado com Kali Linux e alvos vulneráveis para praticar reconhecimento, exploração e relatório.",
      stack: ["Kali", "Nmap", "Burp Suite"], link: "" },
    { titulo: "Detecção de objetos com OpenCV", categoria: "IA e Dados", icone: "bi-camera-video", destaque: false,
      descricao: "Leitura de vídeo da webcam com detecção em tempo real e contagem de objetos.",
      stack: ["Python", "OpenCV", "TensorFlow"], link: "" },
    { titulo: "Painel de indicadores no Power BI", categoria: "IA e Dados", icone: "bi-bar-chart-line", destaque: false,
      descricao: "Dashboard conectado a banco SQL, com indicadores e filtros para tomada de decisão.",
      stack: ["Power BI", "SQL"], link: "" },
    { titulo: "Monitoramento com sensores IoT", categoria: "Automação e IoT", icone: "bi-motherboard", destaque: false,
      descricao: "Leitura de temperatura e umidade com microcontrolador, enviando dados para um painel web.",
      stack: ["IoT", "Python", "MQTT"], link: "" },
    { titulo: "Programa de CLP básico", categoria: "Automação e IoT", icone: "bi-cpu", destaque: false,
      descricao: "Lógica ladder para partida de motor com botoeira e intertravamento.",
      stack: ["CLP", "Ladder"], link: "" }
  ],
  certificacoes: [
    { ano: "2026", nome: "Técnico em Redes", instituicao: "Cisco", status: "Concluído" },
    { ano: "2026", nome: "Cybersecurity", instituicao: "DIO (Riachuelo)", status: "Concluído" },
    { ano: "2026", nome: "AWS - Cybersecurity", instituicao: "DIO (Santander)", status: "Concluído" },
    { ano: "Online", nome: "Curso PolyScope X", instituicao: "Universal Robots", status: "Em andamento" },
    { ano: "Online", nome: "Curso URScript", instituicao: "Universal Robots", status: "Em andamento" },
    { ano: "Online", nome: "Curso UR20/UR30", instituicao: "Universal Robots", status: "Em andamento" },
    { ano: "Online", nome: "Curso CB3", instituicao: "Universal Robots", status: "Em andamento" },
    { ano: "Online", nome: "Avaliação de riscos (e-Learning)", instituicao: "Universal Robots", status: "Em andamento" },
    { ano: "2025", nome: "Técnico em Informática (Desenvolvimento de Sistemas)", instituicao: "Proz", status: "Concluído" },
    { ano: "2025", nome: "OpenCV", instituicao: "Alura", status: "Concluído" },
    { ano: "2025", nome: "Inteligência Artificial", instituicao: "Alura", status: "Concluído" },
    { ano: "2024", nome: "Cybersecurity Avançado", instituicao: "Alura", status: "Concluído" },
    { ano: "2024", nome: "Data Science", instituicao: "Alura", status: "Concluído" },
    { ano: "Em curso", nome: "Engenharia Civil (4º período)", instituicao: "Unimontes", status: "Em andamento" }
  ],
  contatos: [
    { nome: "LinkedIn", icone: "bi-linkedin", texto: "Josué Antunes", url: "https://www.linkedin.com/in/josu%C3%A9-antunes-bb7056264/" },    
    { nome: "GitHub", icone: "bi-github", texto: "github.com/joshuasystemss", url: "https://joshuasystemss.github.io/IT-Portfolio/" },
    { nome: "E-mail", icone: "bi-envelope-at", texto: "antunesjosue100@gmail.com", url: "mailto:antunesjosue100@gmail.com" },
    { nome: "WhatsApp", icone: "bi-whatsapp", texto: "(38) 99130-9779", url: "https://wa.me/5538991309779" }
  ]
};

/* ====== Vue ([[ ]] para não conflitar com o Django) ====== */
Vue.createApp({
  delimiters: ['[[', ']]'],
  data() { return { ...DADOS, filtro: 'Todos', ano: new Date().getFullYear() }; },
  computed: {
    categorias() { return ['Todos', ...new Set(this.projetos.map(p => p.categoria))]; },
    projetosFiltrados() { return this.filtro === 'Todos' ? this.projetos : this.projetos.filter(p => p.categoria === this.filtro); }
  }
}).mount('#app');

/* ====== 3D ====== */
const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches;
const css = getComputedStyle(document.documentElement);
const AZUL = css.getPropertyValue('--accent').trim() || '#4aa3ff';
const LARANJA = css.getPropertyValue('--orange').trim() || '#ff9900';
let mx = 0, my = 0;
addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });

// Cria uma cena em um canvas. "montar" recebe a cena e devolve a função de animação.
function cena(id, fov, z, montar) {
  const canvas = document.getElementById(id);
  if (!canvas || !window.THREE) return;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 50);
  camera.position.z = z;
  const animar = montar(scene);
  function ajustar() {
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
  }
  addEventListener('resize', ajustar); ajustar();
  let visivel = true;
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; }).observe(canvas);
  (function loop() {
    if (visivel) { if (!reduzir && animar) animar(); renderer.render(scene, camera); }
    requestAnimationFrame(loop);
  })();
}

// 1) Globo com regiões de nuvem, anel orbital e estrelas
cena('globo', 45, 3.4, scene => {
  const globo = new THREE.Group(); scene.add(globo);
  const ponto = (lat, lon, r) => {
    const phi = (90 - lat) * Math.PI / 180, th = (lon + 180) * Math.PI / 180;
    return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
  };
  const N = 1800, base = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), a = i * Math.PI * (3 - Math.sqrt(5));
    base.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r));
  }
  globo.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(base),
    new THREE.PointsMaterial({ color: AZUL, size: 0.014, transparent: true, opacity: 0.6 })));
  globo.add(new THREE.Mesh(new THREE.SphereGeometry(0.985, 48, 48),
    new THREE.MeshBasicMaterial({ color: 0x0a1220, transparent: true, opacity: 0.85 })));

  const regioes = [[-23.5,-46.6],[38.9,-77.4],[53.3,-6.3],[50.1,8.7],[19.1,72.9],[1.3,103.8],[35.7,139.7],[-33.9,151.2]].map(([a, b]) => ponto(a, b, 1.01));
  regioes.forEach(p => {
    const no = new THREE.Mesh(new THREE.SphereGeometry(0.025, 16, 16), new THREE.MeshBasicMaterial({ color: LARANJA }));
    no.position.copy(p); globo.add(no);
  });
  [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[0,3],[1,6]].forEach(([i, j]) => {
    const a = regioes[i], b = regioes[j];
    const m = a.clone().add(b).multiplyScalar(.5).normalize().multiplyScalar(1 + a.distanceTo(b) * .3);
    globo.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(new THREE.QuadraticBezierCurve3(a, m, b).getPoints(48)),
      new THREE.LineBasicMaterial({ color: LARANJA, transparent: true, opacity: .8 })));
  });
  globo.rotation.x = 0.35;

  const anel = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.004, 8, 160), new THREE.MeshBasicMaterial({ color: AZUL, transparent: true, opacity: .5 }));
  anel.rotation.x = 1.25; anel.rotation.y = .3; scene.add(anel);
  const sat = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 16), new THREE.MeshBasicMaterial({ color: LARANJA }));
  anel.add(sat);

  const est = [];
  for (let i = 0; i < 220; i++) est.push(new THREE.Vector3((Math.random() - .5) * 8, (Math.random() - .5) * 8, (Math.random() - .5) * 4 - 1));
  scene.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(est), new THREE.PointsMaterial({ color: 0xffffff, size: 0.01, transparent: true, opacity: .45 })));

  let t = 0;
  return () => {
    t += 0.01;
    globo.rotation.y += 0.0025;
    globo.rotation.x += ((0.35 + my * 0.3) - globo.rotation.x) * 0.04;
    anel.rotation.z += 0.003;
    sat.position.set(Math.cos(t * 1.4) * 1.45, Math.sin(t * 1.4) * 1.45, 0);
  };
});

// 2) Poliedro de rede na seção Sobre
cena('rede3d', 45, 3.2, scene => {
  const g = new THREE.Group(); scene.add(g);
  const ico = new THREE.IcosahedronGeometry(1.1, 1);
  g.add(new THREE.LineSegments(new THREE.WireframeGeometry(ico), new THREE.LineBasicMaterial({ color: AZUL, transparent: true, opacity: .7 })));
  g.add(new THREE.Points(ico, new THREE.PointsMaterial({ color: LARANJA, size: 0.07 })));
  const interno = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.OctahedronGeometry(0.55, 0)),
    new THREE.LineBasicMaterial({ color: LARANJA, transparent: true, opacity: .85 }));
  g.add(interno);
  return () => {
    g.rotation.y += 0.006; g.rotation.x += 0.0025;
    interno.rotation.y -= 0.012; interno.rotation.z += 0.006;
    g.position.x += (mx * 0.4 - g.position.x) * 0.05;
  };
});

// 3) Inclinação 3D nos cards ao passar o mouse
let atual = null;
addEventListener('pointermove', e => {
  const el = e.target.closest && e.target.closest('.tilt');
  if (atual && atual !== el) { atual.style.transform = ''; atual = null; }
  if (!el || reduzir) return;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  el.style.transform = `perspective(800px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`;
  atual = el;
});
