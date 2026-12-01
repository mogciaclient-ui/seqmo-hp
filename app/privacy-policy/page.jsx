import Link from 'next/link';
import { mail, phone, tel, hours } from '../site';
import './privacy.css';

export const metadata = {
  title: 'プライバシーポリシー',
  description: 'seQmo.の無料診断・お問い合わせ・サービス提供における個人情報の利用目的、管理、第三者提供、お問い合わせ窓口についてご案内します',
};

const policies = [
  ['個人情報の利用目的', <><p>お問い合わせや無料診断のお申し込み、サービスのご利用に伴い取得する個人情報を、次の目的で利用します</p><ul><li>お問い合わせへの回答、診断日程の調整、ご本人やご担当者の確認</li><li>無料診断の実施、結果のご説明、資料の送付</li><li>サービスのご提案、契約、提供、請求およびサポート</li><li>サービスに関する必要なご連絡</li></ul><p>上記の利用目的を超えて個人情報を取り扱う場合は、法令に基づく場合を除き、事前にご本人の同意を得ます</p></>],
  ['取得する情報', <><p>会社名、お名前、電話番号、メールアドレス、対象システムのURL、ご相談内容など、ご提供いただいた情報を取得します</p><p>また、ウェブサイトの利用に伴うアクセスログやCookie等の技術情報、契約やサービスの提供に必要な情報を取得する場合があります</p></>],
  ['個人情報の管理と保護', <p>個人情報の漏えい、滅失、毀損などを防止するため、通信の暗号化やアクセス制限など、適切な安全管理措置を講じます　取り扱う情報や業務の内容に応じて、管理体制と運用を継続的に見直します</p>],
  ['第三者提供と取り扱いの委託', <><p>法令に基づく場合などを除き、ご本人の同意なく個人情報を第三者に提供しません</p><p>お問い合わせの受け付けやサービス提供のため、必要な範囲で個人情報の取り扱いを外部事業者に委託する場合があります　委託先に対しては適切な監督を行います</p></>],
  ['開示・訂正・利用停止等のご請求', <p>ご本人から、保有する個人情報の開示、訂正、利用停止、削除等のご請求があった場合は、ご本人であることを確認したうえで、法令に従い対応します　下記のお問い合わせ窓口までご連絡ください</p>],
  ['Cookie等の利用', <p>本サイトでは、利便性の向上や利用状況の把握のため、Cookie等を使用する場合があります　ブラウザの設定により受け入れを拒否できますが、一部の機能が正常に利用できなくなる場合があります</p>],
  ['本ポリシーの変更', <p>法令やサービス内容の変更に応じて、本ポリシーを改定することがあります　重要な変更がある場合は、本サイト上でお知らせします</p>],
];

export default function PrivacyPolicy() {
  return <div className="privacy-page">
    <header className="privacy-heading"><div className="privacy-wrap"><p className="privacy-eyebrow">PRIVACY POLICY</p><h1>プライバシーポリシー</h1><p>個人情報の取り扱いについて</p></div></header>
    <div className="privacy-wrap privacy-content">
      <p className="privacy-intro">seQmo.を運営する株式会社MOGCIA（以下「当社」）は、お客さまからお預かりする個人情報を適切に取り扱い、関連法令を遵守して保護に努めます　本ポリシーでは、seQmo.のウェブサイト、無料診断およびサービス提供における個人情報の取り扱いについてご案内します</p>
      <div className="privacy-sections">{policies.map(([title,body],index)=><section key={title}><h2><span aria-hidden="true">{String(index+1).padStart(2,'0')}</span>{title}</h2><div className="privacy-body">{body}</div></section>)}</div>
      <section className="privacy-contact"><p className="privacy-eyebrow">CONTACT</p><h2>個人情報に関するお問い合わせ</h2><p>本ポリシーに関するご質問や個人情報の取り扱いに関するご依頼は、下記までご連絡ください</p><address>株式会社MOGCIA　個人情報保護担当<br/>〒810-0001<br/>福岡県福岡市中央区天神4-6-28<br/>いちご天神ノースビル7階</address><div className="privacy-contact-links"><a href={'mailto:'+mail}>{mail}</a><a href={tel}>{phone}</a></div><p className="privacy-hours">受付時間：{hours}</p></section>
      <Link className="privacy-home" href="/">トップページへ戻る →</Link>
    </div>
  </div>;
}
