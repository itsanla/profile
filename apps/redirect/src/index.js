// Domain lama anla.my.id dan www.anla.my.id dialihkan permanen ke anla.harpanda.com,
// path dan query ikut agar tautan lama dan hasil pencarian tetap mendarat di halaman yang sama.
export default {
  fetch(request) {
    const url = new URL(request.url);
    url.protocol = "https:";
    url.hostname = "anla.harpanda.com";
    url.port = "";
    return Response.redirect(url.toString(), 301);
  },
};
