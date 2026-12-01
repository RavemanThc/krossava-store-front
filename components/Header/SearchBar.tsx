"use client";
import { FiSearch } from "react-icons/fi";

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./Header.module.css";
interface SubmitFormProp {
  variant?: "desktop" | "mobile";
  onSubmit?: (value: string) => void;
}

export default function SearchBar({ onSubmit, variant = "desktop" }: SubmitFormProp) {
  const inputId = useId();
  const router = useRouter();
  const [error, setError] = useState("");

  const handleSearch = (formData: FormData) => {
    const query = String(formData.get("query") ?? "").trim();

    if (!query) {
      setError("Будь ласка введіть назву або артикль");
      return;
    }

    setError("");

    onSubmit?.(query);
    router.push(`/sneakers?search=${encodeURIComponent(query)}`);
  };

  return (
    <form action={handleSearch} className={styles.form}
      toolname={`search_products_${variant}`}
      tooldescription="Знайти товари KROSSAVA за назвою моделі, брендом або артикулом та відкрити результати каталогу.">
      <div className={styles.searchForm}>
        <label htmlFor={inputId} className={styles.visuallyHidden}>
          Пошук товарів
        </label>

        <input
          id={inputId}
          name="query"
          type="search"
          required
          maxLength={200}
          toolparamdescription="Назва моделі, бренд або артикул товару для пошуку."
          className={styles.input}
          placeholder="Пошук"
        />

        <button
          type="submit"
          aria-label="Пошук"
          className={styles.buttonPlaceholder}
        >
          <FiSearch aria-hidden="true" />
        </button>
      </div>

      <button type="submit" className={styles.button}>
        Пошук
      </button>

      {error && <p>{error}</p>}
    </form>
  );
}
