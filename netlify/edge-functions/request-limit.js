export default async function handler(request, context) {
  return context.next();
}
export const config = {
  path: "/api/contact*",
  rateLimit: { windowLimit: 5, windowSize: 180, aggregateBy: ["ip", "domain"] },
};
