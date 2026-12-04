// Explorateur de fichiers : parcourir, lire un fichier texte, créer un dossier.
// Il ne supprime rien. Ce qui est visible dépend des droits de l'application.
#include <dirent.h>
#include <stdio.h>
#include <string.h>
#include <algorithm>
#include <string>
#include <vector>
#include <orbis/libkernel.h>
#include "oo.h"

struct Entry { std::string name; bool dir; };

static std::string path = "%ROOT%";
static std::vector<Entry> entries;
static std::vector<std::string> preview;
static std::string status;

static std::string join(const std::string &name) { return path == "/" ? "/" + name : path + "/" + name; }

static void load()
{
    entries.clear();
    DIR *d = opendir(path.c_str());
    if (!d) { status = "Cannot open this folder"; return; }
    while (struct dirent *e = readdir(d)) {
        if (!strcmp(e->d_name, ".") || !strcmp(e->d_name, "..")) continue;
        entries.push_back({ e->d_name, e->d_type == DT_DIR });
    }
    closedir(d);
    std::sort(entries.begin(), entries.end(), [](const Entry &a, const Entry &b) {
        return a.dir != b.dir ? a.dir : a.name < b.name;
    });
    status = std::to_string(entries.size()) + " item(s)";
}

static void view(const std::string &file)
{
    preview.clear();
    FILE *f = fopen(file.c_str(), "rb");
    if (!f) { status = "Cannot read this file"; return; }
    char line[75];
    while (preview.size() < 16 && fgets(line, sizeof(line), f)) {
        line[strcspn(line, "\r\n")] = 0;
        preview.push_back(line);
    }
    fclose(f);
    if (preview.empty()) preview.push_back("(empty file)");
}

int main(void)
{
    if (!oo::init()) for (;;) {}
    int selected = 0;
    load();

    for (;;) {
        oo::update();
        int count = (int)entries.size();
        if (!preview.empty()) {
            if (oo::pressed(ORBIS_PAD_BUTTON_CIRCLE)) preview.clear();
        } else {
            if (oo::pressed(ORBIS_PAD_BUTTON_UP) && selected > 0) selected--;
            if (oo::pressed(ORBIS_PAD_BUTTON_DOWN) && selected < count - 1) selected++;
            if (oo::pressed(ORBIS_PAD_BUTTON_CROSS) && count) {
                if (entries[selected].dir) { path = join(entries[selected].name); selected = 0; load(); }
                else view(join(entries[selected].name));
            }
            if (oo::pressed(ORBIS_PAD_BUTTON_CIRCLE) && path != "/") {
                size_t cut = path.rfind('/');
                path = cut == 0 ? "/" : path.substr(0, cut);
                selected = 0;
                load();
            }
            if (oo::pressed(ORBIS_PAD_BUTTON_TRIANGLE)) {
                int result = -1;
                for (int i = 1; i < 100 && result != 0; i++)
                    result = sceKernelMkdir(join("folder" + std::to_string(i)).c_str(), 0777);
                load();
                if (result != 0) status = "Cannot create a folder here";
            }
        }

        oo::clear();
        oo::text(96, 60, "%TITLE%", oo::TEXT, 3);
        oo::text(96, 150, path.c_str(), oo::ACCENT);
        if (!preview.empty()) {
            for (size_t i = 0; i < preview.size(); i++) oo::text(96, 220 + (int)i * 48, preview[i].c_str());
            oo::text(96, 1000, "CIRCLE: back", oo::MUTED);
        } else {
            int first = selected < 13 ? 0 : selected - 12;
            for (int i = first; i < (int)entries.size() && i < first + 13; i++) {
                int y = 210 + (i - first) * 56;
                if (i == selected) oo::rect(80, y - 4, 1760, 54, oo::PANEL);
                std::string label = entries[i].name.substr(0, 60) + (entries[i].dir ? "/" : "");
                oo::text(96, y, label.c_str(), entries[i].dir ? oo::ACCENT : oo::TEXT);
            }
            oo::text(96, 950, status.c_str(), oo::MUTED);
            oo::text(96, 1000, "CROSS: open   CIRCLE: up   TRIANGLE: new folder", oo::MUTED);
        }
        oo::present();
    }
}
