import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Timeline } from "@/components/Timeline";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { ScrollProgress } from "@/components/Effects";
export default function Page() {
  return (<><ScrollProgress /><Navbar /><main><Hero /><Skills /><Projects /><Timeline /></main><Contact /></>);
}
