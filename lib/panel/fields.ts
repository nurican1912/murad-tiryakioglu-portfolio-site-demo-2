/**
 * Panel alan tanımları.
 *
 * Panelde hiçbir form elle yazılmaz — her içerik türü alan listesiyle tarif
 * edilir, form bu listeden üretilir. Yeni bir içerik türü eklemek yalnızca
 * yeni bir tanım yazmak demektir; panelin kodu değişmez.
 */
export type FieldKind =
  | "text"
  | "textarea"
  | "richtext"
  | "number"
  | "select"
  | "image"
  | "boolean"
  | "stringList"
  | "linkList";

export interface FieldBase {
  key: string;
  label: string;
  /** İki dilli alan mı? Öyleyse TR ve EN olarak iki kutu çizilir. */
  localized?: boolean;
  /** Önerilen azami uzunluk — aşılırsa uyarı gösterilir (engellenmez). */
  max?: number;
  help?: string;
}

export interface TextField extends FieldBase {
  kind: "text";
}
export interface TextareaField extends FieldBase {
  kind: "textarea";
  rows?: number;
}
export interface RichTextField extends FieldBase {
  kind: "richtext";
  rows?: number;
}
export interface NumberField extends FieldBase {
  kind: "number";
  min?: number;
  max?: number;
}
export interface SelectField extends FieldBase {
  kind: "select";
  options: { value: string; label: string }[];
}
export interface ImageField extends FieldBase {
  kind: "image";
  folder: "covers" | "portraits";
  /** Kırpma oranı — "2/3" gibi. */
  aspect: string;
}
export interface BooleanField extends FieldBase {
  kind: "boolean";
}
export interface StringListField extends FieldBase {
  kind: "stringList";
  itemLabel: string;
}
export interface LinkListField extends FieldBase {
  kind: "linkList";
}

export type Field =
  | TextField
  | TextareaField
  | RichTextField
  | NumberField
  | SelectField
  | ImageField
  | BooleanField
  | StringListField
  | LinkListField;

/** İki dilli alanlarda TR ve EN karşılıkları. */
export interface LocalizedValue {
  tr: string;
  en: string;
}

/** Bir alanın değeri boş mu? Uyarı ve rozetler için. */
export function isEmptyValue(value: unknown): boolean {
  if (value == null) return true;
  if (typeof value === "string") return value.trim() === "";
  if (Array.isArray(value)) return value.length === 0;
  return false;
}
