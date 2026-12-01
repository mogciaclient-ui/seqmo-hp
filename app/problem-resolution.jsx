import Image from 'next/image';

export default function ProblemResolution() {
  return <div className="problem-resolution">
    <p className="resolution-intro">そのお悩み</p>
    <p className="resolution-signature">
      <Image src="/seqmo-logo.png" width={1808} height={495} unoptimized alt="seQmo."/>
      <span>が解決します</span>
    </p>
  </div>;
}
