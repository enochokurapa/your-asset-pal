import { Link, useLocation } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getPublicImportantLinks } from "@/lib/platform-links.functions";
import {getPublicSocialLinks,type SocialPlatform} from "@/lib/platform-social.functions";
import { useEffect, useRef, useState } from "react";
import { PlatformLogo } from "@/components/platform-logo";
import { Button } from "@/components/ui/button";
import { ArrowRight, Menu, X, Facebook, Instagram, Linkedin, Youtube, Twitter, Send, MessageCircle, Music2, UserRound, ChevronDown, LogIn, UserPlus } from "lucide-react";

const nav = [
 {to:"/features",label:"Features"},{to:"/solutions",label:"Solutions"},{to:"/industries",label:"Industries"},{to:"/pricing",label:"Pricing"},{to:"/contact",label:"Contact"}
] as const;

export function PublicHeader(){
 const [open,setOpen]=useState(false),[profile,setProfile]=useState(false);
 const profileRef=useRef<HTMLDivElement>(null),accountButton=useRef<HTMLButtonElement>(null),menuButton=useRef<HTMLButtonElement>(null),closeButton=useRef<HTMLButtonElement>(null),drawerRef=useRef<HTMLElement>(null);
 const pathname=useLocation().pathname;
 useEffect(()=>{setOpen(false);setProfile(false)},[pathname]);
 useEffect(()=>{
  if(!profile)return;
  const outside=(ev:PointerEvent)=>{if(!profileRef.current?.contains(ev.target as Node))setProfile(false)};
  const escape=(ev:KeyboardEvent)=>{if(ev.key==="Escape"){setProfile(false);accountButton.current?.focus()}};
  document.addEventListener("pointerdown",outside);document.addEventListener("keydown",escape);
  return()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",escape)};
 },[profile]);
 useEffect(()=>{
  if(!open)return;const prev=document.body.style.overflow;document.body.style.overflow="hidden";closeButton.current?.focus();
  const key=(ev:KeyboardEvent)=>{if(ev.key==="Escape")setOpen(false);if(ev.key==="Tab"){const f=Array.from(drawerRef.current?.querySelectorAll<HTMLElement>('a[href],button:not([disabled])')||[]);if(!f.length)return;if(ev.shiftKey&&document.activeElement===f[0]){ev.preventDefault();f.at(-1)?.focus()}else if(!ev.shiftKey&&document.activeElement===f.at(-1)){ev.preventDefault();f[0].focus()}}};
  const resize=()=>{if(innerWidth>=1024)setOpen(false)};
  document.addEventListener("keydown",key);window.addEventListener("resize",resize);
  return()=>{document.body.style.overflow=prev;document.removeEventListener("keydown",key);window.removeEventListener("resize",resize);menuButton.current?.focus()};
 },[open]);
 const links=nav.map(({to,label})=><Link key={to} to={to} onClick={()=>setOpen(false)} aria-current={pathname===to?"page":undefined}>{label}</Link>);
 return <header className="af-public-header sticky top-0 z-50 border-b bg-white">
  <div className="af-site-frame af-nav-row">
   <Link to="/" className="af-nav-brand" aria-label="AssetFlow360 home"><PlatformLogo variant="mark" className="af-nav-symbol"/><span className="af-nav-wordmark" aria-hidden="true">AssetFlow<span>360</span></span></Link>
   <nav className="af-nav-links" aria-label="Main navigation">{links}</nav>
   <div className="af-account-wrap" ref={profileRef}>
    <button type="button" ref={accountButton} className="af-account-button" aria-label="Account options" aria-expanded={profile} aria-controls="af-public-account-options" onClick={()=>{setOpen(false);setProfile(v=>!v)}}><UserRound className="h-5 w-5" aria-hidden="true"/></button>
    {profile&&<div className="af-account-menu" id="af-public-account-options" role="group" aria-label="Account options"><Link to="/login" onClick={()=>setProfile(false)}><LogIn className="h-5 w-5" aria-hidden="true"/>Sign in</Link><Link to="/register" onClick={()=>setProfile(false)}><UserPlus className="h-5 w-5" aria-hidden="true"/>Create a free account</Link></div>}
   </div>
   <button type="button" ref={menuButton} className="af-nav-menu-button" aria-label="Open navigation menu" aria-expanded={open} aria-controls="assetflow-mobile-drawer" onClick={()=>{setProfile(false);setOpen(true)}}><Menu className="h-5 w-5" aria-hidden="true"/></button>
  </div>
  {open&&<div className="af-v4-mobile-overlay"><button type="button" className="af-v4-drawer-backdrop" aria-label="Close navigation menu" onClick={()=>setOpen(false)} tabIndex={-1}/>
    <aside className="af-v4-drawer" ref={drawerRef} id="assetflow-mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile navigation">
     <div className="af-v4-drawer-head"><span className="af-nav-wordmark">AssetFlow<span>360</span></span><button type="button" className="af-nav-menu-button" ref={closeButton} aria-label="Close menu" onClick={()=>setOpen(false)}><X className="h-5 w-5" aria-hidden="true"/></button></div>
     <nav className="af-v4-mobile-links" aria-label="Mobile navigation">{links}</nav>
    </aside>
   </div>}
 </header>;
}

