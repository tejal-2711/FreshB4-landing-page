import { useState } from "react";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");

  const handleSubscribe = () => {
    alert(`Subscribed with: ${email}`);
    setEmail("");
  };

  return (
    <div className="main">
      {/* Hero Section */}
      <header className="hero">
        <h1 className="hero-title">FreshB4</h1>
        <h2 className="hero-subtitle">Less Waste, More Taste</h2>
        <p className="hero-description">
          Reduce food waste, track your pantry freshness, and get AI-powered
          recipes to make the most of what you have.
        </p>
      </header>

      {/* Features Section */}
      <section className="features">
        {[
          {
            title: "Freshness Analysis",
            text: "Upload or capture pictures of your items and instantly get a freshness analysis.",
          },
          {
            title: "Pantry Tracking",
            text: "Track items with expiry dates, spoilage status, and short descriptions.",
          },
          {
            title: "Smart Alerts",
            text: "See your pantry’s overall health and identify items that need attention.",
          },
          {
            title: "AI-Powered Recipes",
            text: "Get creative recipes tailored to urgent items, complete with steps and difficulty levels.",
          },
        ].map((feature, i) => (
          <div key={i} className="feature-card">
            <h2>{feature.title}</h2>
            <p>{feature.text}</p>
          </div>
        ))}
      </section>

      {/* Inspiration Section */}
      <section className="inspiration">
        <h2>Our Inspiration</h2>
        <p>
          Research shows that approximately{" "}
          <strong>35-38% of the food supply</strong> is wasted in the United
          States. An average household wastes over 250 pounds of food annually,
          costing a family of four between <strong>$1500 - $3000</strong> per
          year.
        </p>
        <p>
          This waste contributes significantly to climate change—discarded food
          generates methane, a greenhouse gas more potent than CO₂.
        </p>
        <p>
          As busy college students, we know the struggle of managing groceries.
          FreshB4 was born to solve this problem: reducing food waste, improving
          sustainability, and helping everyone consume fresh, safe, and
          delicious groceries.
        </p>
      </section>
    </div>
  );
}

export default App;
