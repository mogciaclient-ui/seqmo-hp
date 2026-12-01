import Link from 'next/link';
import { Problem } from './lp-sections';
import './home.css';
import './lp.css';
import './lp-new.css';
import './wireframe.css';

function Action({children='無料診断を申し込む',href='/contact/',outline=false}) {return <Link className={`wf-button${outline?' outline':''}`} href={href}>{children}</Link>}
function Icon({type='shield'}) {const paths={shield:<path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6Z"/>,code:<path d="m8 6-6 6 6 6m8-12 6 6-6 6"/>,server:<><rect x="3" y="3" width="18" height="7" rx="1"/><rect x="3" y="14" width="18" height="7" rx="1"/><path d="M6 6h2m-2 11h2"/></>,clock:<><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 3"/></>,search:<><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></>,chart:<path d="M1 12h5l3-8 6 16 3-8h5"/>,report:<><path d="M6 2h9l4 4v16H6Z M14 2v6h5 M9 12h7m-7 4h7"/></>,refresh:<><path d="M20 9a8 8 0 0 0-14-4L3 8m0-5v5h5M4 15a8 8 0 0 0 14 4l3-3m0 5v-5h-5"/></>,calendar:<><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 11h18"/></>,bell:<><path d="M4 17h16l-2-4V9a6 6 0 0 0-12 0v4Z M10 21h4"/></>,globe:<><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></>};return <span className="wf-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{paths[type]||paths.shield}</svg></span>}
function Section({no,label,id,soft=false,title,children}) {
  const divider = ['02','03','05','07','09'].includes(no);
  return <section id={id} className={`wf-section${soft?' wf-soft':''}${divider?' wf-section-divided':''}`}>
    {divider&&<div className="wf-section-ornament wf-container" aria-hidden="true"><span/><i/><i/><i/><span/></div>}
    <div className="wf-container wf-section-grid"><div className="wf-index"><span>{no}</span><p>{label}</p>{id==='faq'&&<h2 className="wf-faq-title">よくあるご質問</h2>}</div><div className="wf-content">{title&&<h2>{title}</h2>}{children}</div></div>
  </section>;
}

function Cards({items,cols=3}) {return <div className={`wf-cards wf-cols-${cols}`}>{items.map(([title,body,type])=><article className="wf-card" key={title}><Icon type={type}/><div><h3>{title}</h3>{body&&<p>{body}</p>}</div></article>)}</div>}
function Table({head,rows,groups}) {
  const renderRow = ([label,...cells]) => <tr key={label}><th scope="row">{label}</th>{cells.map((x,i)=><td key={i}>{x}</td>)}</tr>;
  return <div className="wf-table-scroll"><table className={`wf-table${groups?' wf-table-grouped':''}`}><thead><tr>{head.map((x,index)=><th scope="col" key={index}>{x}</th>)}</tr></thead>{groups ? groups.map(({title,start,end})=><tbody key={title}><tr className="wf-table-group"><th colSpan={head.length} scope="rowgroup">{title}</th></tr>{rows.slice(start,end).map(renderRow)}</tbody>) : <tbody>{rows.map(renderRow)}</tbody>}</table></div>;
}

const features = [
  ['新しいリスクに、いち早く気づく', '脆弱性・公式情報監視', '使用している技術の新たな脆弱性やアップデート、サポート終了などの情報を継続的にチェックします', 'shield'],
  ['システムにも、定期点検を', 'AIセキュリティスキャン', 'システムの構成や設定、使用している技術などを定期的に点検　必要に応じて、AIが追加の確認項目を選びます', 'search'],
  ['いつもと違う、に気づく', '稼働・異常監視', 'システムの停止や応答の変化、サーバー環境の異常などを監視します', 'chart'],
  ['外からは見えないところまで', '内部セキュリティ監視', '不審なログインやアクセス、クラウドの設定、ソースコードなど、システム内部のリスクを確認します', 'shield', '※トータル監視プラン対象'],
  ['ひとつひとつの情報を、つなげる', 'AI総合分析', '複数の監視結果を関連づけ、前回からの変化や対応の優先順位を整理します', 'refresh'],
  ['むずかしいことも、分かりやすく', 'AIによる説明・通知', '何が起きているのか、どのような影響が考えられるのか　確認すべきポイントや対応の選択肢を、根拠を添えて分かりやすくお伝えします', 'report'],
];
const reports = [
  ['月次セキュリティ管理報告書', '日々の管理を、毎月の記録に', '毎月の監視・点検結果や、前月からの変化、確認・対応が推奨される項目をまとめてお届けします', 'calendar'],
  ['セキュリティ管理実施報告書', '取引先にも、伝えられる取り組みを', 'どのようなセキュリティ管理を行っているのか　監視・点検の実施内容や管理状況を、取引先への説明資料として活用できます', 'report'],
  ['インシデント記録報告書', '万が一のときも、振り返れるように', '問題が発生した際に確認できた情報や検知・通知の履歴、対応状況を整理し、今後の対策や関係者への説明に役立てます', 'bell'],
];
const faqs = [
  [
    "セキュリティの専門知識がなくても利用できますか？",
    [
      "はい　専門的な知識は必要ありません　何が起きているのか、どのような対応が必要なのかを、AIが分かりやすい言葉でお伝えします"
    ]
  ],
  [
    "現在使っているシステムにも導入できますか？",
    [
      "はい　他社が開発したシステムでも、外部監視プランをご利用いただけます　システムの構成や公開範囲によって監視できる項目が異なるため、まずは無料診断をご案内しています"
    ]
  ],
  [
    "システムを開発した会社への連絡は必要ですか？",
    [
      "外部監視プランでは、原則として開発会社による改修や設定変更は必要ありません　ただし、システムの構成や契約内容によっては、事前の確認や許可が必要になる場合があります"
    ]
  ],
  [
    "UTMやウイルス対策ソフトとの違いは何ですか？",
    [
      "ウイルス対策ソフトやUTMは、主にパソコンやネットワークを守るための対策です",
      "seQmo.では、プログラムの脆弱性や使用技術、サーバーの設定など、システムそのものが抱えるリスクを監視します",
      "それぞれの役割が異なるため、組み合わせてご利用いただくことをおすすめしています"
    ]
  ],
  [
    "外部監視では、どこまで確認できますか？",
    [
      "サーバー環境や通信状況、使用技術、外部から確認できる脆弱性などを監視します",
      "システム内部の情報や、外部に公開されていない設定などは確認できません　確認できない項目については、未確認または監視対象外として明示します"
    ]
  ],
  [
    "管理画面を毎日確認する必要はありますか？",
    [
      "いいえ　対応が必要なことが見つかった際には、通知でお知らせします　また、毎月の監視・点検状況は報告書にまとめてお届けします"
    ]
  ],
  [
    "24時間対応していますか？",
    [
      "自動監視は24時間継続して行います　重要な問題を検知した際には、営業時間に関係なく自動でお知らせします",
      "担当者によるお問い合わせやご相談への対応は、平日10:00〜17:00となります"
    ]
  ],
  [
    "AIが間違った判断をすることはありませんか？",
    [
      "AIの分析結果が常に正しいとは限りません　そのため、危険度の判定にはあらかじめ定めたルールを使用し、AIの分析には判断の根拠を添えます",
      "また、システムに影響を与える保護操作は、AIの判断だけでは実行しません"
    ]
  ],
  [
    "問題が見つかった場合、修正もしてもらえますか？",
    [
      "外部監視プランでは、確認された問題や推奨される対応方法をお知らせします　実際の修正については、現在の開発会社や保守会社へご相談ください",
      "seQmo.が開発したシステムを対象とするトータル監視プランでは、保守契約の範囲内で修正・更新にも対応します"
    ]
  ],
  [
    "seQmo.を導入すれば、情報漏洩を防げますか？",
    [
      "すべての情報漏洩やセキュリティ事故を防げるわけではありません",
      "seQmo.は、継続的な監視や点検を通じてリスクの早期発見と対応を支援し、日々のセキュリティ管理の記録を残すサービスです"
    ]
  ],
  [
    "報告書は取引先にも提出できますか？",
    [
      "はい　セキュリティ管理実施報告書は、取引先などへの管理状況の説明資料としてご活用いただけます",
      "なお、安全性を保証する証明書や第三者認証ではありません"
    ]
  ],
  [
    "古いシステムの作り直しも相談できますか？",
    [
      "はい　seQmo.では、現在の業務内容やデータの移行方法を確認し、セキュリティ監視と継続保守を前提としたシステムの再構築をご提案しています"
    ]
  ],
  [
    "無料診断だけでも申し込めますか？",
    [
      "もちろんです　無料診断後にseQmo.の導入やシステム開発をご契約いただく必要はありません",
      "まずは、現在お使いのシステムの状態を知る機会としてご活用ください"
    ]
  ]
];
export default function Home(){return <div className="home lp wf-home">
<div className="wf-notice"><div className="wf-container"><b>お知らせ</b><span>PHPの重大な脆弱性が公表されました。御社への影響を無料診断で確認してみませんか？</span></div></div>
<section className="wf-hero"><div className="wf-container wf-hero-grid"><div><p className="wf-hero-brand"><img src="/seqmo-logo.png" width="1808" height="495" alt="seQmo." fetchPriority="high"/></p><p className="wf-eyebrow">AI SYSTEM SECURITY</p><h1>システムにも、<br/><em>セキュリティ対策を</em></h1><p className="wf-hero-service">AIによるシステムセキュリティ監視サービス</p><p className="wf-hero-description">システムに潜む見えないリスクを継続的に監視し、AIが必要な対応を分かりやすくお知らせします</p><div className="wf-actions"><Action>無料診断を申し込む</Action><Action outline>導入について相談する</Action></div></div><figure><img src="/security-hero.png" alt="AIによるシステムの監視とセキュリティ対策" width="1628" height="966"/></figure></div></section>
<div className="wf-message-band" role="img" aria-label="AI SYSTEM SECURITY / SECURITY MONITORING / RISK DETECTION / SYSTEM SUPPORT">
  <div className="wf-message-track" aria-hidden="true">{[0,1].map(copy=><div className="wf-message-group" key={copy}>{['AI SYSTEM SECURITY','SECURITY MONITORING','RISK DETECTION','SYSTEM SUPPORT'].map(text=><span key={text}>{text}<i/></span>)}</div>)}</div>
</div>
<Problem/>
<Section no="02" label="SYSTEM SECURITY" soft title={<>セキュリティ対策にも、<br/>それぞれの役割があります</>}>
  <div className="wf-roles-intro"><p>ウイルス対策ソフトやUTMだけでは、業務システムそのものの状態まで把握できるとは限りません</p><p>プログラムの弱点、サーバーの設定、使用技術の古さなど、システム特有のリスクにも目を向けることが大切です</p></div>
  <div className="wf-security-roles">
    <article><div className="wf-role-heading"><span aria-hidden="true">01</span><h3>PC・ネットワークの<br/>セキュリティ</h3></div><figure><img src="/pc-network-security.png" width="1254" height="1254" alt="チェック付きのセキュリティモニターとWi-Fiルーター" loading="lazy"/></figure><div className="wf-role-copy"><p className="wf-role-point">脅威から守る</p><p>ウイルスや不正な通信などの脅威から、PCやネットワークを守る</p></div></article>
    <span className="wf-role-plus" aria-hidden="true">＋</span>
    <article><div className="wf-role-heading"><span aria-hidden="true">02</span><h3>システムの<br/>セキュリティ</h3></div><figure><img src="/system-security-review.png" width="1254" height="1254" alt="システムのセキュリティ状態を確認する担当者" loading="lazy"/></figure><div className="wf-role-copy"><p className="wf-role-point">リスクを把握する</p><p>プログラムや設定、使用技術など、システムそのものが抱えるリスクを把握する</p></div></article>
  </div>
  <div className="wf-roles-closing"><span className="wf-roles-connector" aria-hidden="true"/><p>これまでのセキュリティ対策に、<br/><strong>システムを継続的に見守るという視点を</strong></p><p className="wf-roles-signature">それが、<img src="/seqmo-logo.png" width="1808" height="495" alt="seQmo." loading="lazy"/>です</p></div>
</Section>
<Section no="03" label="SECURITY TOPICS" title="意外と身近な、セキュリティの話">
  <p>システムを取り巻くセキュリティ環境は、日々変化しています</p>
  <div className="wf-risk-context"><h3>脆弱性の発見から、対応まで</h3><p>新たな脆弱性が公表されると、短期間で攻撃に悪用されることがあります</p><p>修正や更新が完了する前に、攻撃を受ける可能性もあります</p></div>
  <h3 className="wf-topics-heading">数字で見る、中小企業のセキュリティ事情</h3>
  <div className="wf-stats">{[['69.7','%','組織的な体制が未整備'],['73','万円','平均被害額'],['5.8','日','復旧までの平均日数'],['約7','割','被害が取引先にも波及']].map(([n,u,t])=><div key={t}><strong>{n}<small>{u}</small></strong><p>{t}</p></div>)}</div>
  <p className="wf-fine wf-stat-source">※出典：<a href="https://www.ipa.go.jp/security/reports/sme/sme-survey2024.html">IPA「2024年度 中小企業における情報セキュリティ対策に関する実態調査」</a>（全国の中小企業等4,191社を対象／集計対象は項目により異なります）</p>
  <div className="wf-vulnerability-stat"><div><p className="wf-vulnerability-audience">不正アクセス被害を受けた企業のうち</p><h3>脆弱性を突かれた企業</h3><div className="wf-vulnerability-donut" role="img" aria-label="不正アクセス被害企業419社のうち、脆弱性を突かれたと回答した企業は48％"><svg viewBox="0 0 200 200" aria-hidden="true"><circle className="wf-donut-track" cx="100" cy="100" r="80"/><circle className="wf-donut-value" cx="100" cy="100" r="80" pathLength="100" strokeDasharray="48 52" transform="rotate(-90 100 100)"/></svg><p className="wf-vulnerability-value" aria-hidden="true">48<span>%</span></p></div></div><div><p>セキュリティパッチの未適用など、脆弱性を突かれたと回答した割合</p><p className="wf-fine">IPA 2024年度実態調査<br/>不正アクセス被害企業419社を対象</p><a className="wf-vulnerability-source" href="https://www.ipa.go.jp/pressrelease/2024/press20250214.html">IPA 独立行政法人 情報処理推進機構</a></div></div>
  <h3 className="wf-topics-heading">システムを取り巻く、3つのリスク</h3>
  <div className="wf-news wf-topic-cards">{[
    ['01 / VULNERABILITY','突然見つかる、システムの弱点',[
      '昨日まで問題なく使っていたシステムでも、新たな脆弱性が発見されることがあります',
      '使用している技術の脆弱性を把握し、システムへの影響を確認することが大切です',
    ]],
    ['02 / SECURITY UPDATE','システムを取り巻く技術も日々変化する',[
      'システムには、さまざまな技術や外部サービスが使われています',
      'それぞれの更新情報を把握し、対応の必要性を確認することが大切です',
    ]],
    ['03 / END OF SUPPORT','動いているから、大丈夫？',[
      'システムを構成する技術にも寿命があります',
      'サポートが終了すると、新たな脆弱性が発見されても、公式の修正が提供されなくなることがあります',
    ]],
  ].map(([category,title,paragraphs])=><article key={category}>
    {category==='01 / VULNERABILITY' ? <figure className="wf-topic-image"><img src="/security-vulnerability-discovery.png" width="1254" height="1254" alt="システムの脆弱性を発見した担当者と警告が表示されたモニター" loading="lazy"/></figure> : category==='03 / END OF SUPPORT' ? <figure className="wf-topic-image"><img src="/security-worried-worker.png" width="1254" height="1254" alt="パソコンに向かい、システムを使い続けてよいか悩む担当者" loading="lazy"/></figure> : <figure className="wf-topic-image"><img src="/security-technology-updates.png" width="1254" height="1254" alt="フレームワークやデータベース、外部サービスなどの更新状況を確認する担当者" loading="lazy"/></figure>}
    <small>{category}</small><h4>{title}</h4><div className="wf-topic-body">{paragraphs.map(text=><p key={text}>{text}</p>)}</div>
  </article>)}</div>
  <h3 className="wf-topics-message">使い続けるものだから、見守り続けることも大切に</h3>
</Section>
<Section no="04" label="ABOUT seQmo." id="features" soft title="むずかしいセキュリティ管理は、AIに">
  <p>seQmo.（セキュモ）は、AIによるシステムセキュリティ監視サービスです</p>
  <p>普段使っている業務システムやホームページ　そこに使われている技術やサーバー環境を継続的にチェックし、気になる変化やセキュリティ上のリスクをお知らせします</p>
  <p>専門的な知識がなくても、システムの状態を把握できる　そんなセキュリティ管理を目指しています</p>
  <h3 className="wf-subheading">seQmo.が日々行っていること</h3>
  <div className="wf-monitor-flow">{[['情報収集','globe'],['照合','server'],['スキャン','search'],['AI分析','chart'],['通知','bell'],['記録・報告','report']].map(([text,icon])=><div key={text}><Icon type={icon}/><b>{text}</b></div>)}</div>
  <div className="wf-detail-features">{features.map(([title,name,body,icon,note],index)=><article className="wf-detail-feature" key={name}>
    <div className="wf-detail-feature-top"><span className="wf-detail-number">{String(index+1).padStart(2,'0')}</span><Icon type={icon}/></div>
    <p className="wf-detail-name"><strong>{name}</strong></p><h3>{index >= 4 ? title.split('、').map((phrase,part)=><span className="wf-feature-phrase" key={phrase}>{phrase}{part===0?'、':''}</span>) : title}</h3><p className="wf-detail-description">{body}</p>{note&&<p className="wf-detail-note">{note}</p>}
  </article>)}</div>

  <p className="wf-fine wf-service-scope">※seQmo.は監視・分析・通知を通じてセキュリティ管理を支援するサービスです<br/>システムの修正やアップデートは監視サービスの提供範囲に含まれず、保守契約や個別の取り決めに基づく対応となります</p>
</Section>
<Section no="05" label="REPORTS" title="日々のセキュリティ管理を、カタチに">
  <p>セキュリティ対策は、行うことだけでなく、その記録を残すことも大切です</p>
  <p>seQmo.では、日々の監視や点検の結果、発見されたリスク、確認できた対応状況を報告書にまとめてお届けします</p>
  <p>毎日管理画面を確認しなくても、システムの管理状況を把握できます</p>
  <div className="wf-report-list">{reports.map(([name,title,body,icon],index)=><article className="wf-report-item" key={name}>
    <div className="wf-report-icon"><Icon type={icon}/><span className="wf-detail-number">{String(index+1).padStart(2,'0')}.</span></div>
    <div><h3>{name}</h3><p className="wf-report-tagline"><strong>{title}</strong></p><p>{body}</p></div>
  </article>)}</div>
  <p className="wf-fine">※報告書は実施した監視・点検・対応の記録であり、安全性を保証するものや第三者認証ではありません</p>
</Section>
<Section no="06" label="PLANS" id="pricing" soft title={<>今のシステムにも、<br/>これからのシステムにも</>}>
  <p>seQmo.では、システムの構成や管理環境に合わせた、2つの監視プランをご用意しています</p>
  <p>顧客管理や受発注管理などの業務システムから、ホームページまで</p>
  <p>掲載した用途に限らず、まずはお気軽にご相談ください</p>
  <div className="wf-pricing-plans wf-pricing-summary">{[
    ['EXTERNAL MONITORING','外部監視プラン','他社開発システム向け','今あるシステムを、外から見守る','現在お使いのシステムを大きく変更することなく、外部から確認できる情報をもとにセキュリティ監視を行います',[
      '外部から取得できる情報を活用した監視',
      'システムの改修・監視機能の組み込みは原則不要',
      'システムの構成や環境に応じた監視',
    ],['※システムによって、利用できる監視機能や取得できる情報は異なります']],
    ['TOTAL MONITORING','トータル監視プラン','seQmo.開発システム向け','外側も、内側も、見守る','システムの開発段階から監視環境を整え、外部からは確認できない内部の情報も活用したセキュリティ監視を行います',[
      '外部・内部の情報を活用した監視',
      'システムの構成に合わせた監視環境の整備',
      '開発・保守環境と連携したセキュリティ管理',
    ],['※システム開発費は別途必要です','※システムの修正・更新は、個別の保守契約に基づく対応となります']],
  ].map(([label,name,target,tagline,description,points,notes])=><article className="wf-pricing-plan" key={name}>
    <div className="wf-plan-heading"><p className="wf-plan-label">{label}</p><h3>{name}</h3><p className="wf-plan-target">{target}</p></div>
    <p className="wf-plan-price">月額 <strong>25,000<span>円</span></strong></p>
    <div className="wf-plan-overview"><p className="wf-plan-tagline"><strong>{tagline}</strong></p><p className="wf-plan-description">{description}</p><ul>{points.map(point=><li key={point}>{point}</li>)}</ul></div>
    <div className="wf-plan-notes">{notes.map(note=><p className="wf-plan-note" key={note}>{note}</p>)}</div>
  </article>)}</div>
  <h3 className="wf-subheading">プラン比較</h3>
  <p className="wf-table-guide">外部からの監視と、内部情報を活用した監視　確認できる範囲を比べてみてください</p>
  <Table head={['監視・サービス内容','外部監視プラン','トータル監視プラン']} groups={[{title:'01 / 基本の監視',start:0,end:6},{title:'02 / 内部の監視',start:6,end:12},{title:'03 / 分析・通知・報告',start:12,end:18},{title:'04 / 月額料金',start:18,end:19}]} rows={[
    ['公式セキュリティ情報の収集','○','○'],
    ['使用技術・バージョンの把握','△','○'],
    ['脆弱性・サポート終了の監視','△','○'],
    ['定期セキュリティスキャン','△','○'],
    ['サーバー・通信環境の監視','△','○'],
    ['システム稼働監視','△','○'],
    ['内部セキュリティ監視','―','○'],
    ['不審なログイン・アクセスの検知','―','○'],
    ['クラウド・データベースの設定監視','―','○'],
    ['ソースコードのセキュリティチェック','―','○'],
    ['ライブラリ・依存関係の監視','―','○'],
    ['バックアップ実施状況の確認','―','○'],
    ['AIによる分析','外部情報をもとに分析','内部情報を含めた総合分析'],
    ['セキュリティリスク・異常の通知','○','○'],
    ['AIアシスタント','○','○'],
    ['月次セキュリティ管理報告書','○','○'],
    ['セキュリティ管理実施報告書','○','○'],
    ['インシデント記録報告書','○','○'],
    ['月額料金',<strong>¥25,000</strong>,<strong>¥25,000</strong>],
  ]}/>
  <ul className="wf-plan-legend"><li>○：プランの標準対応項目</li><li>△：システムの構成や環境によって対応可否・監視範囲が異なる項目</li><li>―：対象外</li></ul>
  <div className="wf-plan-disclosures">
    <p className="wf-fine">※実際の監視範囲は、システムの構成・公開範囲・サーバー環境・接続状況などによって異なります</p>
    <p className="wf-fine">※外部監視プランでは、すべての監視機能を利用できるとは限りません　導入前に監視可能な範囲を確認し、ご案内します</p>
    <p className="wf-fine">※確認できない項目は、未確認または監視対象外として明示します</p>
    <p className="wf-fine">※システムの修正・更新は監視サービスの提供範囲に含まれず、個別の保守契約や取り決めに基づく対応となります</p>
  </div>
  <div className="wf-pricing-consult"><h3>御社のシステムは、どこまで監視できる？</h3><p>使用している技術やサーバー環境によって、確認できる情報や利用できる監視機能は異なります</p><p>まずは無料セキュリティ診断で、現在のシステムの状態や、seQmo.で監視できる範囲を確認してみませんか？</p><Action>無料診断を申し込む</Action></div>
</Section>
<Section no="07" label="REBUILD" id="rebuild" title={<>作るときから、<br/>守ることを考える</>}>
  <p>長年使い続けている業務システム　今は問題なく動いていても、使用技術のサポート終了や開発環境の変化によって、将来的に修正や更新が難しくなることがあります</p>
  <p>せっかくセキュリティ上の問題に気づいても、対応できる環境が整っていなければ、根本的な解決にはつながりません</p>
  <p>seQmo.開発では、開発時の使いやすさだけでなく、その後のセキュリティ監視や技術更新、保守のしやすさまで考えたシステム開発をご提案しています</p>
  <h3 className="wf-subheading">こんなシステム、使い続けていませんか？</h3>
  <div className="wf-rebuild-concerns"><ul>{[
    '何年も前に開発し、ほとんど更新していない',
    '何の技術で作られているか分からない',
    '開発した会社や担当者と連絡が取れない',
    '修正するたびに別の不具合が発生する',
    '今のシステムからデータを移行できるか分からない',
    'セキュリティ対策や保守の状況が分からない',
  ].map(text=><li key={text}>{text}</li>)}</ul><figure className="wf-rebuild-concern-image"><img src="/legacy-system-concerns.png" width="1254" height="1254" alt="古いパソコンやシステムの管理に悩む会社員" loading="lazy"/></figure></div>
  <h3 className="wf-subheading wf-rebuild-heading">これからのシステムに、大切な4つのこと</h3>
  <div className="wf-rebuild-pillars">{[
    ['01 / SECURITY','守ることを前提に','開発段階からseQmo.によるセキュリティ監視を組み込み、外部だけでなく内部の情報も活用できる監視環境を整えます'],
    ['02 / MAINTENANCE','作ったあとも、使い続けられるように','使用技術の変化や将来的な修正・更新を考慮し、開発後もメンテナンスしやすいシステムを設計します'],
    ['03 / DATA','大切なデータを、次のシステムへ','現在お使いのデータや管理環境を確認し、新しいシステムへの移行を支援します　将来的なデータの取得や移行についても考慮した設計を行います'],
    ['04 / SUPPORT','相談先は、ひとつに','システム開発からセキュリティ監視、保守に関するご相談まで　seQmo.開発が一貫した窓口となり、システムの運用を支援します'],
  ].map(([label,title,body])=><article key={label}><p className="wf-pillar-label">{label}</p><h4>{title}</h4><p>{body}</p></article>)}</div>
  <h3 className="wf-subheading wf-rebuild-heading">再構築によって変わること</h3>
  <div className="wf-rebuild-changes">{[
    ['shield','セキュリティ監視','外部から確認できる範囲','外部・内部の情報を活用'],
    ['bell','問題が見つかったとき','既存の開発・保守会社へ相談','seQmo.開発へ対応方針を相談'],
    ['code','使用技術の管理','確認できる範囲で監視','使用技術を把握し、更新の必要性を確認'],
    ['refresh','修正・更新のしやすさ','既存の開発環境に依存','将来的な保守・更新を考慮した設計'],
    ['globe','開発・監視・保守','それぞれの契約先が担当','seQmo.開発に相談窓口を集約'],
  ].map(([icon,title,before,after])=><article className="wf-rebuild-change" key={title}>
    <h4><Icon type={icon}/><span>{title}</span></h4>
    <div className="wf-change-comparison"><div className="wf-change-before"><p className="wf-change-label">外部監視プラン</p><p>{before}</p></div><span className="wf-change-arrow" aria-hidden="true">→</span><div className="wf-change-after"><p className="wf-change-label">再構築後のトータル監視プラン</p><p>{after}</p></div></div>
  </article>)}</div>
  <p className="wf-fine">※システムの修正・更新は、個別の保守契約や対応内容に基づきます</p>
  <h3 className="wf-subheading wf-rebuild-heading">システム再構築の流れ</h3>
  <ol className="wf-steps wf-rebuild-steps">{[
    ['現状の確認','現在のシステムの使い方や構成、課題、データの管理状況を確認します'],
    ['ご提案・お見積もり','再構築する範囲や開発費用、スケジュール、開発後の管理方法をご提案します'],
    ['設計・開発','セキュリティ監視や将来的な技術更新、保守のしやすさを考慮したシステムを開発します'],
    ['データ移行・切り替え','既存データの取得・移行可否や移行方法を確認し、業務への影響を考慮しながら新しいシステムへの切り替えを進めます'],
    ['継続監視・運用支援','トータル監視プランを通じて、開発後もシステムの状態や使用技術の変化を継続的に確認し、セキュリティ管理を支援します'],
  ].map(([title,body],index)=><li key={title}><span className="wf-rebuild-step-no">STEP <b>{String(index+1).padStart(2,'0')}</b></span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol>
  <div className="wf-rebuild-consult"><h2>今のシステムも、<br/>これからのシステムも</h2><p>まだ使い続けられるのか、作り直した方がいいのか</p><p>まずは現在のシステムについて、お気軽にご相談ください</p><div className="wf-actions"><Action>システム再構築を相談する</Action><Action href="https://www.mogcia.net/services/system" outline>システム開発について</Action></div></div>
</Section>
<Section no="08" label="FREE CHECK" id="freecheck" soft title={<>今のシステム、<br/>このまま使い続けて大丈夫？</>}>
  <div className="wf-check-intro">
    <p>ホームページや業務システムの保守・更新、制作会社に任せたままになっていませんか<br/>問題なく動いていても、安全対策や、トラブルが起きたときの対応に不安が残っているかもしれません</p>
    <p>seQmo.の無料診断では、外部からの技術診断とヒアリングで、システムの安全性と維持・管理の状況を確認します</p>
    <p>今の課題と、これから必要な対応を整理して、分かりやすくお伝えします</p>

    <Action>無料診断を申し込む</Action>
  </div>
  <div className="wf-check-block">
    <h3>こんなことが、気になっていませんか？</h3>
    <div className="wf-check-concern-cards">{[
      ['更新の必要性','作ってから時間がたっているけれど、更新が必要か分からない','/freecheck-update-concern.png'],
      ['保守の対応範囲','保守をお願いしているものの、対応範囲を把握できていない','/freecheck-maintenance-concern.png'],
      ['トラブル時の連絡先','トラブルが起きたとき、誰に連絡すればよいか分からない','/freecheck-trouble-contact.png'],
      ['今後の判断材料','今のシステムを使い続けるか、見直すか、判断する材料がほしい','/freecheck-future-decision.png'],
    ].map(([label,text,image])=><article key={label}>{image ? <figure className="wf-check-concern-image"><img src={image} width="1254" height="1254" alt={label+'に悩む担当者のイラスト'} loading="lazy"/></figure> : <div className="wf-check-concern-placeholder"><svg viewBox="0 0 48 40" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><rect x="3" y="3" width="42" height="34" rx="2"/><circle cx="16" cy="14" r="4"/><path d="m4 31 12-11 9 8 8-12 12 16"/></svg><span>画像プレースホルダー<br/>{label}のイメージ</span></div>}<p>{text}</p></article>)}</div>
    <p className="wf-check-reassurance">詳しいことが分からなくても大丈夫です<br/>担当者がお話を伺い、確認できる情報から現状を整理します</p>
  </div>
  <div className="wf-check-block">
    <h3>無料診断で確認すること</h3>
    <div className="wf-check-review-grid">{[
      ['01','安全性','安全対策に、気になる点はないか','通信の暗号化や証明書、公開されている設定などを調べ、外部から確認できるセキュリティ上の課題を整理します'],
      ['02','保守・更新','必要な更新を続けられているか','使用技術について分かる情報と、保守・更新の状況を確認します　古いままになっている点や、追加で確認したい点を整理します'],
      ['03','管理・対応体制','トラブルが起きたとき、対応できるか','修正を依頼できる窓口や保守の対応範囲、バックアップの状況などを伺い、運用を続けるうえでの課題を確認します'],
      ['04','今後の対応','使い続けるために、何から取り組むか','診断で分かった課題をもとに、優先して対応したいことと、追加調査が必要なことを整理します　更新や管理体制の見直し、必要に応じて再構築を検討するための判断材料をお伝えします'],
    ].map(([number,label,title,body])=><article key={number}><p className="wf-check-review-label"><span>{number}</span>{label}</p><h4>{title}</h4><p>{body}</p></article>)}</div>
  </div>
  <div className="wf-check-block wf-check-report">
    <div className="wf-check-report-intro"><p className="wf-check-overline">YOUR REPORT</p><h3>結果は、次の対応が分かる報告書に</h3><p>専門的な内容も、できるだけ分かりやすい言葉でまとめます<br/>担当者が結果をご説明するので、内容を理解したうえで今後の対応を検討できます</p></div>
    <div className="wf-check-report-points">{[
      ['今のシステムの状態','技術診断とヒアリングで確認できたことを整理します'],
      ['優先して対応したいこと','見つかった課題と、対応を進める際の確認事項をまとめます'],
      ['追加で確認が必要なこと','外部からは分からない内部設定など、今回確認できなかった項目も明確にします'],
    ].map(([title,body])=><article key={title}><h4>{title}</h4><p>{body}</p></article>)}</div>
  </div>
  <div className="wf-check-block">
    <h3>無料診断の流れ</h3>
    <ol className="wf-steps wf-freecheck-steps">{[
      ['お申し込み','お問い合わせフォームからお申し込みください'],
      ['対象システム・日程の確認','担当者からご連絡し、対象のシステムとヒアリングの日程を確認します'],
      ['ヒアリング・技術診断','現在の利用状況や保守体制についてお伺いし、公開されている情報をもとに技術診断を行います　社内システムなど、外部から確認できない場合は、ヒアリングを中心に状況を整理します'],
      ['結果のご説明','報告書をもとに、現在の課題と今後の対応について分かりやすくご説明します'],
    ].map(([title,body],index)=><li key={title}><span className="wf-rebuild-step-no">STEP <b>{String(index+1).padStart(2,'0')}</b></span><div><h4>{title}</h4><p>{body}</p></div></li>)}</ol>
  </div>

  <p className="wf-fine wf-check-disclaimer">※診断範囲はシステムの構成や公開状況によって異なります　ヒアリングで確認する項目には、ご担当者の回答に基づくものが含まれます　すべての脆弱性や内部設定を確認し、システムの安全性や継続利用を保証するものではありません</p>
</Section>
<Section no="09" label="FAQ" id="faq"><div className="wf-faq">{faqs.map(([q,a])=><article key={q}><h3><span>Q</span>{q}</h3><div className="wf-faq-answer">{a.map(paragraph=><p key={paragraph}>{paragraph}</p>)}</div></article>)}</div></Section>
<section className="wf-contact wf-start" id="contact"><div className="wf-container">
  <div className="wf-start-panel">
    <div className="wf-start-copy">
      <p className="wf-eyebrow">LET'S START</p>
      <h2>システムにも、<br/>セキュリティ対策を始めませんか？</h2>
      <p className="wf-start-lead">今お使いのシステムについて、まずは知ることから</p>
      <p>無料診断から継続的なセキュリティ監視、システムの再構築まで、seQmo.がサポートします</p>
      <div className="wf-start-actions">
        <Link href="/contact/" className="wf-start-option">無料診断を申し込む</Link>
        <Link href="/contact/" className="wf-start-option secondary">導入について相談する</Link>
      </div>
    </div>

  </div>
</div></section>
</div>}
