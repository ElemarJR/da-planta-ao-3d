// ============================================================================
// Phase 3 & 4: Native C++20 Canonical Architectural Validator & Whitebox Engine
// Single-file zero-dependency C++ tool:
//   1. Parses canonical/apartment.canonical.json
//   2. Verifies room topology & BFS reachability across all 24 navigable rooms
//   3. Renders high-resolution orthographic floor plan (exact pixel alignment)
//   4. Renders architectural North-South & East-West cross-sections
//   5. Software-rasterizes a 3D isometric whitebox cutaway (Z-buffered)
//   6. Outputs geometric audit metrics JSON for Gate 1
// ============================================================================

#include <algorithm>
#include <cmath>
#include <cstdint>
#include <fstream>
#include <iomanip>
#include <iostream>
#include <map>
#include <queue>
#include <set>
#include <sstream>
#include <string>
#include <vector>

struct Color { uint8_t r, g, b; };

// Minimal recursive-descent JSON parser for canonical model
struct JsonVal {
    enum Type { JNull, JBool, JNum, JStr, JArr, JObj } type = JNull;
    bool b = false;
    double num = 0.0;
    std::string str;
    std::vector<JsonVal> arr;
    std::map<std::string, JsonVal> obj;
    const JsonVal& operator[](const std::string& k) const {
        static JsonVal nullv;
        auto it = obj.find(k);
        return it == obj.end() ? nullv : it->second;
    }
    const JsonVal& operator[](size_t i) const { return arr[i]; }
};

class JsonParser {
    const std::string& s;
    size_t i = 0;
    void skip() { while (i < s.size() && std::isspace((unsigned char)s[i])) ++i; }
    std::string parseStr() {
        ++i; // '"'
        std::string out;
        while (i < s.size() && s[i] != '"') {
            if (s[i] == '\\' && i + 1 < s.size()) {
                ++i;
                if (s[i] == 'n') out.push_back('\n');
                else if (s[i] == 't') out.push_back('\t');
                else out.push_back(s[i]);
            } else out.push_back(s[i]);
            ++i;
        }
        if (i < s.size()) ++i;
        return out;
    }
public:
    explicit JsonParser(const std::string& src) : s(src) {}
    JsonVal parse() {
        skip();
        JsonVal v;
        if (i >= s.size()) return v;
        char c = s[i];
        if (c == '"') { v.type = JsonVal::JStr; v.str = parseStr(); return v; }
        if (c == '{') {
            v.type = JsonVal::JObj; ++i; skip();
            while (i < s.size() && s[i] != '}') {
                skip();
                std::string k = parseStr();
                skip(); if (s[i] == ':') ++i;
                v.obj[k] = parse();
                skip(); if (s[i] == ',') ++i;
                skip();
            }
            if (i < s.size()) ++i;
            return v;
        }
        if (c == '[') {
            v.type = JsonVal::JArr; ++i; skip();
            while (i < s.size() && s[i] != ']') {
                v.arr.push_back(parse());
                skip(); if (s[i] == ',') ++i;
                skip();
            }
            if (i < s.size()) ++i;
            return v;
        }
        if (c == 't') { v.type = JsonVal::JBool; v.b = true; i += 4; return v; }
        if (c == 'f') { v.type = JsonVal::JBool; v.b = false; i += 5; return v; }
        if (c == 'n') { v.type = JsonVal::JNull; i += 4; return v; }
        size_t start = i;
        while (i < s.size() && (std::isdigit((unsigned char)s[i]) || s[i] == '-' || s[i] == '+' || s[i] == '.' || s[i] == 'e' || s[i] == 'E')) ++i;
        v.type = JsonVal::JNum;
        v.num = std::stod(s.substr(start, i - start));
        return v;
    }
};

