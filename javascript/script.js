let menuIcon = document.querySelector("#menuicon");
let navbar = document.querySelector(".navbar");
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
  sections.forEach((sec) => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach((links) => {
        links.classList.remove("ativa");
        document
          .querySelector("header nav a[href*=" + id + "]")
          .classList.add("ativa");
      });
    }
  });
};

menuIcon.onclick = () => {
  menuIcon.classList.toggle("bx");
  menuIcon.classList.toggle("b");
  navbar.classList.toggle("ativa");
};

const chaves = document.querySelectorAll(".key");
chaves.forEach((key) => {
  key.addEventListener("click", () => {
    key.style.transform = "translateY(4px) scale(0.95)";
    key.style.boxShadow = "  0 1px 0 #222, 0 4px 10px rgba(0, 0, 0, 0.4);";
    setTimeout(() => {
      key.style.transform = "translateY(4px) scale(0.95)";
      key.style.boxShadow = "  0 1px 0 #222, 0 4px 10px rgba(0, 0, 0, 0.4);";
    }, 150);
  });
});

const keys = document.querySelectorAll(".key");

const techs = [
  {
    name: "React",
    experiencia: "Nível de Conhecimento: Intermediario",
    certificado: "Certificados: React Completo Origamid - Cursando",
      projetos: "Projetos:--",
  },
  {
    name: "Nodejs",
    experiencia: "Nível de Conhecimento: Basico",
    certificado: "Certificados: Em andamento",
      projetos: "Projetos:--",
  },
  {
    name: "SQL",
    experiencia: "Nível de Conhecimento: Intermediario",
    certificado: "Certificados: Em andamento",
    projetos: "Projetos: - FateClass",
  },
  {
    name: "Vue",
    experiencia: "Nível de Conhecimento: Basico",
    certificado: "Certificados: Em andamento",
      projetos: "Projetos:--",
  },
  {
    name: "HTML",
    experiencia: "Nível de Conhecimento: Intermediario",
    certificado: "Certificados: UX e UI Design - Digital House",
    projetos: "Projetos: - App Clima   -Criador de Botão",
  },
  {
    name: "Css",
    experiencia: "Nível de Conhecimento: Intermediario",
    certificado: "Certificados: Em andamento",
    projetos: "Projetos: - App Clima   -Criador de Botão",
  },
  {
    name: "Bootstrap",
    experiencia: "Nível de Conhecimento: Intermediario",
    certificado: "Certificados: Em andamento",
    projetos: "Uso da ferramenta em projetos no ambiente de trabalho",
  },
  {
    name: "ReactNative",
    experiencia: "Nível de Conhecimento: Basico",
    certificado: "Certificados: Em andamento",
    projetos: "Projetos: -Layout Tela de Banco ",
  },
  {
    name: "AWS",
    experiencia: "Nível de Conhecimento: Basico",
    certificado: "Certificados: Em andamento ",
    projetos: "Projetos:--",
  },
  {
    name: "JavaScript",
    experiencia: "Nível de Conhecimento: Intermediario",
    certificado: "Certificados: JavaScript Completo - ORIGAMID",
    projetos: "Projetos: - App Clima   -Criador de Botão  -AlbionAPI",
  },
  {
    name: "Typescript",
    experiencia: "Nível de Conhecimento: Basico",
    certificado: "Certificados: Em andamento",
     projetos: "Projetos:--",
  },
  {
    name: "Habilidades",
    experiencia:
      "Hard Skills: APIs, JavaScript, TypeScript, Node.js, Git, Github, AWS,HTML, CSS, SQL, Vue, React, ReactNative, GO",
    projetos:
      "Soft Skills: Comunicação, Inglês Fluente, Trabalho em equipe, Visão Sistêmica e Organização, Criatividade e Adaptabilidade, Proatividade",
  },
  {
    name: "VisualBasic",
    experiencia: "Nível de Conhecimento: Basico",
    certificado: "Certificados: Em andamento",
    projetos: "Projetos: -FateClass ",
  },
];

Array.from(keys).forEach((item) => {
  const name = item.getAttribute("data-name");

  const tech = techs.find((item) => item.name === name);

  if (!tech) {
    return;
  }

  item.addEventListener("click", function () {
    if (tech.projetos === null) {
      tech.projetos.remove;
    }
    const container = document.getElementById("mostrarConteudo");
    container.innerHTML = ` 
    <div class = "containerConteudo">
    <h3 >${name}</h3>
    <p> ${tech.experiencia}</p>
    <p> ${tech.certificado}</p>
    <p>${tech.projetos}</p>
    </div>
    `;
  });
});
