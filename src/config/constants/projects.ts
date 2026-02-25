import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    name: "Shubham Movie Hub",
    slug: "shubham-movie-hub",
    logo: "https://pub-56a2cda7ff664ad9a7cbceeaf04a9b33.r2.dev/film.png",
    tagline:
      "Watch bollywood, Hollywood, South movies in Hindi for Free, 4K Ultra HD quality without ads.",
    description:
      "Watch bollywood, Hollywood, South movies in Hindi for Free, 4K Ultra HD quality without ads. Stream thousands of movies and web series.",
    projectUrl: {
      live: "https://film.shubhamkr.site/",
    },
  },
  {
    name: "Shubham Song",
    slug: "shubham-song",
    logo: "https://song.shubhamkr.site/icons/ph.png",
    tagline: "Shubham Song Web App",
    description: "Shubham Song Web App",
    projectUrl: {
      live: "https://song.shubhamkr.site/",
    },
  },
];
