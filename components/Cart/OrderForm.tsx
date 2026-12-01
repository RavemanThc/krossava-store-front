"use client";

import { useId } from "react";
import Link from "next/link";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";

import { useCart } from "@/src/store/cart";
import css from "./OrderForm.module.css";
import axios from "axios";

interface OrderValues {
  firstname: string;
  lastname: string;
  socialMedia: string;
}

const OrderSchema = Yup.object({
  firstname: Yup.string().trim()
    .min(2, "Мінімум 2 символи")
    .max(30, "Максимум 30 символів")
    .required("Поле обов'язкове"),

  lastname: Yup.string().trim()
    .min(2, "Мінімум 2 символи")
    .max(30, "Максимум 30 символів")
    .required("Поле обов'язкове"),

  socialMedia: Yup.string().trim()
    .min(2, "Мінімум 2 символи")
    .max(50, "Максимум 50 символів")
    .required("Поле обов'язкове"),
});

export default function OrderForm() {
  const id = useId();

  const items = useCart((state) => state.items);
  const clearCart = useCart((state) => state.clearCart);
  const orderItems = items.map((item) => ({
    name: item.sneaker.name,
    barcode: item.sneaker.barcode,
    price: item.sneaker.price,
    size: item.size,
    quantity: item.quantity,
  }));

  return (
    <Formik<OrderValues>
      initialValues={{
        firstname: "",
        lastname: "",
        socialMedia: "",
      }}
      validationSchema={OrderSchema}
      onSubmit={async (values, actions) => {
        try {
          await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
            customer: OrderSchema.cast(values),
            items: orderItems,
          });

          toast.success("Замовлення успішно відправлено!");

          clearCart();
          actions.resetForm();
        } catch (error) {
          console.error(error);
          toast.error("Помилка відправки замовлення");
        } finally {
          actions.setSubmitting(false);
        }
      }}
    >
      {({ isSubmitting }) => (
        <Form className={css.form}
          toolname="request_order"
          tooldescription="Заповнити контактні дані для замовлення товарів поточного кошика. Покупець перевіряє кошик, розміри, кількість і контакти та натискає Замовити. Надсилання створює заявку менеджеру; оплата тут не проводиться.">
          <fieldset className={css.fieldset}>
            <legend>Дані отримувача</legend>

            <label className={css.inputname} htmlFor={`${id}-firstname`}>
              Ім&#39;я
            </label>

            <Field
              id={`${id}-firstname`}
              name="firstname"
              required
              minLength={2}
              maxLength={30}
              toolparamdescription="Ім’я отримувача."
              className={css.field}
              placeholder="Владислав"
            />

            <ErrorMessage
              name="firstname"
              component="span"
              className={css.error}
            />

            <label className={css.inputname} htmlFor={`${id}-lastname`}>
              Прізвище
            </label>

            <Field
              id={`${id}-lastname`}
              name="lastname"
              required
              minLength={2}
              maxLength={30}
              toolparamdescription="Прізвище отримувача."
              className={css.field}
              placeholder="Гаркуша"
            />

            <ErrorMessage
              name="lastname"
              component="span"
              className={css.error}
            />

            <label className={css.inputname} htmlFor={`${id}-socialMedia`}>
              Контактні дані: Instagram/Telegram/Viber
            </label>

            <Field
              id={`${id}-socialMedia`}
              name="socialMedia"
              required
              minLength={2}
              maxLength={50}
              toolparamdescription="Контакт покупця: телефон Viber або ім’я користувача Telegram чи Instagram."
              className={css.field}
              placeholder="Kros_savaua"
            />
            <ErrorMessage
              name="socialMedia"
              component="span"
              className={css.error}
            />
          </fieldset>

          <p className={css.managerText}>
            Доставка — 70–150 грн залежно від населеного пункту, оплачується окремо. Точну вартість уточнюйте у менеджера.
          </p>
          <p className={css.managerText}>
            Оплата — при отриманні через Нову пошту. Комісія за переказ коштів оплачується окремо. Наш менеджер зв&#39;яжеться з вами для уточнення деталей замовлення.
          </p>

          <p className={css.managerText}>
            Перед надсиланням заявки ознайомтеся з <Link href="/delivery">доставкою та оплатою</Link>, <Link href="/return-and-exchange-policy">правилами повернення</Link>, <Link href="/privacy">угодою користувача</Link> та <Link href="/privacy-policy">політикою конфіденційності</Link>.
          </p>

          <button
            type="submit"
            disabled={isSubmitting || items.length === 0}
            className={css.submitButton}
          >
            {isSubmitting ? "Відправка..." : "Замовити"}
          </button>
        </Form>
      )}
    </Formik>
  );
}
