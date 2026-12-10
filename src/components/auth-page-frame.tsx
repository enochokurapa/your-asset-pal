import type {ReactNode} from "react";
import {Link} from "@tanstack/react-router";
import {ArrowLeft,ShieldCheck} from "lucide-react";
import {PlatformLogo} from "@/components/platform-logo";
import {AuthVisualPanel} from "@/components/auth-visual-panel";

export function AuthPageFrame({children,backTo="/",backLabel="Home",wide=false}:{
 children:ReactNode;backTo:"/"|"/login";backLabel?:string;wide?:boolean
}){
 return <div className="af-auth-stage af-auth-split af-auth-redesign platform-brand">
   <AuthVisualPanel/>
   <main className={`af-auth-form-side af-auth-container mx-auto flex min-h-[100dvh] w-full flex-col justify-center ${wide?"max-w-[550px]":"max-w-[465px]"}`}>
    <section className="af-auth-card bg-white px-5 py-6 sm:px-8 sm:py-8">
     <header className="af-auth-brand-row">
 <div className="af-auth-brand-lockup"><PlatformLogo variant="mark" className="af-auth-symbol"/><span className="af-auth-wordmark" aria-hidden="true">AssetFlow<span>360</span></span></div>
 <Link to={backTo} className="af-auth-link-home"><ArrowLeft className="h-4 w-4"/>{backLabel}</Link>
 </header>
     {children}
    </section>
    <footer className="mt-5 flex items-center justify-center gap-1.5 text-center text-[11px] text-slate-500">
     <ShieldCheck className="h-3.5 w-3.5"/><span>Protected access · AssetFlow360</span>
    </footer>
   </main>
 </div>
}
