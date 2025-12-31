import { useEffect, useState } from "react";
export default function ScrollProgressPage() {
  const [progress, setProgress] = useState(0);

  // TODO: Add useEffect here
  // 1. Create a function to handle scroll events
  // 2. Inside that function, calculate the scroll percentage:
  //    - Get how far down the user has scrolled (window.scrollY)
  //    - Get the total height of the document (document.body.scrollHeight)
  //    - Get the height of the visible window (window.innerHeight)
  //    - Calculate: scrolled distance / maximum scrollable distance * 100
  //    - Hint: Maximum scrollable distance = total height - window height
  // 3. Add an event listener for "scroll" on the window
  // 4. Something to consider: Should this run once or every time something changes? (Check dependencies)
  // 5. Don't forget to remove the event listener when component unmounts (cleanup)

  useEffect(() => {
    document.addEventListener("scroll", (e) => {
      const scrolled = window.scrollY; // How far the user has scrolled
      const docHeight = document.body.scrollHeight; // Total height of the document
      const winHeight = window.innerHeight; // Height of the visible window
      const maxScrollableDistance = docHeight - winHeight; // Maximum scrollable distance
      const scrolledPercentage = (scrolled / maxScrollableDistance) * 100;
    },
  )}, []);
  

  return (
    <div>
      <h1>Scroll Progress Component</h1>
      <p>Scroll down and watch the progress bar grow!</p>

      {/* Generate 30 paragraphs of content to make the page scrollable */}
      {[...Array(70)].map((_, i) => (
        <p key={i}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. This is
          paragraph {i + 1}. Keep scrolling to see the progress bar update.
        </p>
      ))}
    </div>
  );
}
