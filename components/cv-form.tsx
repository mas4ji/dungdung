"use client"

import type React from "react"
import { useState, useEffect, useMemo, useCallback, memo } from "react"
import { Plus, Trash2, Send, User, Briefcase, GraduationCap, Award, Globe, Eye, X } from "lucide-react"

interface Education {
  id: string
  s: string
  y: string
  j: string
}
interface Work {
  id: string
  c: string
  ms: string // changed from 'm' (string) to 'ms' (start month)
  me: string // added 'me' (end month)
  p: string
  d: string
}
interface Training {
  id: string
  n: string
  o: string
  y: string
}
interface Lang {
  l: string
  lv: string
}
interface Loc {
  id: string
  name: string
}

const SKILLS = [
  "Microsoft Word",
  "Microsoft Excel",
  "PowerPoint",
  "Public Speaking",
  "Leadership",
  "Teamwork",
  "Communication",
  "Problem Solving",
  "Photoshop",
  "Social Media",
]
const LANGS = ["English", "Mandarin", "Arabic", "Japanese", "Korean", "French", "German", "Spanish"]
const LVLS = ["Basic", "Intermediate", "Advanced", "Fluent"]
const EDU_EX = [
  { s: "Universitas Indonesia", y: "2020", j: "Teknik Informatika" },
  { s: "SMA Negeri 1 Jakarta", y: "2016", j: "IPA" },
  { s: "SMK Negeri 2 Bandung", y: "2018", j: "Multimedia" },
  { s: "Politeknik Negeri Semarang", y: "2021", j: "Akuntansi" },
  { s: "Institut Teknologi Bandung", y: "2019", j: "Manajemen Bisnis" },
]
const WORK_EX = [
  { c: "PT Tokopedia", ms: "2020-01", me: "2023-12", p: "Software Engineer", d: "Mengembangkan fitur e-commerce" },
  { c: "PT Bank Central Asia", ms: "2018-01", me: "2020-12", p: "Customer Service", d: "Melayani nasabah" },
  { c: "CV Maju Jaya", ms: "2019-01", me: "2021-12", p: "Admin Gudang", d: "Mengelola stok barang" },
  { c: "PT Telkom Indonesia", ms: "2017-01", me: "2019-12", p: "Network Tech", d: "Instalasi jaringan" },
  { c: "Toko Elektronik", ms: "2021-01", me: "", p: "Sales", d: "Menjual produk elektronik" },
]
const TRAIN_EX = [
  { n: "Workshop React", o: "Alterra Academy", y: "2022" },
  { n: "Bootstrap Camp", o: "Coding Dojo", y: "2021" },
  { n: "SEO Training", o: "Digital Marketing Institute", y: "2020" },
  { n: "Public Speaking", o: "Toastmasters International", y: "2019" },
  { n: "Photoshop Masterclass", o: "Creative Academy", y: "2018" },
]

const SK = "cv-form-v2"

const In = memo(({ c = "", ...p }: React.InputHTMLAttributes<HTMLInputElement> & { c?: string }) => (
  <input
    {...p}
    value={p.value || ""}
    className={`w-full h-9 px-2.5 text-[13px] border border-neutral-200 rounded-lg bg-white focus:outline-none focus:border-teal-500 ${c}`}
  />
))
In.displayName = "In"

const Ta = memo(({ c = "", ...p }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { c?: string }) => (
  <textarea
    {...p}
    value={p.value || ""}
    className={`w-full px-2.5 py-1.5 text-[13px] border border-neutral-200 rounded-lg bg-white focus:outline-none focus:border-teal-500 resize-none ${c}`}
  />
))
Ta.displayName = "Ta"

const Sel = memo(
  ({ v, ch, opts, ph, dis }: { v: string; ch: (v: string) => void; opts: Loc[]; ph: string; dis?: boolean }) => (
    <select
      value={v || ""}
      onChange={(e) => ch(e.target.value)}
      disabled={dis}
      className="w-full h-9 px-2 text-[11px] border border-neutral-200 rounded-lg bg-white appearance-none focus:outline-none focus:border-teal-500 disabled:opacity-50 disabled:bg-neutral-50"
    >
      <option value="">{ph}</option>
      {opts.map((o) => (
        <option key={o.id} value={o.id}>
          {o.name}
        </option>
      ))}
    </select>
  ),
)
Sel.displayName = "Sel"

