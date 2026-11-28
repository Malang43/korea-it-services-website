import { KoreatechPage } from "@/components/koreatech/website";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/routes";
export const metadata=pageMetadata(pages[0],"ko");
export default function Home(){return <KoreatechPage locale="ko" slug=""/>;}
