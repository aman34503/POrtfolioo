import { projects } from "./projects.js";

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  group: string;
  summary: string;
  highlights: string[];
  details: string[];
  stack: string[];
  featured: boolean;
}

export { projects };
export default projects;