const Mdl = memo(({ open, close, t, ch }: { open: boolean; close: () => void; t: string; ch: React.ReactNode }) => {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end" onClick={close}>
      <div className="fixed inset-0 bg-black/40" />
      <div
        className="relative w-full max-w-md max-h-[70vh] bg-white rounded-t-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-3 border-b">
          <span className="text-sm font-semibold">Contoh {t}</span>
          <button onClick={close} className="p-1">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-3 overflow-y-auto max-h-[60vh] space-y-2 text-[12px]">{ch}</div>
      </div>
    </div>
  )
})
Mdl.displayName = "Mdl"

const Sec = memo(
  ({
    ic: Ic,
    t,
    d,
    act,
    ch,
  }: { ic: React.ElementType; t: string; d?: string; act?: React.ReactNode; ch: React.ReactNode }) => (
    <section className="bg-white rounded-xl border border-neutral-200">
      <div className="px-3 py-2.5 bg-neutral-50 border-b flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <div className="w-7 h-7 rounded-md bg-teal-500/10 flex items-center justify-center shrink-0">
            <Ic className="w-3.5 h-3.5 text-teal-600" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-[13px] truncate">{t}</p>
            {d && <p className="text-[10px] text-neutral-500 truncate">{d}</p>}
          </div>
        </div>
        {act && <div className="shrink-0">{act}</div>}
      </div>
      <div className="p-3 space-y-2">{ch}</div>
    </section>
  ),
)
Sec.displayName = "Sec"

