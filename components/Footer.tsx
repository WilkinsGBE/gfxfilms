import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10">
      <div className="px-6 max-w-6xl mx-auto py-10 grid md:grid-cols-4 gap-8 text-sm">
        <div className="col-span-2">
          <h3 className="font-semibold">GFX FILMS</h3>
          <p className="text-white/70 mt-2 max-w-md">Performance-first short-form video editing for creators, coaches, and brands.</p>
        </div>
        <div>
          <h4 className="text-white/80 font-medium">Company</h4>
          <ul className="mt-3 space-y-2 text-white/70">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/portfolio">Portfolio</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white/80 font-medium">Contact</h4>
          <ul className="mt-3 space-y-2 text-white/70">
            <li><a href="mailto:hello@gfxfilms.studio">hello@gfxfilms.studio</a></li>
            <li><a href="#">Twitter</a></li>
            <li><a href="#">Instagram</a></li>
          </ul>
        </div>
      </div>
      <div className="px-6 max-w-6xl mx-auto py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-white/60">
        <p>© {new Date().getFullYear()} GFX Films. All rights reserved.</p>
        <div className="mt-3 sm:mt-0 flex items-center gap-4">
          <Link href="#">Privacy</Link>
          <Link href="#">Terms</Link>
        </div>
      </div>
    </footer>
  );
}

