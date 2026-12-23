// The chef: knows 3 dishes and which of them contain nuts.
const DISHES = {
  "1": { dish: "עוגת גזר", nuts: true, answer: "כן, יש בה אגוזי מלך" },
  "2": { dish: "סלט ירקות", nuts: false, answer: "לא, אין בו אגוזים" },
  "3": { dish: "פסטה פסטו", nuts: true, answer: "כן, ברוטב יש צנוברים" },
};

const HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Access-Control-Allow-Origin": "*",
};

export default {
  async fetch(request) {
    const id = new URL(request.url).searchParams.get("dish");
    const known = Object.hasOwn(DISHES, id ?? "");
    const body = known ? DISHES[id] : { error: "אין מנה כזאת. נסו ?dish=1, 2 או 3" };
    return new Response(JSON.stringify(body), {
      status: known ? 200 : 404,
      headers: HEADERS,
    });
  },
};
