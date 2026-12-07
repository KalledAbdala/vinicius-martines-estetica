const publicAsset = (path) => `${import.meta.env.BASE_URL}${path}`;

const photoFiles = [
  "imgi_13_470212551_18472883755009360_3461617217649272765_n.jpg",
  "imgi_19_626768794_18131705023503571_5413325400809496407_n.jpg",
  "imgi_22_621667772_18074582066093720_7030737987304158060_n.jpg",
  "imgi_25_619349061_18077180372351440_61996107266097284_n.jpg",
  "imgi_28_623267994_18087999905280068_3055566423172480779_n.jpg",
  "imgi_30_620808690_18070034879439829_7283498335856250491_n.jpg",
  "imgi_33_625153700_18307219126260792_591814108052564603_n.jpg",
  "imgi_39_626467315_18151580941440198_4306111532874027270_n.jpg",
];

const videoFiles = [
  "SaveClip.App_AQOJ-0hGg3LUYlFzJrBfkxnODOZ4UGQ8DDk5mYaVtpNtVzoa-IH9IYjfaOWWaV7MI2hgwUvxrFbEW36ml0W4HYKJOr1w.mp4",
  "SaveClip.App_AQPc5yXew8cWYIVyS4hvUav79opydyX9iZcQi-GLpxLGsYr4_1j-M7TevC8TPrilDYE66lEG8MWXBFRrtdtg13sr4ou_Q8SIch32qek.mp4",
  "SaveClip.App_AQPFSr8LIJ1sicl9bEX08rdefz2-cHMsvis-7cANyNla3vy6c-ODxBJY2SGTYHoUopEQUgdx4MVO5b-Mk8o_0SBQErYv.mp4",
];

export const galleryPhotos = photoFiles.map((file, index) => ({
  src: publicAsset(`images/${file}`),
  alt: `Registro ${index + 1} do trabalho de estética de Vinicius Martines`,
  category: "Galeria",
  caption: `Cuidado com a pele · registro ${String(index + 1).padStart(2, "0")}`,
}));

export const galleryVideos = videoFiles.map((file, index) => ({
  src: publicAsset(`videos/${file}`),
  title: `Vídeo de cuidado · ${String(index + 1).padStart(2, "0")}`,
  caption: "Um registro em vídeo compartilhado por Vinicius.",
}));

export const workCarouselItems = Array.from({ length: 9 }, (_, index) => ({
  src: publicAsset(`images/carrossel/${index + 1}.jpg`),
  alt: `Imagem ${index + 1} da galeria de cuidados com a pele de Vinicius Martines`,
  category: "Cuidado com a pele",
  title: `Um olhar atento para a pele · ${String(index + 1).padStart(2, "0")}`,
  description: "Conteúdo visual compartilhado por Vinicius. Consulte diretamente quais cuidados são indicados para você.",
}));
