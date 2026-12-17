import { useState } from "react";
import toast from "react-hot-toast";
import { FaCheck, FaCopy } from "react-icons/fa";
import "./Payment.css";
import { useSelector } from "react-redux";
import { selectCartTotal } from "../../components/store/CounterSlice";

// بيانات الدفع: غيّرها ببياناتك الحقيقية قبل النشر
const INSTAPAY_LINK = "https://ipn.eg/S/b.maser_21/instapay/485msS";
const VODAFONE_CASH_NUMBER = "01015130790";
const USD_TO_EGP = 50;
const ACCOUNT_NAME = "Mohamed S S A";

// طرق الدفع المتاحة وخطوات كل طريقة
const METHODS = [
  {
    id: "instapay",
    title: "InstaPay",
    hint: "Instant transfer from your bank app",
    steps: [
      "Open the payment link below.",
      "Check the amount and confirm the transfer in your bank app.",
      "Come back here and confirm that you paid.",
    ],
  },
  {
    id: "vodafone",
    title: "Vodafone Cash",
    hint: "Send from your Vodafone Cash wallet",
    steps: [
      "Tap the button below. The dialer opens with the code ready.",
      "Press call, then enter your Vodafone Cash PIN.",
      "Come back here and confirm that you paid.",
    ],
  },
];

export default function Payment() {
  const total = useSelector(selectCartTotal);
  const totalEgp = Math.ceil(total * USD_TO_EGP);
  const dialCode = `*9*7*${VODAFONE_CASH_NUMBER}*${totalEgp}#`;
  const dialLink = `tel:${dialCode.replace("#", "%23")}`;
  // الطريقة المختارة حاليا
  const [method, setMethod] = useState("instapay");
  // هل تم نسخ الرقم للتو
  const [copied, setCopied] = useState(false);
  // هل أكد المستخدم أنه دفع
  const [paid, setPaid] = useState(false);

  const current = METHODS.find((item) => item.id === method);

  // دالة نسخ رقم المحفظة إلى الحافظة
  const copyNumber = async () => {
    try {
      await navigator.clipboard.writeText(VODAFONE_CASH_NUMBER);
      setCopied(true);
      toast.success("Number copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy. Please copy the number by hand.");
    }
  };

  // دالة تأكيد الدفع
  const handleConfirm = (e) => {
    e.preventDefault();
    if (!paid) return;
    onConfirm?.({ method });
    toast.success("Thanks! We will confirm your payment shortly.");
  };
  
  return (
    <section className="pay_page">
      <h1 className="pay_title">Payment</h1>

      {total > 0 && (
        <p className="pay_total">
          Amount to pay: <strong>${total.toLocaleString("en-US")}</strong> (
          {totalEgp.toLocaleString("en-EG")} EGP)
        </p>
      )}

      <form onSubmit={handleConfirm}>
        {/* اختيار طريقة الدفع */}
        <fieldset className="pay_methods">
          <legend className="pay_sr_only">Choose a payment method</legend>

          {METHODS.map((item) => (
            <label key={item.id} className="pay_method">
              <input
                type="radio"
                name="payment_method"
                value={item.id}
                checked={method === item.id}
                onChange={() => {
                  setMethod(item.id);
                  setPaid(false);
                }}
              />
              <span className="pay_card">
                <span className="pay_card_title">{item.title}</span>
                <span className="pay_card_hint">{item.hint}</span>
              </span>
            </label>
          ))}
        </fieldset>

        {/* تفاصيل الطريقة المختارة */}
        <div className="pay_details">
          <p className="pay_to">
            Pay to: <strong>{ACCOUNT_NAME}</strong>
          </p>

          {method === "instapay" ? (
            <a
              className="pay_link_btn"
              href={INSTAPAY_LINK}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open InstaPay payment link
            </a>
          ) : (
            <>
              <div className="pay_number_row">
                <span className="pay_number">{VODAFONE_CASH_NUMBER}</span>
                <button
                  type="button"
                  className="pay_copy_btn"
                  onClick={copyNumber}
                  aria-label="Copy wallet number"
                >
                  {copied ? <FaCheck /> : <FaCopy />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <a className="pay_link_btn" href={dialLink}>
                Pay {totalEgp.toLocaleString("en-EG")} EGP with Vodafone Cash
              </a>
              <p className="pay_note">
                On your phone, this opens the dialer with the code ready. On a
                computer, copy the number and send the amount from your phone.
              </p>
            </>
          )}

          <ol className="pay_steps">
            {current.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>

        {/* تأكيد الدفع */}
        <label className="pay_check">
          <input
            type="checkbox"
            checked={paid}
            onChange={(e) => setPaid(e.target.checked)}
          />
          <span>I have sent the payment</span>
        </label>

        <button type="submit" className="pay_submit" disabled={!paid}>
          Confirm payment
        </button>
      </form>
    </section>
  );
}
