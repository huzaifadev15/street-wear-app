import { redirect, Form, useLoaderData } from "react-router";
import { login } from "../../shopify.server";
import styles from "./styles.module.css";

export const loader = async ({ request }) => {
  const url = new URL(request.url);

  if (url.searchParams.get("shop")) {
    throw redirect(`/app?${url.searchParams.toString()}`);
  }

  return { showForm: Boolean(login) };
};

export default function App() {
  const { showForm } = useLoaderData();

  return (
    <div className={styles.index}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>Built for streetwear brands</p>
        <h1 className={styles.heading}>Run your streetwear store like a drop.</h1>
        <p className={styles.text}>
          Manage limited drops, restocks, sizing, and collections from one
          dashboard built for streetwear sellers on Shopify.
        </p>
        {showForm && (
          <Form className={styles.form} method="post" action="/auth/login">
            <label className={styles.label}>
              <span>Shop domain</span>
              <input className={styles.input} type="text" name="shop" />
              <span>e.g: my-shop-domain.myshopify.com</span>
            </label>
            <button className={styles.button} type="submit">
              Log in
            </button>
          </Form>
        )}
        <ul className={styles.list}>
          <li>
            <strong>Drop management</strong>. Schedule limited releases and
            restocks so hype drops never miss a beat.
          </li>
          <li>
            <strong>Size &amp; variant control</strong>. Keep sizing, colorways,
            and inventory in sync across every collection.
          </li>
          <li>
            <strong>Collection builder</strong>. Organize collabs, capsules, and
            seasonal lines without touching a theme file.
          </li>
        </ul>
      </div>
    </div>
  );
}
