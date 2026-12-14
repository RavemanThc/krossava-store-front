"use client";

import { useEffect, useState } from "react";
import { Size, Sneaker } from "@/types/sneaker";
import css from "./SneakerDetails.module.css";
import ProductGallery from "./ProductGallery";
import SizeChart from "./SizeChart";
import toast from "react-hot-toast";
import { useCart } from "@/src/store/cart";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useHistoryStore } from "@/src/store/historyStore";
type Props = {
  sneaker: Sneaker;
  initialSize?: string;
};

const SneakerDetailsClient = ({ sneaker, initialSize }: Props) => {
  const [selectedSize, setSelectedSize] = useState<Size | null>(() => sneaker.sizes.find(size => size.size === initialSize && size.quantity > 0) ?? null);
  const inStock = sneaker.sizes.some(size => size.quantity > 0);
  const addToCart = useCart((state) => state.addToCart);
  const router = useRouter();
  const addToHistory = useHistoryStore((state) => state.addToHistory);
  useEffect(() => {
    addToHistory(sneaker.id);
  }, [sneaker.id, addToHistory]);
  const handleBack = () => {
    router.back();
  };
  const handleAddToCart = () => {
    if (!inStock) return false;
    if (!selectedSize || !sneaker.sizes.some(size => size.size === selectedSize.size && size.quantity > 0)) {
      toast.error("Оберіть розмір");
      return false;
    }

    const added = addToCart({
      sneaker,
      size: selectedSize.size,
      quantity: 1,
    });

    if (added) toast.success("додано в кошик");
    else
      toast.error(
        "Цей розмір відсутній або вся доступна кількість уже в кошику",
      );
    return added;
  };
  return (
    <>
      <section className={css.CardSection}>
        <button type="button" onClick={handleBack} className={css.backbutton}>
          Назад
        </button>
        <div className={css.mediaColumn}>
          <ProductGallery
            images={[sneaker.image, ...(sneaker.images || [])]}
            name={sneaker.name}
          />
          {sneaker.description && (
            <section className={css.description} aria-label="Опис товару">
              <h2>Опис товару</h2>
              <div dangerouslySetInnerHTML={{ __html: sneaker.description }} />
            </section>
          )}
        </div>

        <div className={css.content}>
          <h1 className={css.title}>{sneaker.name}</h1>
          <p className={css.price}>{sneaker.price} грн</p>
          {!inStock && <p role="status">Немає в наявності</p>}

          <section className={css.characteristics} aria-label="Характеристики товару">
            <h2>Характеристики</h2>
            <dl>
              {sneaker.brand && <div><dt>Бренд</dt><dd>{sneaker.brand}</dd></div>}
              {sneaker.barcode && <div><dt>Артикул</dt><dd>{sneaker.barcode}</dd></div>}
              {sneaker.category && <div><dt>Категорія</dt><dd>{sneaker.category}</dd></div>}
              {sneaker.characteristics?.map(({ name, value }) => (
                <div key={name}><dt>{name}</dt><dd>{value}</dd></div>
              ))}
              {!sneaker.characteristics?.some(({ name }) => name === "Сезон") && (
                <div><dt>Сезон</dt><dd>Не вказано</dd></div>
              )}
            </dl>
          </section>
          {/* SIZE SELECT */}
          <div className={css.sizeHeading}>
            <span>Розміри:</span>
            <SizeChart
              name={sneaker.name}
              rows={sneaker.sizeChart || []}
              sizes={sneaker.sizes}
              selectedSize={selectedSize?.size ?? null}
              onSelectSize={setSelectedSize}
              onAddToCart={handleAddToCart}
            />
          </div>
          <ul className={`${css.wrapsize} ${css.leftSide}`}>
            {sneaker.sizes.map((sizeObj, index) => (
              <li key={index} className={css.size}>
                <button
                  disabled={sizeObj.quantity <= 0}
                  type="button"
                  className={`${css.sizebutton} ${
                    selectedSize?.size === sizeObj.size ? css.active : ""
                  }`}
                  onClick={() => setSelectedSize(sizeObj)}
                >
                  {sizeObj.size}
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            disabled={!inStock}
            className={css.orderButton}
            onClick={handleAddToCart}
          >
            {inStock ? "додати у кошик" : "немає в наявності"}
          </button>
          <details className={css.returnMenu}>
            <summary>
              <span>Доставка та оплата</span>
              <svg className={css.returnChevron} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <div className={css.returnContent}>
              <p>Доставка <strong>Новою поштою</strong> протягом 2 днів з моменту оформлення замовлення.</p>
              <p>Вартість — <strong>70–150 грн</strong> залежно від населеного пункту, оплачується окремо.</p>
              <p>Оплата при отриманні через Нову пошту. Комісія за переказ коштів оплачується окремо. Менеджер підтвердить наявність товару та узгодить відділення й деталі замовлення.</p>
              <Link href="/delivery">Повні умови доставки та оплати →</Link>
            </div>
          </details>
          <details className={css.returnMenu}>
            <summary>
              <span>Повернення та обмін</span>
              <svg className={css.returnChevron} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <div className={css.returnContent}>
              <p><strong>14 календарних днів</strong> з моменту отримання замовлення.</p>
              <p>Взуття належної якості має бути без слідів носіння, зі збереженим товарним виглядом, ярликами та комплектацією.</p>
              <p>Перед поверненням зверніться до менеджера. Відправлення — Новою поштою, без післяплати та з оплаченою доставкою. Одразу надішліть менеджеру ТТН.</p>
              <p>Кошти повертаємо на картку протягом 7 календарних днів після отримання товару, або раніше, якщо цього вимагає закон. Випадки браку та відшкодування витрат розглядаються за законодавством.</p>
              <Link href="/return-and-exchange-policy">Повні умови та адреса повернення →</Link>
            </div>
          </details>
        </div>
      </section>
    </>
  );
};

export default SneakerDetailsClient;
