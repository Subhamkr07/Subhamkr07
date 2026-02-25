import Image from "next/image";
import { Eye } from "lucide-react";

import { projects } from "@/config/constants";
import { siteConfig } from "@/config/site";
import { Icons } from "@/components/icons";

const PortfolioPage = () => {
  return (
    <main className="mx-auto max-w-7xl px-6 md:px-16">
      {/* hero */}
      <section className="flex flex-col items-start justify-between gap-x-12 xl:flex-row xl:items-center xl:justify-center">
        <div className="max-w-2xl duration-700 animate-in slide-in-from-top-full lg:max-w-2xl">
          <h1 className="mb-6 min-w-full text-3xl font-black leading-tight tracking-tight sm:text-5xl lg:min-w-[700px] lg:leading-[3.7rem]">
            Front End Developer & <br />
            Problem Solver.
          </h1>

          <p className="text-base leading-relaxed text-foreground/60">
            I&apos;m {siteConfig.author.name}, an experienced frontend developer
            passionate about building solutions, learning and creating pixel-perfect web experiences
            that are beneficial to developers and the world at large.
          </p>

          {/* socials */}
          <ul className="my-10 flex flex-wrap items-center gap-x-5 gap-y-4 duration-700 animate-in slide-in-from-bottom-full">
            {Object.values(siteConfig.links).map(
              ({ title, href, icon: Icon }, i) => (
                <li key={i}>
                  <a
                    href={href}
                    rel="noreferer noopener"
                    target="_blank"
                    className="group flex items-center border-b border-border"
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 text-foreground/60 duration-300 group-hover:text-foreground"
                      aria-hidden="true"
                    />
                    &nbsp;
                    {title}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

        <Icons.Hero className="h-full w-full duration-700 animate-in slide-in-from-bottom-1/3 lg:h-[450px] lg:w-[450px]" />
      </section>

      {/* projects */}
      <section className="duration-700 animate-in slide-in-from-bottom-full mt-10" id="projects">
        <div className="mb-16">
          <h2 className="mb-4 text-4xl font-bold tracking-tight">
            Projects
          </h2>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map(
            ({ projectUrl: { github, live }, logo, name, tagline }, i) => (
              <a
                key={i}
                href={live || github}
                target="_blank"
                className="group flex items-center gap-x-4 rounded-lg border bg-secondary/50 p-4 duration-300 hover:bg-secondary/90 hover:shadow-md"
              >
                <div className="relative h-16 w-16 overflow-hidden rounded-md bg-foreground/5 p-2 duration-300 group-hover:bg-foreground/10 shrink-0">
                  <Image
                    src={logo}
                    fill
                    alt={name}
                    className="object-contain p-2"
                  />
                </div>

                <div className="duration-1000 animate-in slide-in-from-bottom-full">
                  <div className="flex justify-between">
                    <h2 className="mb-1 text-lg tracking-wide">{name}</h2>

                    {live && (
                      <span
                        className="z-10 my-auto -mt-1 rounded-md border border-transparent p-1 text-foreground/50 duration-300 hover:border-border hover:text-foreground"
                      >
                        <Eye className="h-5 w-5" />
                      </span>
                    )}
                  </div>

                  <div className="line-clamp-2 text-sm text-foreground/60">
                    {tagline}
                  </div>
                </div>
              </a>
            )
          )}
        </div>
      </section>
    </main>
  );
};

export default PortfolioPage;
