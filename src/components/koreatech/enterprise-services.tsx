import Image from "next/image";
import {ArrowRight,ArrowUpRight,Headset,Layers3,Network,Server,Monitor,Video,Recycle,Cable} from "lucide-react";
import { platformServices } from "@/lib/platform-catalog";
import type { Locale } from "@/types/site";
import {infrastructurePhotographs,servicePhotographIds} from '@/content/infrastructure-photographs';
import {InfrastructurePicture} from './infrastructure-picture';
import '@/app/infrastructure-photographs.css';
import {localizedPath as epPath} from '@/lib/routes';
import {ServiceSectionFrame} from './service-section-frame';
const serviceIcons={headset:Headset,layers:Layers3,network:Network,server:Server,monitor:Monitor,video:Video,recycle:Recycle,cable:Cable};
// Existing licensed/owner-approved publication photographs; see asset inventory.
const servicePhotographs: Record<string, string> = {
  hands: 'console', rack: 'rack', network: 'fiber', datacenter: 'server',
  desktop: 'desktop', workplace: 'meeting', retirement: 'switch', supply: 'warehouse',
};
const serviceImageSizes='(max-width:430px) calc(100vw - 32px), (max-width:760px) 46vw, (max-width:1504px) 30vw, 440px';
export function ServiceSection({ locale, directory=false }: { locale: Locale; directory?:boolean }) {
  const ko = locale === "ko",
    t = (a: string, b: string) => (ko ? b : a);
  return (
    <>
      {" "}
      <ServiceSectionFrame locale={locale} directory={directory}>
        <div className="ep-section-heading">
          <div>
            <span className="ep-kicker">
              {t("BUILT AROUND YOUR INFRASTRUCTURE", "고객 인프라를 중심으로")}
            </span>
            <h2>
              {t(
                directory ? "All IT Services" : "Our Services",
                directory ? "전체 IT 서비스" : "주요 서비스",
              )}
            </h2>
          </div>
          {!directory && <a className="ep-text-link" href={epPath(locale, "services")}>
            {t("View All Services", "전체 서비스 보기")}
            <ArrowUpRight size={17} />
          </a>}
        </div>
        <div className="ep-service-grid">
          {(directory?platformServices:platformServices.slice(0,6)).map((s, i) => {
            const Icon = serviceIcons[s.icon];
            return (
              <article className="ep-service-card" key={s.id}>
                <button
                  type="button"
                  className="ep-service-photo"
                  aria-label={t(
                    `0${i + 1} Explore ${s.title.en}`,
                    `0${i + 1} ${s.title.ko} 상세 보기`,
                  )}
                  data-service-id={s.id}
                >
                  {servicePhotographIds[s.id]?<InfrastructurePicture photo={infrastructurePhotographs[servicePhotographIds[s.id]]} locale={locale} sizes={serviceImageSizes}/>:<Image
                    src={`/images/blog/${servicePhotographs[s.id] || 'server'}-1200.webp`}
                    alt=""
                    fill
                    sizes={serviceImageSizes}
                  />}
                  <span className="ep-service-icon">
                    <Icon size={21} />
                  </span>
                  <span className="ep-service-number" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span className="ep-service-expand">
                    <ArrowUpRight size={20} />
                  </span>
                </button>
                <div className="ep-service-copy">
                  <h3>
                    <a
                      href={
                        epPath(locale, `services/${s.slug}`) +
                        (s.id === "rack" ? "#rack-and-stack" : "")
                      }
                    >
                      {s.title[locale]}
                    </a>
                  </h3>
                  <p>{s.description[locale]}</p>
                  <a
                    className="ep-service-link"
                    href={
                      epPath(locale, `services/${s.slug}`) +
                      (s.id === "rack" ? "#rack-and-stack" : "")
                    }
                  >
                    {t("Service details", "서비스 상세 안내")}
                    <ArrowRight size={17} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </ServiceSectionFrame>
    </>
  );
}