const socialIcons={
 whatsapp:MessageCircle,facebook:Facebook,instagram:Instagram,linkedin:Linkedin,
 x:Twitter,youtube:Youtube,tiktok:Music2,telegram:Send,
} satisfies Record<SocialPlatform,typeof MessageCircle>;
const secondary=[
 {to:"/about",label:"About"},
 {to:"/fixed-asset-management-africa",label:"Asset Management in Africa"},
 {to:"/contact",label:"Contact Us"},
 {to:"/privacy",label:"Privacy Policy"},
 {to:"/terms",label:"Terms of Use"},
] as const;
function FloatingSocialProfiles(){
 const getter=useServerFn(getPublicSocialLinks);
 const {data:links=[]}=useQuery({queryKey:["public-social-links"],queryFn:()=>getter(),staleTime:60_000,retry:1});
 const profiles=links.filter(l=>l.platform!=="whatsapp").slice(0,6);
 if(!profiles.length)return null;
 return <nav aria-label="Official social media" className="fixed bottom-[88px] right-5 z-40 flex flex-col items-center gap-2 sm:bottom-[102px] sm:right-8">
  {profiles.map(link=>{
   const Icon=socialIcons[link.platform];
   return <a key={link.platform} href={link.url} target="_blank" rel="noopener noreferrer"
    title={"AssetFlow on "+link.platform} aria-label={"Open AssetFlow "+link.platform+" profile"}
    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d9e4e8] bg-white text-[#23475a] shadow-md transition-transform duration-200 hover:scale-105 motion-reduce:transition-none">
    <Icon className="h-4 w-4" aria-hidden="true"/>
   </a>;
  })}
 </nav>;
}
function FloatingWhatsApp(){
 const getter=useServerFn(getPublicSocialLinks);
 const {data:links=[]}=useQuery({queryKey:["public-social-links"],queryFn:()=>getter(),staleTime:60_000,retry:1});
 const chat=links.find(link=>link.platform==="whatsapp");
 if(!chat)return <Link to="/contact" aria-label="Contact AssetFlow support" title="Contact AssetFlow support"
   className="fixed bottom-5 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-[#bf7043] text-white shadow-lg transition-transform duration-200 hover:scale-105 motion-reduce:transition-none sm:bottom-7 sm:right-7">
   <MessageCircle className="h-6 w-6" aria-hidden="true"/>
 </Link>;
 return <a href={chat.url} target="_blank" rel="noopener noreferrer"
   aria-label="Chat with AssetFlow support on WhatsApp" title="Chat with us on WhatsApp"
   className="fixed bottom-5 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-[#25D366] text-white shadow-[0_8px_28px_rgba(10,70,45,.28)] transition-transform duration-200 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] motion-reduce:transition-none sm:bottom-7 sm:right-7">
   <svg aria-hidden="true" viewBox="0 0 32 32" fill="currentColor" className="h-8 w-8">
     <path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.5a10.5 10.5 0 0 1-5.3-1.4l-.4-.2-3.9 1 1-3.8-.3-.4A10.5 10.5 0 1 1 16 26.5Zm5.7-7.8c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2c-.2.3-.8 1-1 1.1-.2.2-.4.2-.8 0-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.8-1.7-2.1-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.5 0-.7s-.7-1.7-1-2.4c-.3-.6-.5-.6-.7-.6h-.6c-.2 0-.6.1-.9.5-.3.3-1.2 1.2-1.2 2.9s1.2 3.3 1.4 3.5c.2.2 2.4 3.7 5.8 5.2.8.4 1.4.6 1.9.8.8.2 1.5.2 2 .1.6-.1 1.8-.7 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.5Z"/>
   </svg>
 </a>;
}
export function PublicFooter(){
 const getLinks=useServerFn(getPublicImportantLinks);
 const getSocial=useServerFn(getPublicSocialLinks);
 const {data:links=[]}=useQuery({
  queryKey:["public-important-links"],queryFn:()=>getLinks(),staleTime:60_000,retry:1,
 });
 const {data:social=[]}=useQuery({
  queryKey:["public-social-links"],queryFn:()=>getSocial(),staleTime:60_000,retry:1,
 });
 return <footer className="af-site-frame af-public-footer overflow-hidden text-white">
   <div className="mx-auto grid min-w-0 grid-cols-1 gap-7 px-5 pb-7 pt-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-8 sm:px-8 sm:pb-10 sm:pt-12">
     <div className="min-w-0 max-w-md">
       <span className="inline-flex items-center gap-2.5">
         <PlatformLogo variant="mark" className="h-11 w-11 shrink-0"/>
         <span className="text-lg font-semibold tracking-tight text-white">AssetFlow 360</span>
       </span>
       <p className="mt-4 text-sm leading-7 text-slate-300">
        Asset registration, verification, location control and lifecycle management in one adaptable platform.
       </p>
     </div>
     <div className="flex min-w-0 flex-col gap-3 sm:items-end">
       <nav aria-label="Footer social media" className="flex flex-wrap items-center gap-2">
         {social.map(link=>{
           const Icon=socialIcons[link.platform];
           return <a href={link.url} key={link.platform} target="_blank"
             rel="noopener noreferrer" title={link.platform==="x"?"X":link.platform}
             aria-label={"Visit AssetFlow on "+link.platform}
             className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-slate-200 transition-colors hover:border-[#d58b55] hover:bg-white/10 hover:text-white">
             <Icon className="h-4 w-4" aria-hidden="true"/>
           </a>;
         })}
       </nav>
       {links.length>0&&<nav aria-label="Other websites" className="flex max-w-md flex-wrap gap-x-3 gap-y-2 text-xs text-slate-200 sm:justify-end">
         {links.map(link=><a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer"
           title={link.description||undefined} className="max-w-full break-words hover:text-white">{link.title}</a>)}
       </nav>}
     </div>
   </div>
   <div className="af-public-footer-copyright border-t border-white/15">
     <div className="mx-auto flex min-w-0 flex-col gap-3 px-5 py-5 text-xs leading-5 text-[#ececff] sm:flex-row sm:items-center sm:justify-between sm:px-8">
       <span className="text-xs">© {new Date().getFullYear()} AssetFlow 360. All rights reserved.</span>
       <nav aria-label="Legal and company information" className="grid min-w-0 grid-cols-2 gap-x-4 gap-y-2 sm:flex sm:flex-wrap sm:items-center sm:gap-x-5">
         {secondary.map(n=><Link key={n.to} to={n.to} className="transition-colors hover:text-white">{n.label}</Link>)}
       </nav>
     </div>
   </div>
 </footer>;
}
export function PublicShell({children}:{children:React.ReactNode}){return <div className="af-public-site af-public-v4 min-h-screen"><style>{`@keyframes af-appear{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}@keyframes af-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}@keyframes af-pulse{0%,100%{opacity:.5}50%{opacity:1}}.af-enter{animation:af-appear .7s both}.af-enter-late{animation:af-appear .85s .2s both}.af-float{animation:af-float 7s ease-in-out infinite}.af-softpulse{animation:af-pulse 5s ease-in-out infinite}@media(prefers-reduced-motion:reduce){.af-enter,.af-enter-late,.af-float,.af-softpulse{animation:none!important}}`}</style><PublicHeader/><div className="af-site-frame min-w-0 bg-white">{children}</div><PublicFooter/><FloatingSocialProfiles/><FloatingWhatsApp/></div>}
