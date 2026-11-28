import { KoreatechPage } from "@/components/koreatech/website";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/routes";
export const metadata=pageMetadata(pages[0],"en");
export default function Home(){return <KoreatechPage locale="en" slug=""/>;}