export function CVForm() {
  const [p, setP] = useState({
    nm: "",
    em: "",
    hp: "",
    ttl: "",
    mk: false,
    prov: "",
    kota: "",
    kec: "",
    desa: "",
    almt: "",
    li: "",
    fb: "",
    ig: "",
  })
  const [sk, setSk] = useState<string[]>([])
  const [csk, setCsk] = useState("")
  const [edu, setEdu] = useState<Education[]>([{ id: "1", s: "", y: "", j: "" }])
  const [wrk, setWrk] = useState<Work[]>([{ id: "1", c: "", ms: "", me: "", p: "", d: "" }])
  const [trn, setTrn] = useState<Training[]>([{ id: "1", n: "", o: "", y: "" }])
  const [lng, setLng] = useState<Lang[]>([])
  const [prov, setProv] = useState<Loc[]>([])
  const [city, setCity] = useState<Loc[]>([])
  const [dist, setDist] = useState<Loc[]>([])
  const [vill, setVill] = useState<Loc[]>([])
  const [svd, setSvd] = useState(false)
  const [ld, setLd] = useState(false)
  const [mdl, setMdl] = useState<"e" | "w" | "t" | "preview" | null>(null)
  const [sub, setSub] = useState(false)

  const prog = useMemo(() => {
    let f = 0
    if (p.nm) f++
    if (p.hp) f++
    if (p.ttl) f++
    if (p.prov) f++
    if (sk.length || csk) f++
    if (edu.some((e) => e.s)) f++
    if (wrk.some((w) => w.c)) f++
    return Math.round((f / 8) * 100)
  }, [p.nm, p.hp, p.ttl, p.prov, sk, csk, edu, wrk])

  useEffect(() => {
    try {
      const d = localStorage.getItem(SK)
      if (d) {
        const x = JSON.parse(d)
        if (x.p) setP(x.p)
        if (x.sk) setSk(x.sk)
        if (x.csk) setCsk(x.csk)
        if (x.edu?.length) setEdu(x.edu)
        if (x.wrk?.length) setWrk(x.wrk)
        if (x.trn?.length) setTrn(x.trn)
        if (x.lng) setLng(x.lng)
        setSvd(true)
      }
    } catch {
      /* ignore */
    }
    setLd(true)
  }, [])

  useEffect(() => {
    if (!ld) return
    const t = setTimeout(() => {
      localStorage.setItem(SK, JSON.stringify({ p, sk, csk, edu, wrk, trn, lng }))
      setSvd(true)
    }, 800)
    return () => clearTimeout(t)
  }, [ld, p, sk, csk, edu, wrk, trn, lng])

  useEffect(() => {
    fetch("https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json")
      .then((r) => r.json())
      .then(setProv)
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (p.prov) {
      fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${p.prov}.json`)
        .then((r) => r.json())
        .then(setCity)
        .catch(() => setCity([]))
      setP((x) => ({ ...x, kota: "", kec: "", desa: "" }))
      setDist([])
      setVill([])
    }
  }, [p.prov])

  useEffect(() => {
    if (p.kota) {
      fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/districts/${p.kota}.json`)
        .then((r) => r.json())
        .then(setDist)
        .catch(() => setDist([]))
      setP((x) => ({ ...x, kec: "", desa: "" }))
      setVill([])
    }
  }, [p.kota])

  useEffect(() => {
    if (p.kec) {
      fetch(`https://www.emsifa.com/api-wilayah-indonesia/api/villages/${p.kec}.json`)
        .then((r) => r.json())
        .then(setVill)
        .catch(() => setVill([]))
      setP((x) => ({ ...x, desa: "" }))
    }
  }, [p.kec])

  const upP = useCallback((k: string, v: string | boolean) => setP((x) => ({ ...x, [k]: v })), [])
  const togSk = useCallback((s: string) => setSk((x) => (x.includes(s) ? x.filter((i) => i !== s) : [...x, s])), [])
  const togLng = useCallback(
    (l: string) => setLng((x) => (x.find((i) => i.l === l) ? x.filter((i) => i.l !== l) : [...x, { l, lv: "Basic" }])),
    [],
  )
  const upLng = useCallback((l: string, lv: string) => setLng((x) => x.map((i) => (i.l === l ? { ...i, lv } : i))), [])

  const reset = useCallback(() => {
    if (confirm("Hapus semua data?")) {
      localStorage.removeItem(SK)
      setP({
        nm: "",
        em: "",
        hp: "",
        ttl: "",
        mk: false,
        prov: "",
        kota: "",
        kec: "",
        desa: "",
        almt: "",
        li: "",
        fb: "",
        ig: "",
      })
      setSk([])
      setCsk("")
      setEdu([{ id: "1", s: "", y: "", j: "" }])
      setWrk([{ id: "1", c: "", ms: "", me: "", p: "", d: "" }])
      setTrn([{ id: "1", n: "", o: "", y: "" }])
      setLng([])
      setSvd(false)
    }
  }, [])

  const getAddr = useCallback(() => {
    const pr = prov.find((x) => x.id === p.prov)?.name || ""
    const ct = city.find((x) => x.id === p.kota)?.name || ""
    const ds = dist.find((x) => x.id === p.kec)?.name || ""
    const vl = vill.find((x) => x.id === p.desa)?.name || ""
    return [p.almt, vl, ds, ct, pr].filter(Boolean).join(", ")
  }, [p, prov, city, dist, vill])

  const upWrk = useCallback(
    (id: string, k: string, v: string) => setWrk((x) => x.map((w) => (w.id === id ? { ...w, [k]: v } : w))),
    [],
  )

  const delWrk = useCallback((id: string) => setWrk((x) => x.filter((i) => i.id !== id)), [])

  const addWrk = useCallback(() => {
    const newId = String(Date.now())
    setWrk((x) => [...x, { id: newId, c: "", ms: "", me: "", p: "", d: "" }])
  }, [])

  const sendWA = useCallback(() => {
    setSub(true)
    if (p.nm && p.hp) {
      const allSk = [
        ...sk,
        ...csk
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      ]
      const eduTxt = edu
        .filter((e) => e.s)
        .map((e, i) => `Pendidikan ${i + 1}:\nNama sekolah : ${e.s}\nTahun lulus : ${e.y}\nJurusan : ${e.j}`)
        .join("\n\n")
      const wrkTxt = wrk
        .filter((w) => w.c)
        .map((w, i) => {
          const startDate = w.ms
            ? new Date(w.ms + "-01").toLocaleDateString("id-ID", { year: "numeric", month: "long" })
            : ""
          const endDate = w.me
            ? new Date(w.me + "-01").toLocaleDateString("id-ID", { year: "numeric", month: "long" })
            : "Sekarang"
          const period = w.ms ? `${startDate} - ${endDate}` : ""
          return `Pengalaman Kerja ${i + 1}:\nPerusahaan : ${w.c}\nMasa kerja : ${period}\nJabatan : ${w.p}\nDeskripsi : ${w.d}`
        })
        .join("\n\n")
      const trnTxt = trn
        .filter((t) => t.n)
        .map((t, i) => `Pelatihan ${i + 1}:\nNama : ${t.n}\nPenyelenggara : ${t.o}\nTahun : ${t.y}`)
        .join("\n\n")
      const lngTxt = lng.length ? lng.map((l) => `${l.l} (${l.lv})`).join(", ") : "-"

      const msg = `Hallo kak silahkan isi dulu form dibawah ini buat data CV nya 😇

*DATA PRIBADI*
Nama : ${p.nm}
Alamat Domisili : ${getAddr()}
Email : ${p.em}
No.hp : ${p.hp}
Tempat, Tgl lahir : ${p.ttl}
Status menikah : ${p.mk ? "Menikah" : "Belum Menikah"}

*MEDIA SOSIAL*
LinkedIn : ${p.li || "-"}
Facebook : ${p.fb || "-"}
Instagram : ${p.ig || "-"}

*SKILL*
${allSk.length ? allSk.map((s) => `- ${s}`).join("\n") : "-"}

*PENDIDIKAN*
${eduTxt || "-"}

*PELATIHAN / SEMINAR / ORGANISASI*
${trnTxt || "-"}

*PENGALAMAN KERJA*
${wrkTxt || "-"}

*KEMAMPUAN BAHASA*
(Selain bahasa Indonesia & bahasa daerah)
${lngTxt}

*Bagi Fresh graduate masukin pengalaman PKL atau organisasi`

      setSub(false)
      window.open(`https://wa.me/6282115080815?text=${encodeURIComponent(msg)}`, "_blank")
    } else {
      setSub(false)
      alert("Nama dan No HP harus diisi!")
    }
  }, [p, sk, csk, edu, wrk, trn, lng, getAddr])

  const ExBtn = ({ cl }: { cl: () => void }) => (
    <button
      onClick={cl}
      className="flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded border border-neutral-200 hover:bg-neutral-50"
    >
      <Eye className="w-3 h-3" />
      Contoh
    </button>
  )

  const PreviewContent = useMemo(() => {
    const allSk = [
      ...sk,
      ...csk
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    ]
    const addr = (() => {
      const pr = prov.find((x) => x.id === p.prov)?.name || ""
      const ct = city.find((x) => x.id === p.kota)?.name || ""
      const ds = dist.find((x) => x.id === p.kec)?.name || ""
      const vl = vill.find((x) => x.id === p.desa)?.name || ""
      return [p.almt, vl, ds, ct, pr].filter(Boolean).join(", ")
    })()

    return (
      <div className="space-y-2 text-[11px]">
        {/* Data Pribadi */}
        <div className="p-2.5 rounded-lg bg-teal-50 border border-teal-100">
          <p className="font-semibold text-teal-700 text-[11px] mb-1">Data Pribadi</p>
          <div className="space-y-0.5 text-neutral-700">
            <p>
              <span className="text-neutral-500">Nama:</span> {p.nm || "-"}
            </p>
            <p>
              <span className="text-neutral-500">Email:</span> {p.em || "-"}
            </p>
            <p>
              <span className="text-neutral-500">No. HP:</span> {p.hp || "-"}
            </p>
            <p>
              <span className="text-neutral-500">TTL:</span> {p.ttl || "-"}
            </p>
            <p>
              <span className="text-neutral-500">Status:</span> {p.mk ? "Menikah" : "Belum Menikah"}
            </p>
            <p>
              <span className="text-neutral-500">Alamat:</span> {addr || "-"}
            </p>
          </div>
        </div>

        {/* Media Sosial */}
        <div className="p-2.5 rounded-lg bg-neutral-100">
          <p className="font-semibold text-neutral-700 text-[11px] mb-1">Media Sosial</p>
          <div className="space-y-0.5 text-neutral-700">
            <p>
              <span className="text-neutral-500">LinkedIn:</span> {p.li || "-"}
            </p>
            <p>
              <span className="text-neutral-500">Facebook:</span> {p.fb || "-"}
            </p>
            <p>
              <span className="text-neutral-500">Instagram:</span> {p.ig || "-"}
            </p>
          </div>
        </div>

        {/* Skills */}
        <div className="p-2.5 rounded-lg bg-neutral-100">
          <p className="font-semibold text-neutral-700 text-[11px] mb-1">Skill</p>
          <div className="flex flex-wrap gap-1">
            {allSk.length > 0 ? (
              allSk.map((s, i) => (
                <span key={i} className="px-1.5 py-0.5 bg-teal-500 text-white rounded text-[10px]">
                  {s}
                </span>
              ))
            ) : (
              <span className="text-neutral-500">-</span>
            )}
          </div>
        </div>

        {/* Pendidikan */}
        <div className="p-2.5 rounded-lg bg-neutral-100">
          <p className="font-semibold text-neutral-700 text-[11px] mb-1">Pendidikan</p>
          {edu.filter((e) => e.s).length > 0 ? (
            edu
              .filter((e) => e.s)
              .map((e, i) => (
                <div key={i} className="mb-1 last:mb-0">
                  <p className="font-medium">{e.s}</p>
                  <p className="text-neutral-500 text-[10px]">
                    {e.j} - {e.y}
                  </p>
                </div>
              ))
          ) : (
            <span className="text-neutral-500">-</span>
          )}
        </div>

        {/* Pelatihan */}
        <div className="p-2.5 rounded-lg bg-neutral-100">
          <p className="font-semibold text-neutral-700 text-[11px] mb-1">Pelatihan/Organisasi</p>
          {trn.filter((t) => t.n).length > 0 ? (
            trn
              .filter((t) => t.n)
              .map((t, i) => (
                <div key={i} className="mb-1 last:mb-0">
                  <p className="font-medium">{t.n}</p>
                  <p className="text-neutral-500 text-[10px]">
                    {t.o} - {t.y}
                  </p>
                </div>
              ))
          ) : (
            <span className="text-neutral-500">-</span>
          )}
        </div>

        {/* Pengalaman Kerja */}
        <div className="p-2.5 rounded-lg bg-neutral-100">
          <p className="font-semibold text-neutral-700 text-[11px] mb-1">Pengalaman Kerja</p>
          {wrk.filter((w) => w.c).length > 0 ? (
            wrk
              .filter((w) => w.c)
              .map((w, i) => {
                const startDate = w.ms
                  ? new Date(w.ms + "-01").toLocaleDateString("id-ID", { year: "numeric", month: "long" })
                  : ""
                const endDate = w.me
                  ? new Date(w.me + "-01").toLocaleDateString("id-ID", { year: "numeric", month: "long" })
                  : "Sekarang"
                const period = w.ms ? `${startDate} - ${endDate}` : ""
                return (
                  <div key={i} className="mb-1 last:mb-0">
                    <p className="font-medium">{w.c}</p>
                    <p className="text-teal-600 text-[10px]">
                      {w.p} ({period})
                    </p>
                    <p className="text-neutral-500 text-[10px]">{w.d}</p>
                  </div>
                )
              })
          ) : (
            <span className="text-neutral-500">-</span>
          )}
        </div>

        {/* Bahasa */}
        <div className="p-2.5 rounded-lg bg-neutral-100">
          <p className="font-semibold text-neutral-700 text-[11px] mb-1">Kemampuan Bahasa</p>
          <div className="flex flex-wrap gap-1">
            {lng.length > 0 ? (
              lng.map((l, i) => (
                <span key={i} className="px-1.5 py-0.5 bg-neutral-200 rounded text-[10px]">
                  {l.l} ({l.lv})
                </span>
              ))
            ) : (
              <span className="text-neutral-500">-</span>
            )}
          </div>
        </div>
      </div>
    )
  }, [p, sk, csk, edu, wrk, trn, lng, prov, city, dist, vill])

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b">
        <div className="max-w-md mx-auto px-3 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-1 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-teal-500 flex items-center justify-center shrink-0">
              <Send className="w-3.5 h-3.5 text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-[12px]">Gerai CV</p>
              <p className="text-[9px] text-neutral-500">{svd ? "Tersimpan otomatis" : "Isi data CV"}</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[9px] font-medium text-neutral-500">{prog}%</span>
            <div className="w-8 h-1 rounded-full bg-neutral-200 overflow-hidden">
              <div className="h-full bg-teal-500 transition-all" style={{ width: `${prog}%` }} />
            </div>
            <button onClick={reset} className="p-1 hover:bg-neutral-100 rounded" title="Reset">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto px-3 py-3 space-y-2">
        {/* Personal */}
        <Sec
          ic={User}
          t="Data Pribadi"
          d="Informasi dasar"
          ch={
            <>
              <In placeholder="Nama Lengkap" value={p.nm} onChange={(e) => upP("nm", e.target.value)} />
              <div className="grid grid-cols-2 gap-1.5">
                <In type="email" placeholder="Email" value={p.em} onChange={(e) => upP("em", e.target.value)} />
                <In placeholder="No. HP" value={p.hp} onChange={(e) => upP("hp", e.target.value)} />
              </div>
              <div>
                <label className="text-[11px] text-neutral-600 block mb-1">Tempat, Tanggal Lahir</label>
                <In type="date" value={p.ttl} onChange={(e) => upP("ttl", e.target.value)} />
              </div>
              <div className="p-2.5 rounded-lg bg-neutral-50 space-y-2">
                <p className="text-[11px] font-medium">Alamat Domisili</p>
                <div className="grid grid-cols-2 gap-1">
                  <Sel v={p.prov} ch={(v) => upP("prov", v)} opts={prov} ph="Provinsi" />
                  <Sel v={p.kota} ch={(v) => upP("kota", v)} opts={city} ph="Kota/Kab" dis={!p.prov} />
                  <Sel v={p.kec} ch={(v) => upP("kec", v)} opts={dist} ph="Kecamatan" dis={!p.kota} />
                  <Sel v={p.desa} ch={(v) => upP("desa", v)} opts={vill} ph="Desa/Kel" dis={!p.kec} />
                </div>
                <In
                  placeholder="Jalan, RT/RW, No. Rumah"
                  value={p.almt}
                  onChange={(e) => upP("almt", e.target.value)}
                />
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-neutral-50">
                <div>
                  <p className="text-[11px] font-medium">Status Menikah</p>
                  <p className="text-[10px] text-neutral-500">{p.mk ? "Menikah" : "Belum menikah"}</p>
                </div>
                <button
                  onClick={() => upP("mk", !p.mk)}
                  className={`w-10 h-5 rounded-full transition-colors ${p.mk ? "bg-teal-500" : "bg-neutral-300"}`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white transition-transform ${p.mk ? "translate-x-5" : "translate-x-0.5"}`}
                  />
                </button>
              </div>
            </>
          }
        />

        {/* Social */}
        <Sec
          ic={Globe}
          t="Media Sosial"
          d="Opsional"
          ch={
            <>
              <In placeholder="linkedin.com/in/username" value={p.li} onChange={(e) => upP("li", e.target.value)} />
              <div className="grid grid-cols-2 gap-1.5">
                <In placeholder="facebook.com/username" value={p.fb} onChange={(e) => upP("fb", e.target.value)} />
                <In placeholder="@instagram" value={p.ig} onChange={(e) => upP("ig", e.target.value)} />
              </div>
            </>
          }
        />

        {/* Skills */}
        <Sec
          ic={Award}
          t="Skill / Keahlian"
          ch={
            <>
              <div className="flex flex-wrap gap-1">
                {SKILLS.map((s) => (
                  <button
                    key={s}
                    onClick={() => togSk(s)}
                    className={`px-2 py-1 rounded-full text-[11px] font-medium ${sk.includes(s) ? "bg-teal-500 text-white" : "bg-neutral-100"}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <In
                placeholder="Skill lainnya (pisahkan dengan koma)"
                value={csk}
                onChange={(e) => setCsk(e.target.value)}
              />
            </>
          }
        />

        {/* Education */}
        <Sec
          ic={GraduationCap}
          t="Pendidikan"
          act={<ExBtn cl={() => setMdl("e")} />}
          ch={
            <>
              {edu.map((e, i) => (
                <div key={e.id} className="p-2 rounded-lg bg-neutral-50 space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-medium text-neutral-500">Pendidikan {i + 1}</span>
                    {edu.length > 1 && (
                      <button
                        onClick={() => setEdu((x) => x.filter((v) => v.id !== e.id))}
                        className="p-0.5 text-red-500"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                  <In
                    placeholder="Nama Sekolah/Universitas"
                    value={e.s}
                    onChange={(ev) => setEdu((x) => x.map((v) => (v.id === e.id ? { ...v, s: ev.target.value } : v)))}
                  />
                  <div className="grid grid-cols-2 gap-1">
                    <In
                      placeholder="Tahun Lulus"
                      value={e.y}
                      onChange={(ev) => setEdu((x) => x.map((v) => (v.id === e.id ? { ...v, y: ev.target.value } : v)))}
                    />
                    <In
                      placeholder="Jurusan"
                      value={e.j}
                      onChange={(ev) => setEdu((x) => x.map((v) => (v.id === e.id ? { ...v, j: ev.target.value } : v)))}
                    />
                  </div>
                </div>
              ))}
              <button
                onClick={() => setEdu((x) => [...x, { id: Date.now().toString(), s: "", y: "", j: "" }])}
                className="w-full h-8 flex items-center justify-center gap-1 text-[11px] font-medium border border-dashed border-neutral-300 rounded-lg hover:bg-neutral-50"
              >
                <Plus className="w-3.5 h-3.5" />
                Tambah
              </button>
            </>
          }
        />

        {/* Training */}
        <Sec
          ic={Award}
          t="Pelatihan / Organisasi"
          act={<ExBtn cl={() => setMdl("t")} />}
          ch={
            <>
              {trn.map((t, i) => (
                <div key={t.id} className="p-2 rounded-lg bg-neutral-50 space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-medium text-neutral-500">Pelatihan {i + 1}</span>
                    {trn.length > 1 && (
                      <button
                        onClick={() => setTrn((x) => x.filter((v) => v.id !== t.id))}
                        className="p-0.5 text-red-500"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                  <In
                    placeholder="Nama Pelatihan/Organisasi"
                    value={t.n}
                    onChange={(ev) => setTrn((x) => x.map((v) => (v.id === t.id ? { ...v, n: ev.target.value } : v)))}
                  />
                  <div className="grid grid-cols-2 gap-1">
                    <In
                      placeholder="Penyelenggara"
                      value={t.o}
                      onChange={(ev) => setTrn((x) => x.map((v) => (v.id === t.id ? { ...v, o: ev.target.value } : v)))}
                    />
                    <In
                      placeholder="Tahun"
                      value={t.y}
                      onChange={(ev) => setTrn((x) => x.map((v) => (v.id === t.id ? { ...v, y: ev.target.value } : v)))}
                    />
                  </div>
                </div>
              ))}
              <button
                onClick={() => setTrn((x) => [...x, { id: Date.now().toString(), n: "", o: "", y: "" }])}
                className="w-full h-8 flex items-center justify-center gap-1 text-[11px] font-medium border border-dashed border-neutral-300 rounded-lg hover:bg-neutral-50"
              >
                <Plus className="w-3.5 h-3.5" />
                Tambah
              </button>
            </>
          }
        />

        {/* Work */}
        <Sec
          ic={Briefcase}
          t="Pengalaman Kerja"
          d={`${wrk.filter((w) => w.c).length} entry`}
          act={
            <button
              onClick={() => setMdl("w")}
              className="flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded border border-neutral-200 hover:bg-neutral-50"
            >
              <Eye className="w-3 h-3" />
              Contoh
            </button>
          }
          ch={
            <>
              {wrk.map((w) => (
                <div key={w.id} className="p-2.5 rounded-lg bg-neutral-50 space-y-1.5">
                  <In placeholder="Nama Perusahaan" value={w.c} onChange={(e) => upWrk(w.id, "c", e.target.value)} />
                  <div className="grid grid-cols-2 gap-1.5">
                    <div>
                      <label className="text-[10px] text-neutral-600 block mb-0.5">Dari</label>
                      <In type="month" value={w.ms} onChange={(e) => upWrk(w.id, "ms", e.target.value)} />
                    </div>
                    <div>
                      <label className="text-[10px] text-neutral-600 block mb-0.5">Sampai</label>
                      <In type="month" value={w.me} onChange={(e) => upWrk(w.id, "me", e.target.value)} />
                    </div>
                  </div>
                  <In placeholder="Jabatan" value={w.p} onChange={(e) => upWrk(w.id, "p", e.target.value)} />
                  <Ta
                    placeholder="Deskripsi pekerjaan"
                    value={w.d}
                    onChange={(e) => upWrk(w.id, "d", e.target.value)}
                    rows={2}
                  />
                  <button
                    onClick={() => delWrk(w.id)}
                    className="w-full py-1.5 text-[11px] text-red-600 hover:bg-red-50 rounded border border-red-200"
                  >
                    Hapus
                  </button>
                </div>
              ))}
              <button
                onClick={addWrk}
                className="w-full py-1.5 px-2.5 text-[11px] font-medium text-teal-600 border border-teal-200 rounded-lg hover:bg-teal-50 flex items-center justify-center gap-1"
              >
                <Plus className="w-3 h-3" />
                Tambah Pengalaman Kerja
              </button>
            </>
          }
        />

        {/* Languages */}
        <Sec
          ic={Globe}
          t="Kemampuan Bahasa"
          d="Selain Indonesia"
          ch={
            <div className="grid grid-cols-2 gap-1">
              {LANGS.map((l) => {
                const sel = lng.find((x) => x.l === l)
                return (
                  <div
                    key={l}
                    className={`p-2 rounded-lg border transition-all ${sel ? "bg-teal-50 border-teal-200" : "bg-white border-neutral-200"}`}
                  >
                    <label className="flex items-center gap-1.5 cursor-pointer mb-1">
                      <input
                        type="checkbox"
                        checked={!!sel}
                        onChange={() => togLng(l)}
                        className="w-3.5 h-3.5 rounded border-neutral-300 text-teal-500"
                      />
                      <span className="text-[11px] font-medium">{l}</span>
                    </label>
                    {sel && (
                      <select
                        value={sel.lv}
                        onChange={(e) => upLng(l, e.target.value)}
                        className="w-full h-7 text-[10px] border border-teal-200 rounded bg-white focus:outline-none"
                      >
                        {LVLS.map((lv) => (
                          <option key={lv} value={lv}>
                            {lv}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                )
              })}
            </div>
          }
        />
        <div className="h-12" />
      </main>

      {/* Footer with sticky buttons */}
      <footer className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t">
        <div className="max-w-md mx-auto px-3 py-2 flex gap-2">
          <button
            onClick={() => setMdl("preview")}
            className="flex-1 py-2 px-3 text-[12px] font-semibold rounded-lg border border-teal-300 text-teal-600 hover:bg-teal-50 transition"
          >
            Lihat Ringkasan
          </button>
          <button
            onClick={sendWA}
            disabled={sub}
            className="flex-1 py-2 px-3 text-[12px] font-semibold rounded-lg bg-teal-500 text-white hover:bg-teal-600 disabled:opacity-50 transition flex items-center justify-center gap-1"
          >
            <Send className="w-3.5 h-3.5" />
            Kirim WhatsApp
          </button>
        </div>
      </footer>

      {/* Preview Modal */}
      <Mdl open={mdl === "preview"} close={() => setMdl(null)} t="CV" ch={PreviewContent} />

      {/* Example Modals */}
      <Mdl
        open={mdl === "e"}
        close={() => setMdl(null)}
        t="Pendidikan"
        ch={
          <div className="space-y-2">
            {EDU_EX.map((e, i) => (
              <div key={i} className="p-2 rounded bg-neutral-50">
                <p className="font-medium text-[11px]">{e.s}</p>
                <p className="text-[10px] text-neutral-500">
                  {e.j} - {e.y}
                </p>
              </div>
            ))}
          </div>
        }
      />
      <Mdl
        open={mdl === "w"}
        close={() => setMdl(null)}
        t="Pengalaman Kerja"
        ch={
          <div className="space-y-2">
            {WORK_EX.map((w, i) => (
              <div key={i} className="p-2 rounded bg-neutral-50">
                <p className="font-medium text-[11px]">{w.c}</p>
                <p className="text-[10px] text-teal-600">
                  {w.p} ({w.ms} - {w.me})
                </p>
                <p className="text-[10px] text-neutral-500">{w.d}</p>
              </div>
            ))}
          </div>
        }
      />
      <Mdl
        open={mdl === "t"}
        close={() => setMdl(null)}
        t="Pelatihan"
        ch={
          <div className="space-y-2">
            {TRAIN_EX.map((t, i) => (
              <div key={i} className="p-2 rounded bg-neutral-50">
                <p className="font-medium text-[11px]">{t.n}</p>
                <p className="text-[10px] text-neutral-500">
                  {t.o} - {t.y}
                </p>
              </div>
            ))}
          </div>
        }
      />
    </div>
  )
}
