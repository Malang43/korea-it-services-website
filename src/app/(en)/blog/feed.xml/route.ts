import {blogFeed} from '@/lib/blog-feed';
export const dynamic='force-dynamic';
export async function GET(){return blogFeed('en');}
