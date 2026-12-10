import {createFileRoute} from "@tanstack/react-router";
import {publicHead} from "@/lib/public-seo";
import {SolutionsPage} from "@/components/public-solutions";
export const Route=createFileRoute("/solutions")({component:SolutionsPage,head:()=>publicHead("/solutions","Fixed Asset Management Solutions for Africa & Beyond | AssetFlow360","Explore online fixed asset management for companies, NGOs, public institutions and multi-branch organisations in Uganda, Kenya, Nigeria and beyond.")});
