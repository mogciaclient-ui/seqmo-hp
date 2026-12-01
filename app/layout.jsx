import Link from 'next/link';
import Image from 'next/image';
import { company, privacy } from './site';
import SiteHeader from './site-header';
import SectionLink, { CleanSectionUrl } from './section-link';
import './site-header.css';
import './globals.css';
import './footer.css';

const siteTitle = 'seQmo.｜AIによるシステムセキュリティ監視';
const siteDescription = '業務システムやホームページに潜むセキュリティリスクを、AIで継続的に監視・分析し、分かりやすくお知らせするseQmo.。現在の状態や管理上の課題を確認できる無料セキュリティ診断も実施しています。';
const shareLogo = { url: '/seqmo-share-white.jpg', width: 1200, height: 630, alt: 'seQmo.' };

export const metadata = {
  title: { default: siteTitle, template: '%s｜seQmo.' },
  description: siteDescription,
  applicationName: 'seQmo.',
  other: {
    'og:image': shareLogo.url,
    'og:image:width': String(shareLogo.width),
    'og:image:height': String(shareLogo.height),
    'og:image:alt': shareLogo.alt,
    'twitter:image': shareLogo.url,
    'twitter:image:alt': shareLogo.alt,
  },
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    siteName: 'seQmo.',
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
  },
};
export default function RootLayout({children}) {
  return <html lang="ja"><body>
    <a className="skip" href="#main">本文に移動</a>
    <SiteHeader/>
    <CleanSectionUrl/>
    <main id="main">{children}</main>
    <footer className="site-footer"><div className="wrap">
      <div className="footer-signature"><Link className="footer-brand" href="/"><Image src="/seqmo-logo.png" width={1808} height={495} unoptimized alt="seQmo. ホーム"/></Link><p>AI SYSTEM SECURITY</p></div>
      <nav className="footer-navigation" aria-label="フッターメニュー">
        <SectionLink href="/#features">seQmo.とは</SectionLink><SectionLink href="/#pricing">料金プラン</SectionLink><SectionLink href="/#rebuild">システム再構築</SectionLink><SectionLink href="/#freecheck">無料診断</SectionLink><SectionLink href="/#faq">よくあるご質問</SectionLink><Link href="/contact/">お問い合わせ</Link>
      </nav>
      <div className="wf-footer-bottom"><div className="footer-legal"><a href={company}>運営会社</a><a href={privacy}>プライバシーポリシー</a></div><span>© seQmo.</span></div>
    </div></footer>
  </body></html>;
}
