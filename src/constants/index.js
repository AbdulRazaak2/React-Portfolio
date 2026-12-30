import cloudCartImg from "../asset/projects/cloudcart.jpg";
import plantDiseaseImg from "../asset/projects/plant-disease.jpg";

export const HERO_CONTENT = `Aspiring Cloud and DevOps Engineer with hands-on training in Microsoft Azure, Linux, Networking, Infrastructure as Code (Terraform), containerization (Docker, Kubernetes/AKS), and CI/CD (Azure DevOps YAML, ArgoCD). Experienced in building automated deployment pipelines with security scanning (Trivy) and GitOps workflows for Python microservices. Seeking an entry-level role in DevOps, CI/CD, or Azure Cloud Support to build and maintain reliable, secure, and scalable environments.`;

export const ABOUT_TEXT = `Aspiring Cloud and DevOps Engineer and B.Tech Information Technology graduate from Dr. Mahalingam College of Engineering and Technology (2022–2026, CGPA: 7.6/10.0) with hands-on training in Microsoft Azure, Linux, Networking, Infrastructure as Code (Terraform), containerization (Docker, Kubernetes/AKS), and CI/CD (Azure DevOps YAML, ArgoCD). Experienced in building automated deployment pipelines with Trivy security scanning and GitOps workflows for Python microservices.`;

export const EXPERIENCES = [
  {
    year: "Jun 2026 - Dec 2026",
    role: "Junior Systems Engineer Trainee",
    company: "EPAM Systems, Hyderabad, India",
    description: `Completed structured foundational training in Linux administration, Git, computer networking, Python, and Docker, followed by specialization in Microsoft Azure, Terraform, Azure DevOps, and Kubernetes. Applied cloud and DevOps practices in an end-to-end team capstone project spanning infrastructure provisioning, containerization, multi-stage CI/CD, GitOps deployment, and post-deployment monitoring.`,
    technologies: ["Azure", "Terraform", "Docker", "Kubernetes", "Azure DevOps", "Linux"],
  },
];

export const PROJECTS = [
  {
    title: "CloudCart: Cloud-Native E-Commerce Platform",
    image: cloudCartImg,
    description:
      "Team Project (Role: Application CI/CD Pipeline). Built multi-stage Azure DevOps YAML pipelines for four Python microservices separating pull request validation from post-merge build and deployment. Automated linting, testing, dependency audits, Docker Compose smoke tests, Trivy container image scanning, and ACR pushes with service connections and pipeline secrets. Promoted dev, QA, stage, and prod via GitOps pull requests reconciled to AKS with ArgoCD, deploying the frontend to Azure App Service and backend services to Azure Functions with post-deployment health checks.",
    technologies: ["Azure DevOps", "Docker", "AKS", "ArgoCD", "Trivy", "Python"],
  },
  {
    title: "Plant Disease Classification",
    image: plantDiseaseImg,
    description:
      "Final-Year B.Tech Project (Hybrid DenseNet201–EfficientNetV2-M). Developed the React frontend interface for image upload, preprocessing triggers, and displaying plant disease classification results clearly to end users. Built the end-to-end application pipeline connecting user image inputs from the web interface to the hybrid DenseNet201–EfficientNetV2-M inference workflow using local file-based data handling.",
    technologies: ["React", "DenseNet201", "EfficientNetV2-M", "Python"],
  },
];

export const CONTACT = {
  address: "Tamil Nadu, India",
  phoneNo: "+91-7904402889",
  email: "abdulrazaak2222@gmail.com",
};
