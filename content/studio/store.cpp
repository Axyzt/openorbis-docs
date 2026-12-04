// Boutique perso : lit un catalogue sur TON serveur et télécharge le fichier choisi dans /data.
// Rien n'est installé automatiquement. Ne distribue que des fichiers que tu as le droit de partager.
//
// Format du catalogue (texte, une ligne par fichier) :
//   Nom affiché|http://adresse/du/fichier|nom-enregistre.ext
#include <stdio.h>
#include <string.h>
#include <string>
#include <vector>
#include <orbis/Http.h>
#include <orbis/Net.h>
#include <orbis/Ssl.h>
#include <orbis/Sysmodule.h>
#include "oo.h"

static const char *CATALOG_URL = "%URL%";

struct Item { std::string name, url, file; };

static int httpContext = -1;
static std::string status = "Loading...";

static bool startHttp()
{
    sceSysmoduleLoadModuleInternal(ORBIS_SYSMODULE_INTERNAL_NET);
    sceSysmoduleLoadModuleInternal(ORBIS_SYSMODULE_INTERNAL_HTTP);
    sceSysmoduleLoadModuleInternal(ORBIS_SYSMODULE_INTERNAL_SSL);
    sceNetInit();
    int net = sceNetPoolCreate("store", 16 * 1024, 0);
    int ssl = sceSslInit(512 * 1024);
    if (net < 0 || ssl < 0) return false;
    httpContext = sceHttpInit(net, ssl, 1024 * 1024);
    return httpContext >= 0;
}

// Appelle sink() pour chaque bloc reçu. Renvoie true si tout est arrivé.
template <typename Sink> static bool get(const char *url, Sink sink)
{
    bool ok = false;
    int tpl = sceHttpCreateTemplate(httpContext, "oo-store/1.0", ORBIS_HTTP_VERSION_1_1, 1);
    int conn = tpl >= 0 ? sceHttpCreateConnectionWithURL(tpl, url, true) : -1;
    int req = conn >= 0 ? sceHttpCreateRequestWithURL(conn, ORBIS_METHOD_GET, url, 0) : -1;
    int code = 0;
    if (req >= 0 && sceHttpSendRequest(req, NULL, 0) >= 0 && sceHttpGetStatusCode(req, &code) >= 0 && code == 200) {
        static char buffer[64 * 1024];
        int n;
        while ((n = sceHttpReadData(req, buffer, sizeof(buffer))) > 0)
            if (!sink(buffer, n)) { n = -1; break; }
        ok = n == 0;
    }
    if (req >= 0) sceHttpDeleteRequest(req);
    if (conn >= 0) sceHttpDeleteConnection(conn);
    if (tpl >= 0) sceHttpDeleteTemplate(tpl);
    return ok;
}

// Seuls des noms simples sont acceptés : le catalogue ne peut pas écrire hors de /data.
static bool safeName(const std::string &n)
{
    return !n.empty() && n[0] != '.' && n.find('/') == std::string::npos && n.find('\\') == std::string::npos;
}

static std::vector<Item> loadCatalog()
{
    std::string body;
    std::vector<Item> items;
    if (!get(CATALOG_URL, [&](const char *d, int n) { body.append(d, n); return body.size() < 256 * 1024; })) {
        status = "Cannot load the catalog";
        return items;
    }
    size_t start = 0;
    while (start < body.size()) {
        size_t end = body.find('\n', start);
        if (end == std::string::npos) end = body.size();
        std::string line = body.substr(start, end - start);
        start = end + 1;
        if (!line.empty() && line.back() == '\r') line.pop_back();
        size_t a = line.find('|'), b = line.find('|', a + 1);
        if (a == std::string::npos || b == std::string::npos) continue;
        Item item = { line.substr(0, a), line.substr(a + 1, b - a - 1), line.substr(b + 1) };
        if (safeName(item.file)) items.push_back(item);
    }
    status = std::to_string(items.size()) + " file(s)";
    return items;
}

static void draw(const std::vector<Item> &items, int selected)
{
    oo::clear();
    oo::text(96, 60, "%TITLE%", oo::TEXT, 3);
    int first = selected < 11 ? 0 : selected - 10;
    for (int i = first; i < (int)items.size() && i < first + 11; i++) {
        int y = 200 + (i - first) * 66;
        if (i == selected) oo::rect(80, y - 8, 1760, 64, oo::PANEL);
        oo::text(96, y, items[i].name.substr(0, 70).c_str(), i == selected ? oo::ACCENT : oo::TEXT);
    }
    oo::text(96, 950, status.c_str(), oo::MUTED);
    oo::text(96, 1000, "CROSS: download   TRIANGLE: reload", oo::MUTED);
    oo::present();
}

int main(void)
{
    if (!oo::init()) for (;;) {}
    std::vector<Item> items;
    draw(items, 0);
    bool online = startHttp();
    if (online) items = loadCatalog();
    else status = "Network unavailable";
    int selected = 0;

    for (;;) {
        oo::update();
        if (oo::pressed(ORBIS_PAD_BUTTON_UP) && selected > 0) selected--;
        if (oo::pressed(ORBIS_PAD_BUTTON_DOWN) && selected < (int)items.size() - 1) selected++;
        if (oo::pressed(ORBIS_PAD_BUTTON_TRIANGLE) && online) { selected = 0; items = loadCatalog(); }
        if (oo::pressed(ORBIS_PAD_BUTTON_CROSS) && selected < (int)items.size()) {
            const Item &item = items[selected];
            std::string target = "/data/" + item.file, partial = target + ".part";
            status = "Downloading " + item.file + "...";
            draw(items, selected);
            FILE *f = fopen(partial.c_str(), "wb");
            bool ok = f && get(item.url.c_str(), [&](const char *d, int n) { return fwrite(d, 1, n, f) == (size_t)n; });
            if (f && fclose(f) != 0) ok = false;
            if (ok) ok = rename(partial.c_str(), target.c_str()) == 0;
            if (!ok) remove(partial.c_str());
            status = ok ? "Saved to " + target : "Download failed";
            oo::notify(status.c_str());
        }
        draw(items, selected);
    }
}
