import Link from "next/link"
import Nav from "./Nav"
import MobileNavLazy from "./MobileNavLazy"
export default function Header(){
 return <header className="sticky top-0 z-30 border-b border-white/5 bg-primary/95 py-5 text-white">
 <div className="site-shell flex items-center justify-between gap-4">
 <Link href="/" aria-label="Albérico Jr. — página inicial" className="inline-flex min-h-6 items-center py-1 text-2xl font-semibold tracking-tight">Albérico <span className="text-accent">Jr.</span></Link>
 <div className="hidden items-center gap-8 xl:flex"><Nav/><Link href="/contact" className="site-link">Vamos conversar</Link></div>
 <div className="xl:hidden"><MobileNavLazy/></div>
 </div></header>
}
