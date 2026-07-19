import { useState } from "react";
import "./FAQItem.css";

function FAQItem({ question, answer }) {

  const [open, setOpen] = useState(false);

  return (
    <div className="faq-item">

      <div
        className="faq-question"
        onClick={() => setOpen(!open)}
      >
        <h3>{question}</h3>

        <span>
          {open ? "-" : "+"}
        </span>
      </div>


      {open && (
        <p className="faq-answer">
          {answer}
        </p>
      )}

    </div>
  );
}

export default FAQItem;