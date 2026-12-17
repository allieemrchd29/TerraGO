import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { LAND, SLOTS } from "@/data/indonesia";

// Area yang ditampilkan saat peta dibuka / dipusatkan: [[lat selatan, lng barat], [lat utara, lng timur]]
export const INDONESIA_VIEW = [
    [-11.6, 94.5],
    [6.6, 141.5],
];

// Batas data peta (sama dengan kotak pemotongan di data/indonesia.js).
// Peta tidak boleh digeser atau di-zoom-out melewati batas ini, supaya tepi data tidak terlihat.
const MAX_BOUNDS = [
    [-57, 88],
    [52, 150],
];

// Nama pulau besar (lat, lng), tampil samar di belakang penanda
const LABELS = [
    ["Sumatra", -0.4, 101.6],
    ["Jawa", -7.55, 110.2],
    ["Kalimantan", 0.2, 113.8],
    ["Sulawesi", -2.0, 121.3],
    ["Maluku", -3.3, 128.6],
    ["Papua", -4.3, 138.2],
    ["Nusa Tenggara", -9.0, 120.3],
];

// Buat peta bergaya game: tanpa peta dasar dari internet, bentuk pulau diambil dari data di atas
export function createIslandMap(el) {
    const map = L.map(el, {
        zoomControl: false, // dipasang manual di kanan bawah (di atas menu bawah)
        attributionControl: false,
        scrollWheelZoom: false, // supaya scroll halaman tidak tersangkut di peta
        minZoom: 3,
        maxZoom: 9,
        zoomSnap: 0.25,
        maxBounds: MAX_BOUNDS,
        maxBoundsViscosity: 1,
    });

    // 1) halo perairan dangkal di sekeliling pulau Indonesia
    L.geoJSON(LAND, {
        filter: (f) => f.properties.ina,
        interactive: false,
        style: {
            color: "#e0f7fa",
            weight: 9,
            opacity: 0.55,
            fill: false,
            lineJoin: "round",
        },
    }).addTo(map);

    // 2) daratan: Indonesia hijau, tetangga lebih pucat
    L.geoJSON(LAND, {
        interactive: false,
        style: (f) => ({
            fillColor: f.properties.ina ? "#7bc67b" : "#d9d7a8",
            fillOpacity: 1,
            color: "#f5ecc8",
            weight: 1.5,
            lineJoin: "round",
        }),
    }).addTo(map);

    // 3) nama pulau (di bawah penanda pohon)
    map.createPane("labels");
    map.getPane("labels").style.zIndex = 450;
    map.getPane("labels").style.pointerEvents = "none";
    LABELS.forEach(([name, lat, lng]) => {
        L.marker([lat, lng], {
            pane: "labels",
            interactive: false,
            keyboard: false,
            icon: L.divIcon({
                className: "tg-label",
                html: name,
                iconSize: [110, 16],
                iconAnchor: [55, 8],
            }),
        }).addTo(map);
    });

    L.control
        .zoom({
            position: "bottomright",
            zoomInTitle: "Perbesar",
            zoomOutTitle: "Perkecil",
        })
        .addTo(map);
    new RecenterControl().addTo(map);

    const markers = L.layerGroup().addTo(map);
    resizeMap(map);
    fitIndonesia(map, false);

    return { map, markers };
}

// Tombol "pusatkan peta" yang menyatu dengan tombol zoom
const LOCATE_ICON =
    '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path d="M2 12h3m14 0h3M12 2v3m0 14v3"/><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3"/></g></svg>';

const RecenterControl = L.Control.extend({
    options: { position: "bottomright" },
    onAdd(map) {
        const bar = L.DomUtil.create("div", "leaflet-bar");
        const a = L.DomUtil.create("a", "", bar);
        a.href = "#";
        a.title = "Pusatkan peta";
        a.setAttribute("role", "button");
        a.setAttribute("aria-label", "Pusatkan peta");
        a.style.cssText =
            "display:flex;align-items:center;justify-content:center;color:#374151";
        a.innerHTML = LOCATE_ICON;
        L.DomEvent.disableClickPropagation(bar);
        L.DomEvent.on(a, "click", (e) => {
            L.DomEvent.preventDefault(e);
            recenter(map);
        });
        return bar;
    },
});

// Tampilkan seluruh Indonesia, dengan ruang untuk tombol melayang di atas dan menu bawah
function fitIndonesia(map, animate) {
    map.fitBounds(INDONESIA_VIEW, {
        paddingTopLeft: [8, 84],
        paddingBottomRight: [8, 96],
        animate,
    });
}

// Panggil setiap kali ukuran kotak peta berubah: hitung ulang zoom terkecil yang masih
// menutupi seluruh data peta (tergantung ukuran layar).
export function resizeMap(map) {
    map.invalidateSize();
    const size = map.getSize();
    if (!size.x || !size.y) return;

    const minZoom = map.getBoundsZoom(MAX_BOUNDS, true);
    map.setMinZoom(minZoom);
    if (map.getZoom() < minZoom) map.setZoom(minZoom);
}

export function recenter(map) {
    fitIndonesia(map, true);
}

// Tiap pohon menempati satu titik tetap di daratan (urut sesuai nomor tanam)
const slotLatLng = (i) => {
    const [lat, lng] = SLOTS[i % SLOTS.length];
    const cycle = Math.floor(i / SLOTS.length); // setelah semua titik terpakai, geser sedikit
    return [lat - cycle * 0.35, lng + cycle * 0.35];
};

// items: [{ id, title, src, fallback, ring, dim }]
export function setTreeMarkers(group, items, onSelect) {
    group.clearLayers();

    items.forEach((it, i) => {
        const html =
            `<div class="tg-marker${it.dim ? " dim" : ""}" style="border-color:${it.ring}">` +
            `<img src="${it.src}" alt="" onerror="this.onerror=null;this.src='${it.fallback}'" />` +
            `</div>`;

        L.marker(slotLatLng(i), {
            title: it.title,
            riseOnHover: true,
            icon: L.divIcon({
                className: "",
                html,
                iconSize: [44, 44],
                iconAnchor: [22, 22],
            }),
        })
            .on("click", () => onSelect(it.id))
            .addTo(group);
    });
}
