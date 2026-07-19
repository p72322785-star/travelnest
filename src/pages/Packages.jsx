import PackageCard from "../components/PackageCard/PackageCard";
import packages from "../data/packages";
import PricingCard from "../components/PricingCard/PricingCard";
import pricingPlans from "../data/pricing";
import Testimonial from "../components/Testimonial/Testimonial";
import testimonials from "../data/testimonials";
import FAQItem from "../components/FAQItem/FAQItem";
import faq from "../data/faq";
import "./Packages.css";

function Packages() {
  return (
    <div className="packages-page">

      <h1>Our Tour Packages</h1>

      <p>
        Choose from our amazing destinations and plan your perfect trip.
      </p>

      <div className="packages-container">

        {packages.map((pkg) => (
          <PackageCard
            key={pkg.id}
            destination={pkg.destination}
            duration={pkg.duration}
            groupSize={pkg.groupSize}
            price={pkg.price}
          />
        ))}

      </div>
      <h2>Choose Your Travel Plan</h2>

<div className="pricing-container">

  {pricingPlans.map((plan) => (
    <PricingCard
      key={plan.id}
      plan={plan.plan}
      price={plan.price}
      features={plan.features}
    />
  ))}

</div>
<h2>What Our Travelers Say</h2>

<div className="testimonial-container">

  {testimonials.map((item) => (
    <Testimonial
      key={item.id}
      name={item.name}
      review={item.review}
    />
  ))}

</div>
<h2>Frequently Asked Questions</h2>

<div className="faq-container">

  {faq.map((item) => (
    <FAQItem
      key={item.id}
      question={item.question}
      answer={item.answer}
    />
  ))}

</div>


    </div>
  );
}

export default Packages;