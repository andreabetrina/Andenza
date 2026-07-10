import "../styles/OurStory.css";
import storyImage from "../assets/OurStory.png"; // Your generated image

function OurStory() {
  return (
    <section className="our-story">

      <div className="story-content">

        <span className="story-tag">OUR STORY</span>

        <h2>
          Fashion Should Inspire,
          <br />
          Not Be Expensive.
        </h2>

        <p>
          Andenza was inspired by our admiration for brands that deliver
          outstanding quality and distinctive designs. While we loved their
          craftsmanship, we also noticed that premium fashion often comes
          with a premium price.
        </p>

        <p>
          Our mission is simple—to make stylish, high-quality fashion
          accessible to everyone by combining unique designs, lasting
          quality, and affordable prices.
        </p>

        <p>
          At Andenza, we believe great fashion isn't defined by its cost,
          but by how it makes you feel.
        </p>

      </div>

      <div className="story-image">
        <img src={storyImage} alt="Our Story" />
      </div>

    </section>
  );
}

export default OurStory;