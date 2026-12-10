import {createFileRoute} from "@tanstack/react-router";
import {publicHead} from "@/lib/public-seo";
import {IndustryPage} from "@/components/public-solutions";
export const Route=createFileRoute("/industries")({component:IndustryPage,head:()=>publicHead("/industries","Fixed Asset Management by Industry | AssetFlow360","Explore asset management for education, healthcare, manufacturing, NGOs, public institutions, offices and logistics.")});
