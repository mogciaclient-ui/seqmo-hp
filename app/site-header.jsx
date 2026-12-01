'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { nav } from './site';
import SectionLink from './section-link';

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header site-header" onKeyDown={event => {
      if (event.key === 'Escape') setOpen(false);
    }}>
      <div className="wrap header-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Image src="/seqmo-logo.png" width={1808} height={495} alt="seQmo. ホーム" priority unoptimized />
        </Link>
        <nav id="site-navigation" className={`header-nav site-navigation${open ? ' is-open' : ''}`} aria-label="メインメニュー">
          {nav.map(([name, href]) => (
            <SectionLink key={href} href={href} onClick={() => setOpen(false)}>{name}</SectionLink>
          ))}
        </nav>
        <Link href="/contact/" className="header-contact" onClick={() => setOpen(false)}>無料診断はコチラ</Link>
        <button type="button" className="menu-toggle" aria-label={open ? 'メニューを閉じる' : 'メニューを開く'} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
          <span className="menu-toggle-icon" aria-hidden="true"><i/><i/></span>
        </button>
      </div>
    </header>
  );
}
