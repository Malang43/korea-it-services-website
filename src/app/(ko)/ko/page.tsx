import { KoreatechPage } from "@/components/koreatech/website";
import { pageMetadata } from "@/lib/metadata";
import { getPage } from "@/lib/routes";
export const metadata=pageMetadata(getPage("")!,"ko");
export default function Home(){return <KoreatechPage locale="ko" slug=""/>;}
