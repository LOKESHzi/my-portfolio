const projects = [
  {title:"Studio Notes",description:"A sample web design project for a creative journal. Replace this description with your goal, design process, and results."},
  {title:"Form Lab",description:"A sample branding project exploring typography, color, and geometric shapes. Add your own identity work here."},
  {title:"Desert Scenes",description:"A sample illustration study using layered shapes and warm colors. Describe the inspiration behind your own artwork here."}
];
const dialog = document.querySelector("#project-dialog");
document.querySelectorAll("[data-project]").forEach(button => button.addEventListener("click", () => {
  const project = projects[Number(button.dataset.project)];
  document.querySelector("#project-title").textContent = project.title;
  document.querySelector("#project-description").textContent = project.description;
  dialog.showModal();
}));
document.querySelectorAll(".close,.close-action").forEach(button => button.addEventListener("click", () => dialog.close()));
document.querySelector("#year").textContent = new Date().getFullYear();