struct ImageBuf {
    int w, h;
    std::vector<uint8_t> rgb;
    std::vector<float> zbuf;
    ImageBuf(int W, int H, Color bg) : w(W), h(H), rgb(W * H * 3), zbuf(W * H, 1e9f) {
        for (int i = 0; i < W * H; ++i) {
            rgb[i * 3 + 0] = bg.r;
            rgb[i * 3 + 1] = bg.g;
            rgb[i * 3 + 2] = bg.b;
        }
    }
    void setPixel(int x, int y, Color c) {
        if (x < 0 || y < 0 || x >= w || y >= h) return;
        size_t idx = (size_t)(y * w + x) * 3;
        rgb[idx] = c.r; rgb[idx + 1] = c.g; rgb[idx + 2] = c.b;
    }
    void blendPixel(int x, int y, Color c, float a) {
        if (x < 0 || y < 0 || x >= w || y >= h) return;
        size_t idx = (size_t)(y * w + x) * 3;
        rgb[idx]     = (uint8_t)(rgb[idx] * (1 - a) + c.r * a);
        rgb[idx + 1] = (uint8_t)(rgb[idx + 1] * (1 - a) + c.g * a);
        rgb[idx + 2] = (uint8_t)(rgb[idx + 2] * (1 - a) + c.b * a);
    }
    void fillRect(int x0, int y0, int x1, int y1, Color c, float a = 1.0f) {
        x0 = std::max(0, x0); y0 = std::max(0, y0);
        x1 = std::min(w - 1, x1); y1 = std::min(h - 1, y1);
        for (int y = y0; y <= y1; ++y)
            for (int x = x0; x <= x1; ++x)
                if (a >= 0.999f) setPixel(x, y, c);
                else blendPixel(x, y, c, a);
    }
    void drawLine(int x0, int y0, int x1, int y1, Color c, int thick = 1) {
        int dx = std::abs(x1 - x0), sx = x0 < x1 ? 1 : -1;
        int dy = -std::abs(y1 - y0), sy = y0 < y1 ? 1 : -1;
        int err = dx + dy;
        while (true) {
            for (int ty = -thick / 2; ty <= thick / 2; ++ty)
                for (int tx = -thick / 2; tx <= thick / 2; ++tx)
                    setPixel(x0 + tx, y0 + ty, c);
            if (x0 == x1 && y0 == y1) break;
            int e2 = 2 * err;
            if (e2 >= dy) { err += dy; x0 += sx; }
            if (e2 <= dx) { err += dx; y0 += sy; }
        }
    }
    void fillPoly(const std::vector<std::pair<double, double>>& pts, Color c, float a = 1.0f) {
        if (pts.size() < 3) return;
        int minY = h - 1, maxY = 0;
        for (auto& p : pts) { minY = std::min(minY, (int)std::floor(p.second)); maxY = std::max(maxY, (int)std::ceil(p.second)); }
        minY = std::max(0, minY); maxY = std::min(h - 1, maxY);
        for (int y = minY; y <= maxY; ++y) {
            std::vector<double> xs;
            for (size_t i = 0; i < pts.size(); ++i) {
                auto p1 = pts[i], p2 = pts[(i + 1) % pts.size()];
                if ((p1.second <= y + 0.5 && p2.second > y + 0.5) || (p2.second <= y + 0.5 && p1.second > y + 0.5)) {
                    double t = (y + 0.5 - p1.second) / (p2.second - p1.second);
                    xs.push_back(p1.first + t * (p2.first - p1.first));
                }
            }
            std::sort(xs.begin(), xs.end());
            for (size_t k = 0; k + 1 < xs.size(); k += 2) {
                int x0 = std::max(0, (int)std::floor(xs[k]));
                int x1 = std::min(w - 1, (int)std::ceil(xs[k + 1]));
                for (int x = x0; x <= x1; ++x)
                    if (a >= 0.999f) setPixel(x, y, c);
                    else blendPixel(x, y, c, a);
            }
        }
    }
    void writePPM(const std::string& path) const {
        std::ofstream f(path, std::ios::binary);
        f << "P6\n" << w << " " << h << "\n255\n";
        f.write((const char*)rgb.data(), rgb.size());
    }
};

