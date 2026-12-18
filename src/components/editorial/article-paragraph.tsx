import type { ReactNode } from 'react';
import Image from 'next/image';

/** A deliberately small internal-link format; HTML and external link markup stay plain text. */
export function ArticleParagraph({text,availableArticleSlugs}:{text:string;availableArticleSlugs?:string[]}) {
  const lines=text.split('\n').filter(line=>line.trim());
  if(lines.every(line=>line.startsWith('- ')))return <ul className="blog-checklist">{lines.map((line,i)=><li key={i}>{line.slice(2)}</li>)}</ul>;
  if(lines.every(line=>/^\d+\. /.test(line)))return <ol className="blog-steps">{lines.map((line,i)=><li key={i}>{line.replace(/^\d+\. /,'')}</li>)}</ol>;
  if(lines.length>=3&&lines.every(line=>line.startsWith('|'))&&/^\|[\s:|-]+\|$/.test(lines[1])){
    const cells=(line:string)=>line.split('|').slice(1,-1).map(c=>c.trim());
    return <div className="blog-table" tabIndex={0} role="region" aria-label={cells(lines[0]).join(' / ')}><table><thead><tr>{cells(lines[0]).map((cell,i)=><th scope="col" key={i}>{cell}</th>)}</tr></thead><tbody>{lines.slice(2).map((line,i)=><tr key={i}>{cells(line).map((cell,j)=><td key={j}>{cell}</td>)}</tr>)}</tbody></table></div>;
  }
  const image=text.match(/^!\[([^\]\n]+)\]\((\/images\/[a-zA-Z0-9/_-]+\.(?:webp|png|jpg))\)\n([\s\S]+)$/);
  if(image)return <figure className="blog-inline-image"><Image src={image[2]} alt={image[1]} title={image[1]} width={1200} height={675} sizes="(max-width: 760px) 100vw, 820px"/><figcaption>{image[3]}</figcaption></figure>;
  if(text.startsWith('### ')){
    const [heading,...body]=text.slice(4).split('\n');
    return <><h3>{heading}</h3>{body.length>0&&<ArticleParagraph text={body.join('\n')} availableArticleSlugs={availableArticleSlugs}/>}</>;
  }
  const parts:ReactNode[]=[];
  const pattern=/\[([^\]\n]{1,180})\]\((\/(?!\/)[a-z0-9/-]*\/)\)/g;
  let offset=0;
  for(const match of text.matchAll(pattern)){
    parts.push(text.slice(offset,match.index));
    const target=match[2].match(/^\/(?:ko\/)?blog\/([a-z0-9-]+)\/$/);
    parts.push(target&&availableArticleSlugs&&!availableArticleSlugs.includes(target[1])?match[1]:<a key={match.index} href={match[2]}>{match[1]}</a>);
    offset=match.index!+match[0].length;
  }
  parts.push(text.slice(offset));
  return <p>{parts}</p>;
}
