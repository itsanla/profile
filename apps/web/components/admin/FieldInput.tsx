"use client";
import { useId } from "react";
import { kosong, type Field } from "@/lib/admin-schema";
import ImageInput from "./ImageInput";

type Obj = Record<string, unknown>;

// Satu isian form menurut skema; grup dan daftar memanggil dirinya sendiri untuk isian di dalamnya.
export function Fields({ fields, value, onChange }: { fields: Field[]; value: Obj; onChange: (v: Obj) => void }) {
  return (
    <>
      {fields.map((f) => (
        <FieldInput key={f.key} field={f} value={value[f.key]} onChange={(v) => onChange({ ...value, [f.key]: v })} />
      ))}
    </>
  );
}

export function FieldInput({ field, value, onChange }: { field: Field; value: unknown; onChange: (v: unknown) => void }) {
  const id = useId();

  if (field.type === "group") {
    return (
      <fieldset className="admin-row" style={{ border: "1px solid var(--rule)", borderRadius: 12, padding: "14px 16px 2px" }}>
        <legend className="admin-label" style={{ padding: "0 6px" }}>
          {field.label}
        </legend>
        <Fields fields={field.fields} value={(value as Obj) ?? {}} onChange={onChange} />
      </fieldset>
    );
  }

  if (field.type === "list") {
    return (
      <div className="admin-row">
        <div className="admin-label">{field.label}</div>
        <ListEditor
          items={(value as Obj[]) ?? []}
          fields={field.fields}
          itemName={field.item}
          titleKey={field.title}
          onChange={onChange}
        />
      </div>
    );
  }

  if (field.type === "bool") {
    return (
      <div className="admin-row">
        <label htmlFor={id} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, cursor: "pointer" }}>
          <input id={id} type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} style={{ width: 18, height: 18 }} />
          {field.label}
        </label>
      </div>
    );
  }

  const help = "help" in field ? field.help : undefined;

  if (field.type === "image") {
    return (
      <div className="admin-row">
        <label className="admin-label" htmlFor={id}>
          {field.label}
        </label>
        <ImageInput id={id} value={(value as string) ?? ""} onChange={onChange} />
        {help && <div className="admin-help">{help}</div>}
      </div>
    );
  }

  return (
    <div className="admin-row">
      <label className="admin-label" htmlFor={id}>
        {field.label}
      </label>
      {field.type === "textarea" || field.type === "lines" ? (
        <textarea
          id={id}
          className="admin-textarea"
          rows={field.type === "lines" ? Math.max(3, ((value as string[]) ?? []).length + 1) : 3}
          value={field.type === "lines" ? ((value as string[]) ?? []).join("\n") : ((value as string) ?? "")}
          onChange={(e) => onChange(field.type === "lines" ? e.target.value.split("\n") : e.target.value)}
          style={{ minHeight: 0 }}
        />
      ) : (
        <input
          id={id}
          className="admin-input"
          type={field.type === "url" ? "url" : "text"}
          placeholder={"placeholder" in field ? field.placeholder : undefined}
          value={(value as string) ?? ""}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {help && <div className="admin-help">{help}</div>}
    </div>
  );
}

// Daftar item: tiap item satu kartu yang bisa dibuka-tutup, dipindah naik/turun, dan dihapus.
export function ListEditor({
  items,
  fields,
  itemName,
  titleKey,
  onChange,
}: {
  items: Obj[];
  fields: Field[];
  itemName: string;
  titleKey: string;
  onChange: (v: Obj[]) => void;
}) {
  const ganti = (i: number, v: Obj) => onChange(items.map((x, j) => (j === i ? v : x)));
  const pindah = (i: number, arah: -1 | 1) => {
    const j = i + arah;
    if (j < 0 || j >= items.length) return;
    const baru = [...items];
    [baru[i], baru[j]] = [baru[j], baru[i]];
    onChange(baru);
  };
  const tombolKecil = { padding: "4px 10px", fontSize: 13 } as const;

  return (
    <div style={{ display: "grid", gap: 10 }}>
      {items.map((it, i) => (
        <details key={i} className="admin-card" style={{ padding: 0 }} open={items.length <= 2}>
          <summary style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", cursor: "pointer", listStyle: "none" }}>
            <span style={{ color: "var(--muted)", fontSize: 13, minWidth: 22 }}>{i + 1}.</span>
            <span style={{ flex: 1, fontWeight: 600, fontSize: 14, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {String(it[titleKey] ?? "") || `New ${itemName}`}
            </span>
            <button type="button" className="admin-btn secondary" style={tombolKecil} disabled={i === 0} onClick={(e) => (e.preventDefault(), pindah(i, -1))} aria-label={`Move ${itemName} ${i + 1} up`}>
              ↑
            </button>
            <button type="button" className="admin-btn secondary" style={tombolKecil} disabled={i === items.length - 1} onClick={(e) => (e.preventDefault(), pindah(i, 1))} aria-label={`Move ${itemName} ${i + 1} down`}>
              ↓
            </button>
            <button
              type="button"
              className="admin-btn danger"
              style={tombolKecil}
              onClick={(e) => {
                e.preventDefault();
                if (confirm(`Remove this ${itemName}?`)) onChange(items.filter((_, j) => j !== i));
              }}
            >
              Remove
            </button>
          </summary>
          <div style={{ padding: "4px 16px 2px", borderTop: "1px solid var(--rule)" }}>
            <div style={{ height: 12 }} />
            <Fields fields={fields} value={it} onChange={(v) => ganti(i, v)} />
          </div>
        </details>
      ))}
      <button type="button" className="admin-btn secondary" style={{ justifySelf: "start" }} onClick={() => onChange([...items, kosong(fields)])}>
        + Add {itemName}
      </button>
    </div>
  );
}