struct Vec3 {
    double x, y, z;
    Vec3 operator+(const Vec3& o) const { return {x + o.x, y + o.y, z + o.z}; }
    Vec3 operator-(const Vec3& o) const { return {x - o.x, y - o.y, z - o.z}; }
    Vec3 operator*(double s) const { return {x * s, y * s, z * s}; }
};
static double dot(Vec3 a, Vec3 b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static Vec3 cross(Vec3 a, Vec3 b) { return {a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x}; }
static Vec3 normalize(Vec3 v) { double l = std::sqrt(dot(v, v)); return l > 1e-9 ? v * (1.0 / l) : Vec3{0, 1, 0}; }

// Simple isometric Z-buffered triangle rasterizer for Phase 4 whitebox 3D validation
struct IsoRenderer {
    ImageBuf img;
    Vec3 right, up, fwd;
    double scale;
    double cx, cy;
    Vec3 lightDir;

    IsoRenderer(int W, int H, double yawDeg, double pitchDeg, double sc)
        : img(W, H, {242, 240, 236}), scale(sc), cx(W * 0.5), cy(H * 0.52) {
        double yaw = yawDeg * M_PI / 180.0;
        double pitch = pitchDeg * M_PI / 180.0;
        fwd = normalize({std::sin(yaw) * std::cos(pitch), -std::sin(pitch), std::cos(yaw) * std::cos(pitch)});
        right = normalize(cross({0, 1, 0}, fwd));
        up = normalize(cross(fwd, right));
        lightDir = normalize({0.55, 0.78, -0.35});
    }

    Vec3 project(Vec3 p) const {
        double sx = cx + dot(p, right) * scale;
        double sy = cy - dot(p, up) * scale;
        double sz = dot(p, fwd); // depth
        return {sx, sy, sz};
    }

    void drawTri(Vec3 a, Vec3 b, Vec3 c, Color base) {
        Vec3 n = normalize(cross(b - a, c - a));
        double ndl = std::abs(dot(n, lightDir));
        double hemi = 0.55 + 0.45 * std::max(0.0, n.y);
        double shade = std::min(1.0, 0.30 * hemi + 0.70 * ndl);
        Color col = {
            (uint8_t)std::min(255.0, base.r * shade),
            (uint8_t)std::min(255.0, base.g * shade),
            (uint8_t)std::min(255.0, base.b * shade)
        };
        Vec3 pa = project(a), pb = project(b), pc = project(c);
        int minX = std::max(0, (int)std::floor(std::min({pa.x, pb.x, pc.x})));
        int maxX = std::min(img.w - 1, (int)std::ceil(std::max({pa.x, pb.x, pc.x})));
        int minY = std::max(0, (int)std::floor(std::min({pa.y, pb.y, pc.y})));
        int maxY = std::min(img.h - 1, (int)std::ceil(std::max({pa.y, pb.y, pc.y})));
        double denom = (pb.y - pc.y) * (pa.x - pc.x) + (pc.x - pb.x) * (pa.y - pc.y);
        if (std::abs(denom) < 1e-6) return;
        for (int y = minY; y <= maxY; ++y) {
            for (int x = minX; x <= maxX; ++x) {
                double w1 = ((pb.y - pc.y) * (x + 0.5 - pc.x) + (pc.x - pb.x) * (y + 0.5 - pc.y)) / denom;
                double w2 = ((pc.y - pa.y) * (x + 0.5 - pc.x) + (pa.x - pc.x) * (y + 0.5 - pc.y)) / denom;
                double w3 = 1.0 - w1 - w2;
                if (w1 >= -1e-4 && w2 >= -1e-4 && w3 >= -1e-4) {
                    float z = (float)(w1 * pa.z + w2 * pb.z + w3 * pc.z);
                    int idx = y * img.w + x;
                    if (z < img.zbuf[idx]) {
                        img.zbuf[idx] = z;
                        img.setPixel(x, y, col);
                    }
                }
            }
        }
    }

    void drawBox(double x0, double y0, double z0, double x1, double y1, double z1, Color c) {
        Vec3 v[8] = {
            {x0, y0, z0}, {x1, y0, z0}, {x1, y1, z0}, {x0, y1, z0},
            {x0, y0, z1}, {x1, y0, z1}, {x1, y1, z1}, {x0, y1, z1}
        };
        int f[6][4] = {
            {0,1,2,3}, {5,4,7,6}, {4,0,3,7}, {1,5,6,2}, {3,2,6,7}, {4,5,1,0}
        };
        for (int i = 0; i < 6; ++i) {
            drawTri(v[f[i][0]], v[f[i][1]], v[f[i][2]], c);
            drawTri(v[f[i][0]], v[f[i][2]], v[f[i][3]], c);
        }
    }
};

int main(int argc, char** argv) {
    if (argc < 3) {
        std::cerr << "Usage: canonical_engine <canonical.json> <output_dir>\n";
        return 1;
    }
    std::string inPath = argv[1];
    std::string outDir = argv[2];

    std::ifstream f(inPath);
    if (!f) { std::cerr << "Failed to open " << inPath << "\n"; return 1; }
    std::stringstream ss; ss << f.rdbuf();
    JsonVal root = JsonParser(ss.str()).parse();

    const int imgW = (int)root["source_image"]["width_px"].num;
    const int imgH = (int)root["source_image"]["height_px"].num;
    const double scalePx = root["coordinate_system"]["scale_px_per_m"].num;
    const double origX = root["coordinate_system"]["origin_px"][0].num;
    const double origY = root["coordinate_system"]["origin_px"][1].num;
    const double ceilH = root["coordinate_system"]["ceiling_height_m"].num;

    // ------------------------------------------------------------------------
    // 1. TOPOLOGY & REACHABILITY AUDIT (BFS from living_room)
    // ------------------------------------------------------------------------
    std::set<std::string> allRooms;
    std::map<std::string, std::vector<std::string>> adj;
    for (auto& r : root["rooms"].arr) {
        if (r["navigable"].b) allRooms.insert(r["id"].str);
    }
    for (auto& c : root["connections"].arr) {
        std::string a = c["from"].str, b = c["to"].str;
        adj[a].push_back(b);
        adj[b].push_back(a);
    }
    std::set<std::string> visited;
    std::queue<std::string> q;
    q.push("living_room");
    visited.insert("living_room");
    while (!q.empty()) {
        std::string cur = q.front(); q.pop();
        for (auto& nxt : adj[cur]) {
            if (!visited.count(nxt)) { visited.insert(nxt); q.push(nxt); }
        }
    }
    int unreachable = 0;
    for (auto& r : allRooms) {
        if (!visited.count(r)) {
            std::cerr << "[ERROR] Unreachable room: " << r << "\n";
            ++unreachable;
        }
    }

    // Validate openings
    int totalOpenings = 0, invalidOpenings = 0;
    for (auto& w : root["walls"].arr) {
        for (auto& op : w["openings"].arr) {
            ++totalOpenings;
            double t0 = op["t0"].num, t1 = op["t1"].num;
            if (t0 < 0.0 || t1 > 1.0 || t1 <= t0) ++invalidOpenings;
        }
    }

    // ------------------------------------------------------------------------
    // 2. ORTHOGRAPHIC FLOOR PLAN RENDER (1:1 pixel match to 736x1094)
    // ------------------------------------------------------------------------
    ImageBuf ortho(imgW, imgH, {255, 255, 255});
    for (auto& r : root["rooms"].arr) {
        std::string mat = r["floor_material"].str;
        Color col = {235, 233, 228};
        if (mat == "oak_plank") col = {205, 174, 134};
        else if (mat == "marble_calacatta") col = {240, 240, 238};
        else if (mat == "bath_porcelain") col = {225, 233, 236};
        else if (mat == "terrace_stone") col = {226, 220, 210};
        std::vector<std::pair<double, double>> poly;
        for (auto& pt : r["polygon_px"].arr) poly.push_back({pt[0].num, pt[1].num});
        ortho.fillPoly(poly, col, 1.0f);
    }

    // Render walls & openings onto orthographic plan
    for (auto& w : root["walls"].arr) {
        int x0 = (int)std::round(w["px_box"][0].num);
        int y0 = (int)std::round(w["px_box"][1].num);
        int x1 = (int)std::round(w["px_box"][2].num);
        int y1 = (int)std::round(w["px_box"][3].num);
        std::string kind = w["kind"].str;
        Color wcol = (kind == "exterior" || kind == "core") ? Color{70, 74, 80} : Color{110, 114, 120};
        if (kind == "shaft") wcol = {90, 95, 105};
        if (kind == "railing") wcol = {130, 160, 180};
        ortho.fillRect(x0, y0, x1, y1, wcol);

        bool horiz = (w["orientation"].str == "horizontal");
        for (auto& op : w["openings"].arr) {
            std::string otype = op["type"].str;
            int s0 = (int)std::round(op["start_px"].num);
            int s1 = (int)std::round(op["end_px"].num);
            Color ocol = {255, 255, 255};
            if (otype.find("window") != std::string::npos || otype == "glass_railing") ocol = {120, 195, 235};
            else if (otype == "door_sliding" || otype == "door_pocket") ocol = {235, 185, 100};
            else if (otype == "door_hinged") ocol = {245, 228, 196};
            if (horiz) ortho.fillRect(s0, y0, s1, y1, ocol);
            else ortho.fillRect(x0, s0, x1, s1, ocol);

            // Draw door swing leaf line
            if (otype == "door_hinged") {
                int len = s1 - s0;
                int dir = (int)op["swing_dir"].num;
                bool startHinge = (op["hinge_side"].str == "start");
                int hx = horiz ? (startHinge ? s0 : s1) : (x0 + x1) / 2;
                int hy = horiz ? (y0 + y1) / 2 : (startHinge ? s0 : s1);
                int ex = horiz ? hx : hx + dir * len;
                int ey = horiz ? hy + dir * len : hy;
                ortho.drawLine(hx, hy, ex, ey, {180, 90, 35}, 2);
            }
        }
    }

    // Exterior architectural ledges (A-08)
    for (auto& lg : root["exterior_ledges"].arr) {
        ortho.fillRect((int)lg["px_box"][0].num, (int)lg["px_box"][1].num,
                       (int)lg["px_box"][2].num, (int)lg["px_box"][3].num, {205, 210, 216});
    }
    // Structural columns
    for (auto& c : root["columns"].arr) {
        ortho.fillRect((int)c["px_box"][0].num, (int)c["px_box"][1].num,
                       (int)c["px_box"][2].num, (int)c["px_box"][3].num, {45, 48, 54});
    }
    ortho.writePPM(outDir + "/ortho_plan.ppm");

    // ------------------------------------------------------------------------
    // 3. ARCHITECTURAL CROSS-SECTIONS (North-South at x=340px & East-West at y=830px)
    // ------------------------------------------------------------------------
    auto renderSection = [&](bool northSouth, double cutPx, const std::string& fname) {
        int W = 1400, H = 420;
        ImageBuf sec(W, H, {248, 247, 244});
        double spanPx = northSouth ? imgH : imgW;
        double pxPerM_sec = (W - 120.0) / (spanPx / scalePx);
        int floorY = H - 90;
        int ceilY = floorY - (int)std::round(ceilH * pxPerM_sec);
        int slabPx = (int)std::round(0.25 * pxPerM_sec);

        // Floor slab & ceiling slab
        sec.fillRect(40, floorY, W - 40, floorY + slabPx, {95, 98, 105});
        sec.fillRect(40, ceilY - slabPx, W - 40, ceilY, {120, 124, 130});

        for (auto& w : root["walls"].arr) {
            double x0 = w["px_box"][0].num, y0 = w["px_box"][1].num;
            double x1 = w["px_box"][2].num, y1 = w["px_box"][3].num;
            bool cuts = northSouth ? (x0 <= cutPx && x1 >= cutPx) : (y0 <= cutPx && y1 >= cutPx);
            if (!cuts) continue;
            double u0 = northSouth ? y0 : x0;
            double u1 = northSouth ? y1 : x1;
            int sx0 = 60 + (int)std::round((u0 / scalePx) * pxPerM_sec);
            int sx1 = 60 + (int)std::round((u1 / scalePx) * pxPerM_sec);
            double wh = w["height_m"].num;
            int topY = floorY - (int)std::round(wh * pxPerM_sec);
            sec.fillRect(sx0, topY, sx1, floorY, {68, 72, 78});

            // Cut openings if cut plane intersects opening
            bool horiz = (w["orientation"].str == "horizontal");
            if ((northSouth && horiz) || (!northSouth && !horiz)) {
                for (auto& op : w["openings"].arr) {
                    if (cutPx >= op["start_px"].num && cutPx <= op["end_px"].num) {
                        int oy0 = floorY - (int)std::round(op["head_m"].num * pxPerM_sec);
                        int oy1 = floorY - (int)std::round(op["sill_m"].num * pxPerM_sec);
                        Color oc = op["type"].str.find("window") != std::string::npos ? Color{150, 205, 235} : Color{240, 235, 225};
                        sec.fillRect(sx0, oy0, sx1, oy1, oc);
                    }
                }
            }
        }
        sec.writePPM(outDir + "/" + fname);
    };
    renderSection(true, 340.0, "section_ns.ppm");
    renderSection(false, 840.0, "section_ew.ppm");

    // ------------------------------------------------------------------------
    // 4. LOW-FIDELITY 3D ISOMETRIC WHITEBOX RENDER (Z-buffered)
    // ------------------------------------------------------------------------
    IsoRenderer iso(1400, 1050, 38.0, 34.0, 34.0);
    // Solid building core base slab (stairwell + elevators)
    iso.drawBox((248 - origX) / scalePx, -0.18, (358 - origY) / scalePx,
                (466 - origX) / scalePx, 0.0, (590 - origY) / scalePx, {175, 178, 184});
    iso.drawBox((292 - origX) / scalePx, -0.18, (638 - origY) / scalePx,
                (468 - origX) / scalePx, 0.0, (740 - origY) / scalePx, {175, 178, 184});
    // Floor slabs per room
    for (auto& r : root["rooms"].arr) {
        double bx0 = (r["bbox_px"][0].num - origX) / scalePx;
        double bz0 = (r["bbox_px"][1].num - origY) / scalePx;
        double bx1 = (r["bbox_px"][2].num - origX) / scalePx;
        double bz1 = (r["bbox_px"][3].num - origY) / scalePx;
        std::string mat = r["floor_material"].str;
        Color c = (mat == "oak_plank") ? Color{198, 166, 128} :
                  (mat == "bath_porcelain") ? Color{216, 226, 232} : Color{236, 234, 228};
        iso.drawBox(bx0, -0.18, bz0, bx1, 0.0, bz1, c);
    }
    // Walls with openings split cleanly
    for (auto& w : root["walls"].arr) {
        double x0 = (w["px_box"][0].num - origX) / scalePx;
        double z0 = (w["px_box"][1].num - origY) / scalePx;
        double x1 = (w["px_box"][2].num - origX) / scalePx;
        double z1 = (w["px_box"][3].num - origY) / scalePx;
        double wh = w["height_m"].num;
        bool horiz = (w["orientation"].str == "horizontal");
        Color wc = (w["kind"].str == "core") ? Color{180, 184, 190} : Color{235, 232, 226};

        // Cutaway exterior south wall slightly lower for clarity
        if (w["cutaway_group"].str == "exterior_south" && wh > 1.2) wh = 1.65;

        double span0 = horiz ? w["px_box"][0].num : w["px_box"][1].num;
        double span1 = horiz ? w["px_box"][2].num : w["px_box"][3].num;
        std::vector<std::pair<double, double>> cuts;
        for (auto& op : w["openings"].arr) {
            cuts.push_back({op["start_px"].num, op["end_px"].num});
            // Sill & lintel
            double os0 = (op["start_px"].num - (horiz ? origX : origY)) / scalePx;
            double os1 = (op["end_px"].num - (horiz ? origX : origY)) / scalePx;
            double sill = op["sill_m"].num, head = std::min(wh, op["head_m"].num);
            if (sill > 0.02) {
                if (horiz) iso.drawBox(os0, 0.0, z0, os1, std::min(sill, wh), z1, wc);
                else iso.drawBox(x0, 0.0, os0, x1, std::min(sill, wh), os1, wc);
            }
            if (head < wh - 0.02) {
                if (horiz) iso.drawBox(os0, head, z0, os1, wh, z1, wc);
                else iso.drawBox(x0, head, os0, x1, wh, os1, wc);
            }
            // Glass pane for windows
            if (op["type"].str.find("window") != std::string::npos || op["type"].str == "glass_railing") {
                if (horiz) iso.drawBox(os0, sill, (z0 + z1) * 0.5 - 0.02, os1, head, (z0 + z1) * 0.5 + 0.02, {155, 200, 222});
                else iso.drawBox((x0 + x1) * 0.5 - 0.02, sill, os0, (x0 + x1) * 0.5 + 0.02, head, os1, {155, 200, 222});
            }
        }
        std::sort(cuts.begin(), cuts.end());
        double cur = span0;
        for (auto& ct : cuts) {
            if (ct.first > cur + 0.5) {
                double a = (cur - (horiz ? origX : origY)) / scalePx;
                double b = (ct.first - (horiz ? origX : origY)) / scalePx;
                if (horiz) iso.drawBox(a, 0.0, z0, b, wh, z1, wc);
                else iso.drawBox(x0, 0.0, a, x1, wh, b, wc);
            }
            cur = std::max(cur, ct.second);
        }
        if (span1 > cur + 0.5) {
            double a = (cur - (horiz ? origX : origY)) / scalePx;
            double b = (span1 - (horiz ? origX : origY)) / scalePx;
            if (horiz) iso.drawBox(a, 0.0, z0, b, wh, z1, wc);
            else iso.drawBox(x0, 0.0, a, x1, wh, b, wc);
        }
    }
    for (auto& c : root["columns"].arr) {
        double x0 = (c["px_box"][0].num - origX) / scalePx;
        double z0 = (c["px_box"][1].num - origY) / scalePx;
        double x1 = (c["px_box"][2].num - origX) / scalePx;
        double z1 = (c["px_box"][3].num - origY) / scalePx;
        double ch = (c["cutaway_group"].str == "exterior_south") ? 1.65 : ceilH;
        iso.drawBox(x0, 0.0, z0, x1, ch, z1, {150, 154, 162});
    }
    for (auto& lg : root["exterior_ledges"].arr) {
        double x0 = (lg["px_box"][0].num - origX) / scalePx;
        double z0 = (lg["px_box"][1].num - origY) / scalePx;
        double x1 = (lg["px_box"][2].num - origX) / scalePx;
        double z1 = (lg["px_box"][3].num - origY) / scalePx;
        double lh = lg["height_m"].num;
        iso.drawBox(x0, -0.18, z0, x1, lh, z1, {210, 214, 218});
    }
    iso.img.writePPM(outDir + "/whitebox_iso.ppm");

    // ------------------------------------------------------------------------
    // 5. AUDIT REPORT JSON
    // ------------------------------------------------------------------------
    std::ofstream rep(outDir + "/cpp_audit.json");
    rep << "{\n"
        << "  \"total_navigable_rooms\": " << allRooms.size() << ",\n"
        << "  \"reachable_rooms_bfs\": " << visited.size() << ",\n"
        << "  \"unreachable_rooms\": " << unreachable << ",\n"
        << "  \"total_walls\": " << root["walls"].arr.size() << ",\n"
        << "  \"total_openings\": " << totalOpenings << ",\n"
        << "  \"invalid_openings\": " << invalidOpenings << ",\n"
        << "  \"topology_pass\": " << ((unreachable == 0 && invalidOpenings == 0) ? "true" : "false") << "\n"
        << "}\n";

    std::cout << "C++ Canonical Engine Audit Complete:\n"
              << "  Navigable Rooms: " << allRooms.size() << " (Reachable BFS: " << visited.size() << ")\n"
              << "  Walls: " << root["walls"].arr.size() << ", Openings: " << totalOpenings << " (Invalid: " << invalidOpenings << ")\n"
              << "  Outputs written to: " << outDir << "\n";
    return (unreachable == 0 && invalidOpenings == 0) ? 0 : 2;
}
