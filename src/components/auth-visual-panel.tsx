import {PlatformLogo} from "@/components/platform-logo";
export function AuthVisualPanel(){
 return <aside aria-label="AssetFlow360 workspace" className="af-auth-visual"><div className="af-auth-hero-logo"><PlatformLogo variant="mark" className="af-auth-symbol"/><span className="af-auth-wordmark" aria-hidden="true">AssetFlow<span>360</span></span></div><div className="af-auth-hero-copy"><h2>Every asset.<br/><span>Accounted for.</span></h2><p>One secure workspace for your organisation.</p></div></aside>;
}
